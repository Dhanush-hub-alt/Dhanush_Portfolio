/* eslint-disable @next/next/no-img-element */
import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";

export const size = {
  width: 64,
  height: 64,
};
export const contentType = "image/png";

export default function Icon() {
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
          alignItems: "center",
          justifyContent: "center",
          background: "#ECE8DC",
          borderRadius: "12px",
          overflow: "hidden",
        }}
      >
        <img src={logoSrc} width={64} height={64} alt="DK" style={{ objectFit: "cover" }} />
      </div>
    ),
    { ...size }
  );
}
