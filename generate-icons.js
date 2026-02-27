// Script to generate PWA icon PNGs from an SVG template using canvas
// Run: node generate-icons.js

const fs = require("fs");
const { createCanvas } = require("canvas");
const path = require("path");

const sizes = [72, 96, 128, 144, 152, 192, 384, 512];
const outDir = path.join(__dirname, "public", "icons");

if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

function drawIcon(size, maskable = false) {
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext("2d");
  const padding = maskable ? size * 0.1 : 0;
  const innerSize = size - padding * 2;

  // Background
  ctx.fillStyle = "#0b1121";
  if (maskable) {
    ctx.fillRect(0, 0, size, size);
  } else {
    const radius = size * 0.15;
    ctx.beginPath();
    ctx.moveTo(radius, 0);
    ctx.lineTo(size - radius, 0);
    ctx.quadraticCurveTo(size, 0, size, radius);
    ctx.lineTo(size, size - radius);
    ctx.quadraticCurveTo(size, size, size - radius, size);
    ctx.lineTo(radius, size);
    ctx.quadraticCurveTo(0, size, 0, size - radius);
    ctx.lineTo(0, radius);
    ctx.quadraticCurveTo(0, 0, radius, 0);
    ctx.closePath();
    ctx.fill();
  }

  // Gold accent line at bottom
  ctx.fillStyle = "#b8860b";
  const lineH = Math.max(2, size * 0.02);
  ctx.fillRect(padding + innerSize * 0.2, padding + innerSize * 0.78, innerSize * 0.6, lineH);

  // Scale icon
  const cx = size / 2;
  const cy = size / 2;

  // Justice scale
  ctx.strokeStyle = "#d4a843";
  ctx.lineWidth = Math.max(1.5, size * 0.015);
  ctx.lineCap = "round";

  // Vertical pillar
  const pillarTop = cy - innerSize * 0.25;
  const pillarBot = cy + innerSize * 0.2;
  ctx.beginPath();
  ctx.moveTo(cx, pillarTop);
  ctx.lineTo(cx, pillarBot);
  ctx.stroke();

  // Base
  ctx.beginPath();
  ctx.moveTo(cx - innerSize * 0.12, pillarBot);
  ctx.lineTo(cx + innerSize * 0.12, pillarBot);
  ctx.stroke();

  // Horizontal bar
  const barY = pillarTop + innerSize * 0.02;
  const barHalf = innerSize * 0.22;
  ctx.beginPath();
  ctx.moveTo(cx - barHalf, barY);
  ctx.lineTo(cx + barHalf, barY);
  ctx.stroke();

  // Left pan strings + pan
  const panDrop = innerSize * 0.18;
  const panW = innerSize * 0.1;
  ctx.beginPath();
  ctx.moveTo(cx - barHalf, barY);
  ctx.lineTo(cx - barHalf, barY + panDrop);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx - barHalf, barY + panDrop + panW * 0.15, panW, 0, Math.PI);
  ctx.stroke();

  // Right pan strings + pan
  ctx.beginPath();
  ctx.moveTo(cx + barHalf, barY);
  ctx.lineTo(cx + barHalf, barY + panDrop);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx + barHalf, barY + panDrop + panW * 0.15, panW, 0, Math.PI);
  ctx.stroke();

  // Letters "PG" 
  ctx.fillStyle = "#ffffff";
  ctx.font = `bold ${Math.round(innerSize * 0.13)}px serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("PG", cx, cy + innerSize * 0.32);

  return canvas.toBuffer("image/png");
}

// Generate regular icons
for (const s of sizes) {
  const buf = drawIcon(s, false);
  fs.writeFileSync(path.join(outDir, `icon-${s}x${s}.png`), buf);
  console.log(`Created icon-${s}x${s}.png`);
}

// Generate maskable icons
for (const s of [192, 512]) {
  const buf = drawIcon(s, true);
  fs.writeFileSync(path.join(outDir, `icon-maskable-${s}x${s}.png`), buf);
  console.log(`Created icon-maskable-${s}x${s}.png`);
}

console.log("Done! All icons generated.");
