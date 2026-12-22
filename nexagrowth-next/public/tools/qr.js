/* QR Code encoder: byte mode (UTF-8), error correction level M, versions 1 to 40, automatic mask choice. */
(function (root) {
  "use strict";
  const EC = [0,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28];
  const BLOCKS = [0,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49];
  const MASKS = [
    (r, c) => (r + c) % 2 === 0, (r) => r % 2 === 0, (r, c) => c % 3 === 0, (r, c) => (r + c) % 3 === 0,
    (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0, (r, c) => ((r * c) % 2) + ((r * c) % 3) === 0,
    (r, c) => (((r * c) % 2) + ((r * c) % 3)) % 2 === 0, (r, c) => (((r + c) % 2) + ((r * c) % 3)) % 2 === 0,
  ];
  const EXP = new Uint8Array(512), LOG = new Uint8Array(256);
  for (let i = 0, x = 1; i < 255; i++) { EXP[i] = EXP[i + 255] = x; LOG[x] = i; x <<= 1; if (x & 256) x ^= 285; }
  const mul = (a, b) => (a && b ? EXP[LOG[a] + LOG[b]] : 0);

  function rawModules(v) {
    let n = (16 * v + 128) * v + 64;
    if (v >= 2) { const a = Math.floor(v / 7) + 2; n -= (25 * a - 10) * a - 55; if (v >= 7) n -= 36; }
    return n;
  }
  const codewords = (v) => Math.floor(rawModules(v) / 8);
  const capacity = (v) => codewords(v) - EC[v] * BLOCKS[v];

  function remainder(data, degree) {
    let gen = [1];
    for (let i = 0; i < degree; i++) {
      const next = new Array(gen.length + 1).fill(0);
      gen.forEach((g, j) => { next[j] ^= g; next[j + 1] ^= mul(g, EXP[i]); });
      gen = next;
    }
    const out = new Uint8Array(degree);
    for (const byte of data) {
      const f = byte ^ out[0];
      out.copyWithin(0, 1); out[degree - 1] = 0;
      for (let i = 0; i < degree; i++) out[i] ^= mul(gen[i + 1], f);
    }
    return out;
  }

  function alignment(v) {
    if (v === 1) return [];
    const n = Math.floor(v / 7) + 2, size = v * 4 + 17;
    const step = v === 32 ? 26 : Math.ceil((size - 13) / (n * 2 - 2)) * 2;
    const pos = [6];
    for (let p = size - 7; pos.length < n; p -= step) pos.splice(1, 0, p);
    return pos;
  }

  function encodeData(bytes, v) {
    const bits = [], push = (val, len) => { for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1); };
    const cap = capacity(v) * 8;
    push(4, 4); push(bytes.length, v < 10 ? 8 : 16); bytes.forEach((b) => push(b, 8));
    push(0, Math.min(4, cap - bits.length)); push(0, (8 - (bits.length % 8)) % 8);
    for (let pad = 0xec; bits.length < cap; pad ^= 0xec ^ 0x11) push(pad, 8);
    const data = [];
    for (let i = 0; i < bits.length; i += 8) data.push(parseInt(bits.slice(i, i + 8).join(""), 2));

    const nb = BLOCKS[v], total = codewords(v), shortLen = Math.floor(total / nb) - EC[v], shortCount = nb - (total % nb);
    const blocks = [];
    for (let i = 0, k = 0; i < nb; i++) { const len = shortLen + (i < shortCount ? 0 : 1); const d = data.slice(k, k + len); k += len; blocks.push([d, remainder(d, EC[v])]); }
    const out = [];
    for (let i = 0; i <= shortLen; i++) blocks.forEach(([d]) => { if (i < d.length) out.push(d[i]); });
    for (let i = 0; i < EC[v]; i++) blocks.forEach(([, e]) => out.push(e[i]));
    return out;
  }

  function penalty(m) {
    const n = m.length; let score = 0, dark = 0;
    const line = (get) => {
      let run = 1, s = 0, seq = "";
      for (let i = 0; i < n; i++) {
        seq += get(i);
        if (i && get(i) === get(i - 1)) run++; else run = 1;
        if (run === 5) s += 3; else if (run > 5) s++;
      }
      for (let i = 0; i + 11 <= n; i++) { const w = seq.substr(i, 11); if (w === "10111010000" || w === "00001011101") s += 40; }
      return s;
    };
    for (let i = 0; i < n; i++) { score += line((j) => m[i][j]) + line((j) => m[j][i]); }
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
      dark += m[r][c];
      if (r && c && m[r][c] === m[r - 1][c] && m[r][c] === m[r][c - 1] && m[r][c] === m[r - 1][c - 1]) score += 3;
    }
    return score + Math.floor(Math.abs(dark * 20 - n * n * 10) / (n * n)) * 10;
  }

  function makeQR(text, forcedMask) {
    const bytes = new TextEncoder().encode(text);
    let v = 1;
    while (v <= 40 && 4 + (v < 10 ? 8 : 16) + bytes.length * 8 > capacity(v) * 8) v++;
    if (v > 40) throw new RangeError("Text is too long for a QR code");
    const size = v * 4 + 17;
    const base = Array.from({ length: size }, () => new Uint8Array(size)), fixed = base.map((r) => r.slice());
    const set = (r, c, on) => { if (r >= 0 && c >= 0 && r < size && c < size) { base[r][c] = on ? 1 : 0; fixed[r][c] = 1; } };

    for (let i = 0; i < size; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
    [[3, 3], [3, size - 4], [size - 4, 3]].forEach(([r, c]) => {
      for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) { const d = Math.max(Math.abs(x), Math.abs(y)); set(r + y, c + x, d !== 2 && d !== 4); }
    });
    const al = alignment(v), last = al.length - 1;
    al.forEach((r, i) => al.forEach((c, j) => {
      if ((i === 0 && j === 0) || (i === 0 && j === last) || (i === last && j === 0)) return;
      for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) set(r + y, c + x, Math.max(Math.abs(x), Math.abs(y)) !== 1);
    }));
    if (v >= 7) {
      let rem = v; for (let i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >>> 11) * 0x1f25);
      const bits = (v << 12) | rem;
      for (let i = 0; i < 18; i++) { const on = (bits >>> i) & 1, a = size - 11 + (i % 3), b = Math.floor(i / 3); set(b, a, on); set(a, b, on); }
    }
    const format = (grid, mask) => {
      const val = mask; // level M is 00
      let rem = val; for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
      const bits = ((val << 10) | rem) ^ 0x5412, b = (i) => (bits >>> i) & 1;
      const put = (r, c, on) => { grid[r][c] = on; fixed[r][c] = 1; };
      for (let i = 0; i <= 5; i++) put(i, 8, b(i));
      put(7, 8, b(6)); put(8, 8, b(7)); put(8, 7, b(8));
      for (let i = 9; i < 15; i++) put(8, 14 - i, b(i));
      for (let i = 0; i < 8; i++) put(8, size - 1 - i, b(i));
      for (let i = 8; i < 15; i++) put(size - 15 + i, 8, b(i));
      put(size - 8, 8, 1);
    };
    format(base, 0);

    const data = encodeData(bytes, v);
    let k = 0;
    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let i = 0; i < size; i++) for (let j = 0; j < 2; j++) {
        const c = right - j, up = ((right + 1) & 2) === 0, r = up ? size - 1 - i : i;
        if (!fixed[r][c] && k < data.length * 8) { base[r][c] = (data[k >>> 3] >>> (7 - (k & 7))) & 1; k++; }
      }
    }
    let best = null, bestScore = Infinity;
    (forcedMask === undefined ? [0, 1, 2, 3, 4, 5, 6, 7] : [forcedMask]).forEach((mask) => {
      const grid = base.map((row, r) => row.map((val, c) => (fixed[r][c] ? val : val ^ (MASKS[mask](r, c) ? 1 : 0))));
      format(grid, mask);
      const s = penalty(grid);
      if (s < bestScore) { bestScore = s; best = grid; }
    });
    return best;
  }
  root._makeQR = makeQR;
})(typeof window === "undefined" ? globalThis : window);
