import { createRandom } from '../../core/random.ts';

/**
 * Drawing the frost on a canvas. Wiping cuts holes into it ("destination-out"),
 * and the frost slowly grows back by painting thin new layers over it.
 */

/** A frost texture: milky ice with a few frost flowers, the same on every device. */
export function createFrostTexture(size: number): HTMLCanvasElement {
  const texture = document.createElement('canvas');
  texture.width = size;
  texture.height = size;
  const context = texture.getContext('2d');
  if (!context) {
    return texture;
  }
  const gradient = context.createLinearGradient(0, 0, size, size);
  gradient.addColorStop(0, '#e9f2fb');
  gradient.addColorStop(1, '#c9dcef');
  context.fillStyle = gradient;
  context.fillRect(0, 0, size, size);

  const random = createRandom(9);
  context.strokeStyle = 'rgba(255, 255, 255, 0.85)';
  context.lineWidth = Math.max(1, size / 260);
  for (let flower = 0; flower < 14; flower += 1) {
    const x = random() * size;
    const y = random() * size;
    const length = size * (0.06 + random() * 0.1);
    for (let arm = 0; arm < 6; arm += 1) {
      const angle = (arm * Math.PI) / 3 + random() * 0.3;
      const endX = x + Math.cos(angle) * length;
      const endY = y + Math.sin(angle) * length;
      context.beginPath();
      context.moveTo(x, y);
      context.lineTo(endX, endY);
      // Little side branches make it look like ice crystals.
      for (let branch = 1; branch <= 2; branch += 1) {
        const bx = x + Math.cos(angle) * length * (branch / 3);
        const by = y + Math.sin(angle) * length * (branch / 3);
        context.moveTo(bx, by);
        context.lineTo(bx + Math.cos(angle + 0.7) * length * 0.25, by + Math.sin(angle + 0.7) * length * 0.25);
        context.moveTo(bx, by);
        context.lineTo(bx + Math.cos(angle - 0.7) * length * 0.25, by + Math.sin(angle - 0.7) * length * 0.25);
      }
      context.stroke();
    }
  }
  return texture;
}

export function coverWithFrost(canvas: HTMLCanvasElement, texture: HTMLCanvasElement, alpha = 1): void {
  const context = canvas.getContext('2d');
  if (!context) {
    return;
  }
  context.save();
  context.globalCompositeOperation = 'source-over';
  context.globalAlpha = alpha;
  context.drawImage(texture, 0, 0, canvas.width, canvas.height);
  context.restore();
}

/**
 * Wipes at (x, y) in canvas pixels. `strength` 1 cuts a clear hole; a smaller strength only thins
 * the ice a little, so the finger has to rub the same spot many times (the ice has several layers).
 */
export function wipe(canvas: HTMLCanvasElement, x: number, y: number, radius: number, strength = 1): void {
  const context = canvas.getContext('2d');
  if (!context) {
    return;
  }
  const gradient = context.createRadialGradient(x, y, radius * 0.5, x, y, radius);
  gradient.addColorStop(0, 'rgba(0, 0, 0, 1)');
  gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
  context.save();
  context.globalCompositeOperation = 'destination-out';
  context.globalAlpha = strength;
  context.fillStyle = gradient;
  context.beginPath();
  context.arc(x, y, radius, 0, Math.PI * 2);
  context.fill();
  context.restore();
}
