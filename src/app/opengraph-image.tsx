import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "SIRVINCI Creative Studio: Ideas, executed.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Default share card, built at build time from the studio's own logo and colours. */
export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), "public/brand/sirvinci-logo-white.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#010070",
          color: "#f4f4f4",
          padding: "72px 80px",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders plain <img> only */}
        <img src={logoSrc} alt="" width={288} height={90} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 150, fontWeight: 800, letterSpacing: -7, lineHeight: 0.9 }}>Ideas,</div>
          <div style={{ fontSize: 150, fontWeight: 800, letterSpacing: -7, lineHeight: 0.9, color: "#fef457" }}>executed.</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 24, letterSpacing: 3, opacity: 0.75 }}>
          <div style={{ width: 12, height: 12, background: "#fef457", transform: "rotate(45deg)" }} />
          BRAND / DIGITAL / TECHNOLOGY
        </div>
      </div>
    ),
    size,
  );
}
