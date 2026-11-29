import { useEffect, useRef, useState } from "react";

export default function PortfolioWorld({ zoneIndex, onZoneSelect }) {
  const canvasRef = useRef(null);
  const worldRef = useRef(null);
  const zoneIndexRef = useRef(zoneIndex);
  const [webglReady, setWebglReady] = useState(false);

  useEffect(() => {
    zoneIndexRef.current = zoneIndex;
    worldRef.current?.moveTo(zoneIndex);
  }, [zoneIndex]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !window.WebGLRenderingContext) return undefined;

    let active = true;
    let animationFrame = 0;
    let observer;
    let resizeHandler;

    async function initialize() {
      const { createPortfolioWorld } = await import("./createPortfolioWorld.js");
      if (!active) return;

      worldRef.current = createPortfolioWorld(
        canvas,
        onZoneSelect,
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false,
      );
      worldRef.current.moveTo(zoneIndexRef.current);

      const resize = () => {
        worldRef.current?.resize(canvas.clientWidth, canvas.clientHeight);
      };
      if (typeof ResizeObserver !== "undefined" && canvas.parentElement) {
        observer = new ResizeObserver(resize);
        observer.observe(canvas.parentElement);
      } else {
        resizeHandler = resize;
        window.addEventListener("resize", resizeHandler);
      }

      resize();
      setWebglReady(true);

      const startedAt = performance.now();
      const animate = (now) => {
        if (!active) return;
        worldRef.current?.render((now - startedAt) / 1000);
        animationFrame = window.requestAnimationFrame(animate);
      };
      animationFrame = window.requestAnimationFrame(animate);
    }

    initialize().catch((error) => {
      if (active) console.warn("The 3D portfolio world could not be initialized.", error);
    });

    return () => {
      active = false;
      window.cancelAnimationFrame(animationFrame);
      observer?.disconnect();
      if (resizeHandler) window.removeEventListener("resize", resizeHandler);
      worldRef.current?.dispose();
      worldRef.current = null;
    };
  }, [onZoneSelect]);

  return (
    <div className={`world-renderer ${webglReady ? "is-world-ready" : ""}`} aria-hidden="true">
      <canvas ref={canvasRef} className="world-canvas" />
      <div className="world-fallback">
        <span className="fallback-moon" />
        <span className="fallback-island fallback-island-one" />
        <span className="fallback-island fallback-island-two" />
        <span className="fallback-gate" />
      </div>
      <div className="world-grain" />
    </div>
  );
}
