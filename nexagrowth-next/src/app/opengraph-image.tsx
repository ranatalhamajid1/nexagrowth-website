import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "NexaGrowth: websites, AI automation, SEO and launch films";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const scene = await readFile(join(process.cwd(), "public/scenes/og.jpg"), "base64");
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#141210", color: "#f1ede6", fontFamily: "system-ui, sans-serif" }}>
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text -- drawn by next/og, not the browser */}
        <img src={`data:image/jpeg;base64,${scene}`} width={1200} height={630} style={{ position: "absolute", left: 0, top: 0 }} />
        <div style={{ position: "absolute", left: 64, top: 56, display: "flex", fontSize: 34, fontWeight: 600, letterSpacing: "-0.03em" }}>NexaGrowth</div>
        <div style={{ position: "absolute", left: 64, top: 196, width: 500, display: "flex", fontSize: 58, fontWeight: 500, lineHeight: 1.05, letterSpacing: "-0.045em" }}>
          Websites, AI automation, SEO and launch films
        </div>
        <div style={{ position: "absolute", left: 64, bottom: 54, display: "flex", fontSize: 26, color: "#b3aa9f" }}>www.nexagrowth.xyz</div>
      </div>
    ),
    { ...size }
  );
}
