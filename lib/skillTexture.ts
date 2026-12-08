"use client";

import * as THREE from "three";

const textureCache = new Map<string, THREE.CanvasTexture>();

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export function createSkillTexture(label: string, accent = "#4f7cff"): THREE.CanvasTexture {
  const key = `${label}:${accent}`;
  const cached = textureCache.get(key);
  if (cached) return cached;

  const font = "500 22px ui-monospace, SFMono-Regular, Menlo, monospace";
  const measure = document.createElement("canvas").getContext("2d")!;
  measure.font = font;
  const textW = measure.measureText(label).width;
  const padX = 18;
  const logicalW = textW + padX * 2;
  const logicalH = 34;
  const dpr = 2;

  const canvas = document.createElement("canvas");
  canvas.width = logicalW * dpr;
  canvas.height = logicalH * dpr;
  const ctx = canvas.getContext("2d")!;
  ctx.scale(dpr, dpr);

  roundRect(ctx, 0, 0, logicalW, logicalH, logicalH / 2);
  ctx.fillStyle = "rgba(10, 10, 12, 0.92)";
  ctx.fill();

  ctx.strokeStyle = accent;
  ctx.lineWidth = 1.5;
  roundRect(ctx, 0.75, 0.75, logicalW - 1.5, logicalH - 1.5, logicalH / 2 - 1);
  ctx.stroke();

  ctx.fillStyle = "#e8e8e6";
  ctx.font = font;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label, logicalW / 2, logicalH / 2 + 1);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  textureCache.set(key, texture);
  return texture;
}

export function skillBadgeSize(label: string): [number, number] {
  const font = "500 22px ui-monospace, SFMono-Regular, Menlo, monospace";
  const measure = document.createElement("canvas").getContext("2d")!;
  measure.font = font;
  const textW = measure.measureText(label).width;
  return [(textW + 36) / 100, 0.34];
}
