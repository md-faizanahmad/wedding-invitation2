"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
} from "react";

export default function useScratchReveal() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isScratching = useRef(false);
  const lastPoint = useRef<{ x: number; y: number } | null>(null);
  const sampleIndices = useRef<number[]>([]);

  const [isRevealed, setIsRevealed] = useState(false);

  const drawHeart = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = "source-over";
    ctx.clearRect(0, 0, rect.width, rect.height);

    const width = rect.width;
    const height = rect.height;

    // Symmetrical heart shape
    const heart = new Path2D();

    heart.moveTo(width * 0.5, height * 0.88);
    heart.bezierCurveTo(
      width * 0.39,
      height * 0.78,
      width * 0.07,
      height * 0.59,
      width * 0.07,
      height * 0.36,
    );
    heart.bezierCurveTo(
      width * 0.07,
      height * 0.13,
      width * 0.34,
      height * 0.04,
      width * 0.5,
      height * 0.29,
    );
    heart.bezierCurveTo(
      width * 0.66,
      height * 0.04,
      width * 0.93,
      height * 0.13,
      width * 0.93,
      height * 0.36,
    );
    heart.bezierCurveTo(
      width * 0.93,
      height * 0.59,
      width * 0.61,
      height * 0.78,
      width * 0.5,
      height * 0.88,
    );
    heart.closePath();

    ctx.save();
    ctx.clip(heart);

    // Champagne gold gradient
    const gradient = ctx.createLinearGradient(
      width * 0.12,
      height * 0.08,
      width * 0.88,
      height * 0.9,
    );

    gradient.addColorStop(0, "#fff0b0");
    gradient.addColorStop(0.18, "#e9ce82");
    gradient.addColorStop(0.42, "#c99f51");
    gradient.addColorStop(0.62, "#e6c477");
    gradient.addColorStop(0.82, "#c69a4d");
    gradient.addColorStop(1, "#f4df9f");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // Metallic highlight
    const highlight = ctx.createRadialGradient(
      width * 0.3,
      height * 0.2,
      2,
      width * 0.3,
      height * 0.2,
      width * 0.65,
    );

    highlight.addColorStop(0, "rgba(255,255,230,0.42)");
    highlight.addColorStop(0.45, "rgba(255,244,200,0.12)");
    highlight.addColorStop(1, "rgba(255,255,255,0)");

    ctx.fillStyle = highlight;
    ctx.fillRect(0, 0, width, height);

    // Glitter texture
    for (let i = 0; i < 550; i++) {
      const x = Math.random() * width;
      const y = Math.random() * height;
      const radius = Math.random() * 1.1 + 0.25;

      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);

      ctx.globalAlpha = Math.random() * 0.55 + 0.15;
      ctx.fillStyle =
        i % 4 === 0 ? "#fffbea" : i % 2 === 0 ? "#987039" : "#f9e7ac";

      ctx.fill();
    }

    ctx.restore();

    // Gold outline
    ctx.save();
    ctx.globalAlpha = 1;
    ctx.strokeStyle = "#a17a38";
    ctx.lineWidth = 2.2;
    ctx.stroke(heart);

    ctx.strokeStyle = "rgba(255,244,205,0.7)";
    ctx.lineWidth = 0.8;
    ctx.stroke(heart);
    ctx.restore();

    // Track visible heart pixels
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);

    const indices: number[] = [];

    for (let i = 3; i < imageData.data.length; i += 16) {
      if (imageData.data[i] > 200) {
        indices.push(i);
      }
    }

    sampleIndices.current = indices;
    setIsRevealed(false);
  }, []);

  useEffect(() => {
    drawHeart();

    const canvas = canvasRef.current;
    if (!canvas) return;

    const observer = new ResizeObserver(() => {
      if (!isScratching.current) {
        drawHeart();
      }
    });

    observer.observe(canvas);

    return () => observer.disconnect();
  }, [drawHeart]);

  const checkReveal = useCallback((ctx: CanvasRenderingContext2D) => {
    const indices = sampleIndices.current;
    if (!indices.length) return;

    const pixels = ctx.getImageData(
      0,
      0,
      ctx.canvas.width,
      ctx.canvas.height,
    ).data;

    let erased = 0;

    for (const index of indices) {
      if (pixels[index] < 30) erased++;
    }

    if (erased / indices.length >= 0.45) {
      isScratching.current = false;
      lastPoint.current = null;
      setIsRevealed(true);
    }
  }, []);

  const getPosition = (event: PointerEvent<HTMLCanvasElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();

    return {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    };
  };

  const handlePointerDown = (event: PointerEvent<HTMLCanvasElement>) => {
    if (isRevealed || event.button !== 0) return;

    event.preventDefault();

    const canvas = event.currentTarget;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.setPointerCapture(event.pointerId);

    isScratching.current = true;
    lastPoint.current = getPosition(event);

    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(lastPoint.current.x, lastPoint.current.y, 19, 0, Math.PI * 2);
    ctx.fill();

    checkReveal(ctx);
  };

  const handlePointerMove = (event: PointerEvent<HTMLCanvasElement>) => {
    if (!isScratching.current || isRevealed) return;

    const ctx = event.currentTarget.getContext("2d");
    if (!ctx) return;

    const point = getPosition(event);
    const previous = lastPoint.current;

    if (!previous) return;

    ctx.globalCompositeOperation = "destination-out";
    ctx.lineWidth = 38;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    ctx.beginPath();
    ctx.moveTo(previous.x, previous.y);
    ctx.lineTo(point.x, point.y);
    ctx.stroke();

    lastPoint.current = point;
    checkReveal(ctx);
  };

  const handlePointerUp = (event: PointerEvent<HTMLCanvasElement>) => {
    isScratching.current = false;
    lastPoint.current = null;

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handleLostPointerCapture = () => {
    isScratching.current = false;
    lastPoint.current = null;
  };

  const revealWithoutScratching = () => {
    isScratching.current = false;
    lastPoint.current = null;
    setIsRevealed(true);
  };

  return {
    canvasRef,
    isRevealed,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    handleLostPointerCapture,
    revealWithoutScratching,
  };
}
