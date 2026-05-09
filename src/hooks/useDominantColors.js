import { useEffect, useMemo, useState } from 'react';

const DEFAULT_COLORS = ['#2c1708', '#120b06', '#050403'];

function rgbToHex(r, g, b) {
  return `#${[r, g, b]
    .map((value) => Math.max(0, Math.min(255, value)).toString(16).padStart(2, '0'))
    .join('')}`;
}

function colorDistance(a, b) {
  return Math.sqrt((a.r - b.r) ** 2 + (a.g - b.g) ** 2 + (a.b - b.b) ** 2);
}

function saturation({ r, g, b }) {
  const max = Math.max(r, g, b) / 255;
  const min = Math.min(r, g, b) / 255;

  if (max === min) {
    return 0;
  }

  const lightness = (max + min) / 2;
  return (max - min) / (1 - Math.abs(2 * lightness - 1));
}

function brightness({ r, g, b }) {
  return (r * 0.299 + g * 0.587 + b * 0.114) / 255;
}

function normalizeFallback(fallbackPalette) {
  const colors = fallbackPalette?.length ? fallbackPalette : DEFAULT_COLORS;
  return {
    primary: colors[0] || DEFAULT_COLORS[0],
    secondary: colors[1] || DEFAULT_COLORS[1],
    dark: colors[2] || DEFAULT_COLORS[2],
    accent: colors[0] || DEFAULT_COLORS[0],
    key: colors.join('-'),
  };
}

export default function useDominantColors(imageSrc, fallbackPalette) {
  const fallback = useMemo(() => normalizeFallback(fallbackPalette), [fallbackPalette]);
  const [colors, setColors] = useState(fallback);

  useEffect(() => {
    setColors(fallback);

    if (!imageSrc || typeof window === 'undefined') {
      return undefined;
    }

    let isActive = true;
    const image = new Image();
    image.crossOrigin = 'anonymous';
    image.decoding = 'async';

    image.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        const size = 48;
        canvas.width = size;
        canvas.height = size;
        const context = canvas.getContext('2d', { willReadFrequently: true });
        context.drawImage(image, 0, 0, size, size);
        const pixels = context.getImageData(0, 0, size, size).data;
        const buckets = new Map();

        for (let index = 0; index < pixels.length; index += 16) {
          const alpha = pixels[index + 3];

          if (alpha < 140) {
            continue;
          }

          const r = pixels[index];
          const g = pixels[index + 1];
          const b = pixels[index + 2];
          const bright = brightness({ r, g, b });

          if (bright < 0.06 || bright > 0.94) {
            continue;
          }

          const key = `${r >> 4}-${g >> 4}-${b >> 4}`;
          const existing = buckets.get(key) || { r: 0, g: 0, b: 0, count: 0 };
          existing.r += r;
          existing.g += g;
          existing.b += b;
          existing.count += 1;
          buckets.set(key, existing);
        }

        const palette = Array.from(buckets.values())
          .map((bucket) => {
            const color = {
              r: Math.round(bucket.r / bucket.count),
              g: Math.round(bucket.g / bucket.count),
              b: Math.round(bucket.b / bucket.count),
              count: bucket.count,
            };

            return {
              ...color,
              score: bucket.count * (0.7 + saturation(color)) * (0.55 + brightness(color)),
            };
          })
          .sort((a, b) => b.score - a.score);

        const selected = [];

        palette.forEach((candidate) => {
          if (selected.length >= 3) {
            return;
          }

          const isDistinct = selected.every((color) => colorDistance(candidate, color) > 54);

          if (isDistinct) {
            selected.push(candidate);
          }
        });

        if (!selected.length || !isActive) {
          return;
        }

        const [primary, secondary = selected[0], dark = selected[selected.length - 1]] = selected;
        setColors({
          primary: rgbToHex(primary.r, primary.g, primary.b),
          secondary: rgbToHex(secondary.r, secondary.g, secondary.b),
          dark: rgbToHex(Math.round(dark.r * 0.45), Math.round(dark.g * 0.45), Math.round(dark.b * 0.45)),
          accent: rgbToHex(primary.r, primary.g, primary.b),
          key: selected.map((color) => `${color.r}-${color.g}-${color.b}`).join('-'),
        });
      } catch {
        if (isActive) {
          setColors(fallback);
        }
      }
    };

    image.onerror = () => {
      if (isActive) {
        setColors(fallback);
      }
    };

    image.src = imageSrc;

    return () => {
      isActive = false;
    };
  }, [fallback, imageSrc]);

  return colors;
}
