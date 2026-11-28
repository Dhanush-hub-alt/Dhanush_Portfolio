/* eslint-disable @next/next/no-img-element */
import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Dhanush Kumar B — Portfolio 2.0";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  const logoBuffer = fs.readFileSync(
    path.join(process.cwd(), "public/images/branding/dk-logo.jpg")
  );
  const logoSrc = `data:image/jpeg;base64,${logoBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #1B1717 0%, #251919 60%, #810000 100%)",
          padding: "64px",
          color: "#EEEBDD",
          border: "1px solid #403232",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "64px",
                height: "64px",
                display: "flex",
                borderRadius: "10px",
                overflow: "hidden",
                border: "2px solid #CE1212",
                background: "#ECE8DC",
              }}
            >
              <img src={logoSrc} width={64} height={64} alt="DK" style={{ objectFit: "cover" }} />
            </div>
            <span style={{ fontSize: "20px", letterSpacing: "0.2em", color: "#FF6868" }}>
              PORTFOLIO 2.0
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: "74px", fontWeight: 700, lineHeight: 1.02 }}>
            DHANUSH KUMAR B
          </div>
          <div style={{ fontSize: "30px", color: "#EEEBDD" }}>
            Java • DSA • Full-Stack Development • Applied AI
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "24px",
            fontSize: "20px",
            color: "#BDB5AD",
            borderTop: "1px solid #403232",
            paddingTop: "24px",
          }}
        >
          <span>NPTEL Java Top 1% (Elite + Gold)</span>
          <span>•</span>
          <span>600+ LeetCode Problems</span>
          <span>•</span>
          <span>IIT Ropar & Six Phrase Intern</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
