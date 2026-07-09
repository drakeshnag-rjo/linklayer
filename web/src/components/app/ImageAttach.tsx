"use client";

import { useRef, useState } from "react";
import { ImagePlus, Palette, X, Download } from "lucide-react";

// Draws a polished 1080x1080 branded quote-card flyer and returns a PNG data URL.
function drawFlyer(headline: string): string {
  const size = 1080;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const FONT = "'Segoe UI', Helvetica, Arial, sans-serif";

  // Deep background with vertical tint
  const bg = ctx.createLinearGradient(0, 0, 0, size);
  bg.addColorStop(0, "#0b0b12");
  bg.addColorStop(1, "#0a0a0b");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, size, size);

  // Dot grid texture
  ctx.fillStyle = "rgba(255,255,255,0.045)";
  for (let x = 60; x < size; x += 44) {
    for (let y = 60; y < size; y += 44) {
      ctx.beginPath();
      ctx.arc(x, y, 1.6, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Corner glows
  const glow1 = ctx.createRadialGradient(0, 0, 0, 0, 0, 760);
  glow1.addColorStop(0, "rgba(99,102,241,0.30)");
  glow1.addColorStop(1, "rgba(99,102,241,0)");
  ctx.fillStyle = glow1;
  ctx.fillRect(0, 0, size, size);
  const glow2 = ctx.createRadialGradient(size, size, 0, size, size, 700);
  glow2.addColorStop(0, "rgba(129,140,248,0.16)");
  glow2.addColorStop(1, "rgba(129,140,248,0)");
  ctx.fillStyle = glow2;
  ctx.fillRect(0, 0, size, size);

  // Inset card
  const inset = 56;
  const card = { x: inset, y: inset, w: size - inset * 2, h: size - inset * 2, r: 36 };
  const rr = (x: number, y: number, w: number, h: number, r: number) => {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
  };
  ctx.fillStyle = "rgba(19,19,22,0.72)";
  rr(card.x, card.y, card.w, card.h, card.r);
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.10)";
  ctx.lineWidth = 2;
  rr(card.x, card.y, card.w, card.h, card.r);
  ctx.stroke();

  // Accent gradient top edge on the card
  const edge = ctx.createLinearGradient(card.x, 0, card.x + card.w, 0);
  edge.addColorStop(0, "#818cf8");
  edge.addColorStop(0.5, "#6366f1");
  edge.addColorStop(1, "rgba(99,102,241,0.15)");
  ctx.fillStyle = edge;
  rr(card.x, card.y, card.w, 8, 4);
  ctx.fill();

  // Eyebrow label
  ctx.font = `600 26px ${FONT}`;
  ctx.fillStyle = "#818cf8";
  const label = "LINKEDIN INSIGHT";
  ctx.save();
  const letterSpaced = label.split("").join("  ");
  ctx.fillText(letterSpaced, card.x + 72, card.y + 128);
  ctx.restore();

  // Big decorative quote mark
  ctx.font = `bold 200px Georgia, serif`;
  ctx.fillStyle = "rgba(129,140,248,0.22)";
  ctx.fillText("“", card.x + 56, card.y + 300);

  // Headline: wrapped, auto-sized, with generous leading
  const clean = headline.trim().replace(/[.!]+$/, "");
  let fontSize = 84;
  if (clean.length > 60) fontSize = 68;
  if (clean.length > 110) fontSize = 56;
  if (clean.length > 170) fontSize = 46;
  const maxWidth = card.w - 144;
  let lines: string[] = [];
  // Shrink until it fits max 7 lines
  for (; fontSize >= 38; fontSize -= 4) {
    ctx.font = `bold ${fontSize}px ${FONT}`;
    lines = [];
    let line = "";
    for (const w of clean.split(/\s+/)) {
      const test = line ? `${line} ${w}` : w;
      if (ctx.measureText(test).width > maxWidth && line) {
        lines.push(line);
        line = w;
      } else {
        line = test;
      }
    }
    if (line) lines.push(line);
    if (lines.length <= 7) break;
  }
  const lineHeight = fontSize * 1.3;
  const blockH = lines.length * lineHeight;
  let y = card.y + (card.h - blockH) / 2 + lineHeight * 0.55 + 30;

  // Accent bar to the left of the text block
  ctx.fillStyle = "#6366f1";
  rr(card.x + 72, y - lineHeight * 0.72, 8, blockH, 4);
  ctx.fill();

  ctx.font = `bold ${fontSize}px ${FONT}`;
  ctx.fillStyle = "#f4f4f5";
  for (const l of lines) {
    ctx.fillText(l, card.x + 116, y);
    y += lineHeight;
  }

  // Footer: divider + logo mark + wordmark
  const fy = card.y + card.h - 88;
  ctx.strokeStyle = "rgba(255,255,255,0.10)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(card.x + 72, fy - 46);
  ctx.lineTo(card.x + card.w - 72, fy - 46);
  ctx.stroke();

  // Mini layered-diamond mark
  const mx = card.x + 72 + 26;
  const drawMiniDiamond = (cy: number, style: string | CanvasGradient, fill: boolean) => {
    ctx.beginPath();
    ctx.moveTo(mx, cy - 13);
    ctx.lineTo(mx + 26, cy);
    ctx.lineTo(mx, cy + 13);
    ctx.lineTo(mx - 26, cy);
    ctx.closePath();
    ctx.lineWidth = 5;
    ctx.lineJoin = "round";
    if (fill) {
      ctx.fillStyle = style;
      ctx.fill();
    }
    ctx.strokeStyle = style;
    ctx.stroke();
  };
  drawMiniDiamond(fy + 12, "#52525b", false);
  const mgrad = ctx.createLinearGradient(mx - 26, fy - 18, mx + 26, fy);
  mgrad.addColorStop(0, "#818cf8");
  mgrad.addColorStop(1, "#6366f1");
  drawMiniDiamond(fy - 2, mgrad, true);

  ctx.font = `bold 36px ${FONT}`;
  ctx.fillStyle = "#f4f4f5";
  ctx.fillText("Link", mx + 44, fy + 16);
  const linkW = ctx.measureText("Link").width;
  ctx.fillStyle = "#818cf8";
  ctx.fillText("Layer", mx + 44 + linkW, fy + 16);

  return canvas.toDataURL("image/png");
}

export default function ImageAttach({
  headline,
  image,
  onChange,
}: {
  headline: string;
  image: string | null;
  onChange: (dataUrl: string | null) => void;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState("");

  function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setError("Image must be under 5 MB");
      return;
    }
    setError("");
    const reader = new FileReader();
    reader.onload = () => onChange(reader.result as string);
    reader.readAsDataURL(file);
  }

  return (
    <div className="mt-4 border-t border-border pt-4">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium text-muted">Image:</span>
        <button
          onClick={() => onChange(drawFlyer(headline))}
          className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs text-muted hover:text-foreground"
        >
          <Palette className="h-3.5 w-3.5" />
          Create flyer from hook
        </button>
        <button
          onClick={() => fileRef.current?.click()}
          className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs text-muted hover:text-foreground"
        >
          <ImagePlus className="h-3.5 w-3.5" />
          Upload image
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          className="hidden"
          onChange={onFile}
        />
      </div>
      {error && <p className="mt-2 text-xs text-red-400">{error}</p>}

      {image && (
        <div className="relative mt-3 inline-block">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image}
            alt="Post attachment preview"
            className="max-h-64 rounded-lg border border-border"
          />
          <div className="absolute right-2 top-2 flex gap-1.5">
            <a
              href={image}
              download="linklayer-flyer.png"
              className="rounded-md bg-black/70 p-1.5 text-white hover:bg-black"
              title="Download"
            >
              <Download className="h-4 w-4" />
            </a>
            <button
              onClick={() => onChange(null)}
              className="rounded-md bg-black/70 p-1.5 text-white hover:bg-black"
              title="Remove image"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <p className="mt-1.5 text-xs text-muted">Will be attached when you publish.</p>
        </div>
      )}
    </div>
  );
}
