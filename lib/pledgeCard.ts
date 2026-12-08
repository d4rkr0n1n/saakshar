/**
 * Draws a pledge card as a 1080×1350 PNG (portrait, sized for sharing on social apps), entirely in the browser.
 * Sticker style from DESIGN.md: tricolor gradient, solid white panel, ink outlines and hard offset shadows.
 */

const W = 1080;
const H = 1350;
const INK = "#1A1A2E";
const SAFFRON = "#FF9933";
const GREEN = "#138808";
const MUTED = "#4A4A5A";

function fontFamily(variable: string, fallback: string) {
  const v = getComputedStyle(document.documentElement).getPropertyValue(variable).trim();
  return v ? `${v}, ${fallback}` : fallback;
}

/** Splits text into lines that fit maxWidth with the context's current font. */
function wrap(ctx: CanvasRenderingContext2D, text: string, maxWidth: number) {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(/\s+/)) {
    const next = line ? `${line} ${word}` : word;
    if (line && ctx.measureText(next).width > maxWidth) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  if (line) lines.push(line);
  return lines;
}

function sticker(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number, fill: string, shadow = 12) {
  if (shadow) {
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.roundRect(x + shadow, y + shadow, w, h, r);
    ctx.fill();
  }
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = INK;
  ctx.stroke();
}

export async function drawPledgeCard(name: string, picks: string[], at: number): Promise<Blob> {
  await document.fonts.ready;
  const display = fontFamily("--font-fraunces", "Georgia, serif");
  const sans = fontFamily("--font-inter", "system-ui, sans-serif");

  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d")!;

  // Signature gradient at 163deg, as in CSS.
  const a = (163 * Math.PI) / 180;
  const dx = Math.sin(a);
  const dy = -Math.cos(a);
  const half = (Math.abs(W * dx) + Math.abs(H * dy)) / 2;
  const g = ctx.createLinearGradient(W / 2 - dx * half, H / 2 - dy * half, W / 2 + dx * half, H / 2 + dy * half);
  g.addColorStop(0, SAFFRON);
  g.addColorStop(0.5, "#FFFFFF");
  g.addColorStop(1, GREEN);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // Solid panel: all text sits on white.
  const px = 80;
  const py = 80;
  const pw = W - 2 * px - 16;
  const ph = H - 2 * py - 16;
  sticker(ctx, px, py, pw, ph, 16, "#FFFFFF", 16);

  const left = px + 64;
  const inner = pw - 128;
  let y = py + 72;

  // Tilted chip.
  ctx.save();
  ctx.font = `700 30px ${sans}`;
  const chipText = "PLEDGE CARD";
  const chipW = ctx.measureText(chipText).width + 56;
  ctx.translate(left, y);
  ctx.rotate((-2 * Math.PI) / 180);
  sticker(ctx, 0, 0, chipW, 60, 30, SAFFRON, 0);
  ctx.fillStyle = INK;
  ctx.textBaseline = "middle";
  ctx.fillText(chipText, 28, 31);
  ctx.restore();
  y += 130;

  // Headline.
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = INK;
  const headline = name ? `${name} is in.` : "I’m in.";
  // Shrink a long name so the headline takes at most two lines.
  let size = 96;
  let lines: string[];
  do {
    size -= 8;
    ctx.font = `700 ${size}px ${display}`;
    lines = wrap(ctx, headline, inner);
  } while ((lines.length > 2 || lines.some((line) => ctx.measureText(line).width > inner)) && size > 48);
  for (const l of lines) {
    y += size + 12;
    ctx.fillText(l, left, y, inner);
  }
  y += 56;
  ctx.font = `400 36px ${sans}`;
  ctx.fillStyle = MUTED;
  ctx.fillText("This month I’ll…", left, y);
  y += 40;

  // Picks with numbered saffron circles.
  picks.forEach((p, i) => {
    y += 28;
    ctx.font = `700 36px ${sans}`;
    const lines = wrap(ctx, p, inner - 96);
    const cy = y + 32;
    ctx.fillStyle = SAFFRON;
    ctx.beginPath();
    ctx.arc(left + 32, cy, 30, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = INK;
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(String(i + 1), left + 32, cy + 2);
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    lines.forEach((l, j) => ctx.fillText(l, left + 96, y + 44 + j * 46));
    y += Math.max(64, lines.length * 46 + 18);
  });

  // Footer: date and wordmark.
  const date = new Date(at).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
  const base = py + ph - 64;
  ctx.fillStyle = INK;
  ctx.fillRect(left, base - 104, inner, 4);
  ctx.font = `700 64px ${display}`;
  ctx.fillText("Saakshar", left, base);
  ctx.fillStyle = GREEN;
  ctx.fillText(".", left + ctx.measureText("Saakshar").width, base);
  ctx.textAlign = "right";
  ctx.fillStyle = MUTED;
  ctx.font = `400 30px ${sans}`;
  ctx.fillText("Education for all. Yes, all.", left + inner, base - 40);
  ctx.fillText(date, left + inner, base);

  return new Promise((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("toBlob failed"))), "image/png"));
}
