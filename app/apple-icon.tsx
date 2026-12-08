import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Home-screen icon for iPhone and iPad, drawn from the same mark as app/icon.svg.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

const svg = await readFile(join(process.cwd(), "app/icon.svg"), "base64");

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#FFFFFF" }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders plain img only */}
        <img src={`data:image/svg+xml;base64,${svg}`} width={156} height={156} alt="" />
      </div>
    ),
    size,
  );
}
