import { useEffect, useRef, useState } from "react";

export default function NeuralVisual() {
  const canvasRef = useRef(null);
  const [webglReady, setWebglReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    if (!canvas || !window.WebGLRenderingContext || reducedMotion) return undefined;

    let active = true;
    let animationFrame = 0;
    let observer;
    let resizeHandler;
    let neuralScene;

    async function initialize() {
      const { createNeuralScene } = await import("./createNeuralScene.js");
      if (!active) return;

      try {
        neuralScene = createNeuralScene(canvas);
      } catch (error) {
        console.warn("WebGL is unavailable; showing the static visual fallback.", error);
        return;
      }

      const resize = () => {
        neuralScene.resize(canvas.clientWidth, canvas.clientHeight);
      };
      const host = canvas.parentElement;
      if (typeof ResizeObserver !== "undefined" && host) {
        observer = new ResizeObserver(resize);
        observer.observe(host);
      } else {
        resizeHandler = resize;
        window.addEventListener("resize", resizeHandler);
      }
      resize();
      setWebglReady(true);

      const startedAt = performance.now();
      const animate = (now) => {
        if (!active) return;
        neuralScene.render((now - startedAt) / 1000);
        animationFrame = window.requestAnimationFrame(animate);
      };
      animationFrame = window.requestAnimationFrame(animate);
    }

    initialize().catch((error) => {
      if (active) console.warn("The 3D visual could not be initialized.", error);
    });

    return () => {
      active = false;
      window.cancelAnimationFrame(animationFrame);
      observer?.disconnect();
      if (resizeHandler) window.removeEventListener("resize", resizeHandler);
      neuralScene?.dispose();
    };
  }, []);

  return (
    <figure
      className={`neural-visual ${webglReady ? "is-webgl-ready" : ""}`}
      aria-label="A softly rotating 3D neural lattice"
      role="img"
    >
      <div className="visual-glow" aria-hidden="true" />
      <canvas ref={canvasRef} className="neural-canvas" aria-hidden="true" />
      <div className="visual-fallback" aria-hidden="true">
        <span className="fallback-ring fallback-ring-one" />
        <span className="fallback-ring fallback-ring-two" />
        <span className="fallback-core" />
      </div>
      <figcaption className="visual-caption">
        <span>01 — SYSTEMS IN MOTION</span>
        <span>MODEL / CONTEXT / TOOLS</span>
      </figcaption>
      <span className="visual-orbit-label visual-label-top">INTELLIGENCE</span>
      <span className="visual-orbit-label visual-label-bottom">ENGINEERED FOR PEOPLE</span>
    </figure>
  );
}
