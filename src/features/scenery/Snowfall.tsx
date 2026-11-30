import { useEffect, useRef } from 'react';
import { createRandom } from '../../core/random.ts';
import { createSnowflake, snowflakeAt } from './snowModel.ts';
import './Snowfall.css';

const FLAKE_COUNT = 46;
const REDUCED_FLAKE_COUNT = 12;

function drawFlake(context: CanvasRenderingContext2D, x: number, y: number, size: number, rotation: number) {
  if (size < 5) {
    context.beginPath();
    context.arc(x, y, size / 2, 0, Math.PI * 2);
    context.fill();
    return;
  }
  for (let arm = 0; arm < 3; arm += 1) {
    const angle = rotation + (arm * Math.PI) / 3;
    const dx = Math.cos(angle) * size;
    const dy = Math.sin(angle) * size;
    context.beginPath();
    context.moveTo(x - dx, y - dy);
    context.lineTo(x + dx, y + dy);
    context.stroke();
  }
}

/** Falling snow drawn on a canvas. Pauses while the page is hidden. */
export function Snowfall() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) {
      return undefined;
    }
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const random = createRandom(7);
    let width = 0;
    let height = 0;
    let flakes: ReturnType<typeof createSnowflake>[] = [];
    let frame = 0;

    function resize() {
      if (!canvas || !context) return;
      const ratio = window.devicePixelRatio || 1;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = reducedMotion ? REDUCED_FLAKE_COUNT : FLAKE_COUNT;
      flakes = Array.from({ length: count }, () => {
        const flake = createSnowflake(random, width);
        return { ...flake, fallDistance: flake.fallDistance * (height / 844) };
      });
    }

    function render(time: number) {
      if (!context) return;
      context.clearRect(0, 0, width, height);
      context.lineWidth = 1.4;
      flakes.forEach((flake) => {
        const state = snowflakeAt(flake, time);
        if (state.alpha <= 0.02) return;
        context.fillStyle = `rgba(255, 255, 255, ${(0.92 * state.alpha).toFixed(3)})`;
        context.strokeStyle = context.fillStyle;
        drawFlake(context, state.x, state.y, flake.size, state.rotation);
      });
      frame = window.requestAnimationFrame(render);
    }

    resize();
    frame = window.requestAnimationFrame(render);
    window.addEventListener('resize', resize);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="snowfall" aria-hidden="true" />;
}
