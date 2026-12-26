import { useEffect, useRef } from "react";
import { arabicFont, bismillah, drawMarch, duration } from "./march-motion";

export default function MarchIntro({ playing }: { playing: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const element = canvas.current;
    const context = element?.getContext("2d");
    if (!element || !context) return;
    let frame = 0;
    let disposed = false;
    const start = performance.now();
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const paint = () => {
      const ratio = Math.min(window.devicePixelRatio, 2);
      const width = Math.round(element.clientWidth * ratio);
      const height = Math.round(element.clientHeight * ratio);
      if (element.width !== width) element.width = width;
      if (element.height !== height) element.height = height;
      if (!width || !height) return;
      const elapsed = playing && !reducedMotion ? performance.now() - start : duration;
      drawMarch(context, elapsed, !playing);
    };
    const observe = new ResizeObserver(paint);
    observe.observe(element);
    document.fonts.load(arabicFont, bismillah).then(() => {
      if (!disposed) paint();
    });
    if (playing && !reducedMotion) {
      const animate = () => {
        paint();
        if (performance.now() - start < duration) frame = requestAnimationFrame(animate);
      };
      frame = requestAnimationFrame(animate);
    } else {
      paint();
    }
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observe.disconnect();
    };
  }, [playing]);
  return <canvas ref={canvas} className="march-motion" aria-hidden="true" />;
}
