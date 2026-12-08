import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Link preview for WhatsApp, X, LinkedIn and the rest. Sticker style from DESIGN.md, built at build time.
// A route handler named og.png rather than opengraph-image.tsx, so the static export writes a
// file with a .png extension that GitHub Pages serves as image/png. layout.tsx links it.
// Rendered once at build time: the site is a static export.
export const dynamic = "force-static";

const size = { width: 1200, height: 630 };

const INK = "#1A1A2E";
const SAFFRON = "#FF9933";
const GREEN = "#138808";

// Read at module level so the image is generated once at build time.
const [fraunces, inter, icon] = await Promise.all([
  readFile(join(process.cwd(), "assets/fonts/Fraunces-Bold.ttf")),
  readFile(join(process.cwd(), "assets/fonts/Inter-Bold.ttf")),
  readFile(join(process.cwd(), "app/icon.svg"), "base64"),
]);

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          padding: 56,
          background: `linear-gradient(163deg, ${SAFFRON} 0%, #FFFFFF 50%, ${GREEN} 100%)`,
          fontFamily: "Inter",
        }}
      >
        {/* Solid panel: text never sits on the gradient itself */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "48px 56px",
            background: "#FFFFFF",
            border: `4px solid ${INK}`,
            borderRadius: 16,
            boxShadow: `12px 12px 0 ${INK}`,
            color: INK,
          }}
        >
          <div style={{ display: "flex" }}>
            <div
              style={{
                display: "flex",
                padding: "8px 24px",
                fontSize: 26,
                background: SAFFRON,
                border: `3px solid ${INK}`,
                borderRadius: 999,
                transform: "rotate(-2deg)",
              }}
            >
              Education for all. Yes, all.
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", fontFamily: "Fraunces", fontSize: 64, lineHeight: 1.1 }}>
            <div style={{ display: "flex" }}>
              Learning is for&nbsp;
              <span style={{ background: SAFFRON, padding: "0 12px", borderRadius: 8 }}>everyone.</span>
            </div>
            <div style={{ display: "flex" }}>No exceptions, no age limit.</div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders plain img only */}
            <img src={`data:image/svg+xml;base64,${icon}`} width={64} height={64} alt="" />
            <div style={{ display: "flex", fontFamily: "Fraunces", fontSize: 48 }}>
              Saakshar<span style={{ color: GREEN }}>.</span>
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Fraunces", data: fraunces, weight: 700, style: "normal" },
        { name: "Inter", data: inter, weight: 700, style: "normal" },
      ],
    },
  );
}
