import { ImageResponse } from "next/og";

export const alt = "NexaGrowth — Web Engineering, AI Automation & Technical SEO";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#111417",
          color: "#E8ECEF",
          padding: "56px 64px",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "26px",
                height: "26px",
                borderRadius: "5px",
                backgroundColor: "#E8682C",
                display: "flex",
              }}
            />
            <span style={{ fontSize: "24px", fontWeight: 600, letterSpacing: "-0.02em" }}>
              NexaGrowth
            </span>
          </div>
          <span
            style={{
              fontSize: "16px",
              color: "#96A3B0",
              border: "1px solid rgba(232,236,239,0.16)",
              borderRadius: "6px",
              padding: "6px 14px",
            }}
          >
            www.nexagrowth.xyz
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "960px" }}>
          <div style={{ fontSize: "58px", fontWeight: 500, lineHeight: 1.08, letterSpacing: "-0.03em" }}>
            Custom web software, guarded AI workflows, and technical SEO
          </div>
          <div style={{ fontSize: "22px", color: "#96A3B0", lineHeight: 1.45 }}>
            Remote-first engineering and organic search systems serving teams in the USA, UK, Canada, UAE, and Pakistan.
          </div>
        </div>

        <div style={{ display: "flex", gap: "14px", alignItems: "center" }}>
          <div
            style={{
              flex: 1,
              backgroundColor: "#3D5AF1",
              color: "#FFFFFF",
              borderRadius: "6px",
              padding: "16px 20px",
              fontSize: "16px",
              fontWeight: 500,
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <span>01 · Next.js &amp; SaaS</span>
            <span>Engineering</span>
          </div>
          <div
            style={{
              flex: 1,
              backgroundColor: "#1E6B43",
              color: "#FFFFFF",
              borderRadius: "6px",
              padding: "16px 20px",
              fontSize: "16px",
              fontWeight: 500,
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <span>02 · AI Automation</span>
            <span>Agents</span>
          </div>
          <div
            style={{
              flex: 1,
              backgroundColor: "#232629",
              color: "#FFFFFF",
              borderRadius: "6px",
              padding: "16px 20px",
              fontSize: "16px",
              fontWeight: 500,
              display: "flex",
              justifyContent: "space-between",
              border: "1px solid rgba(232,236,239,0.14)",
            }}
          >
            <span>03 · Technical SEO</span>
            <span>Search</span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
