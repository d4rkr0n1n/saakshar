import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Home-screen icon for iPhone and iPad, drawn from the same mark as app/icon.svg.
// A route handler named apple-icon.png rather than apple-icon.tsx: the file convention drops the
// basePath from its link and exports a file with no extension. layout.tsx links it.
// Rendered once at build time: the site is a static export.
export const dynamic = "force-static";

const size = { width: 180, height: 180 };

const svg = await readFile(join(process.cwd(), "app/icon.svg"), "base64");

export function GET() {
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
