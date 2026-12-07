"use client";

import { invitation } from "@/data/invitation";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
} from "react";

export default function ScratchReveal() {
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

    const heart = new Path2D();

    heart.moveTo(width / 2, height * 0.88);
    heart.bezierCurveTo(
      width * 0.12,
      height * 0.62,
      width * 0.02,
      height * 0.37,
      width * 0.23,
      height * 0.22,
    );
    heart.bezierCurveTo(
      width * 0.36,
      height * 0.12,
      width * 0.47,
      height * 0.22,
      width / 2,
      height * 0.35,
    );
    heart.bezierCurveTo(
      width * 0.66,
      height * 0.12,
      width * 0.89,
      height * 0.17,
      width * 0.96,
      height * 0.39,
    );
    heart.bezierCurveTo(
      width * 1.02,
      height * 0.59,
      width * 0.75,
      height * 0.78,
      width / 2,
      height * 0.88,
    );
    heart.closePath();

    ctx.save();
    ctx.clip(heart);

    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, "#fff4c9");
    gradient.addColorStop(0.25, "#e8c979");
    gradient.addColorStop(0.55, "#bd9145");
    gradient.addColorStop(0.8, "#d7ae61");
    gradient.addColorStop(1, "#fff0b5");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // Fine glitter texture
    for (let i = 0; i < 650; i++) {
      const x = Math.random() * width;
      const y = Math.random() * height;
      const radius = Math.random() * 1.2 + 0.25;

      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fillStyle = i % 3 === 0 ? "#fffbea" : "#89632f";
      ctx.globalAlpha = Math.random() * 0.65 + 0.2;
      ctx.fill();
    }

    ctx.restore();

    ctx.globalAlpha = 1;
    ctx.strokeStyle = "#a98240";
    ctx.lineWidth = 2;
    ctx.stroke(heart);

    // Store only initially visible pixels inside the heart.
    // This prevents transparent canvas corners from affecting progress.
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);

    const indices: number[] = [];
    const step = 16;

    for (let i = 3; i < imageData.data.length; i += step) {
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
      if (pixels[index] < 30) {
        erased++;
      }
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

    const point = getPosition(event);
    lastPoint.current = point;

    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(point.x, point.y, 19, 0, Math.PI * 2);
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

  return (
    <section className="flex min-h-[85svh] flex-col items-center justify-center bg-[#f8f2e8] px-6 py-16 text-center">
      <p className="font-body text-[10px] font-semibold uppercase tracking-[0.3em] text-[#806b49]">
        A little surprise awaits
      </p>

      <h2 className="mt-4 font-heading text-4xl italic text-[#46513c]">
        Scratch to Reveal
      </h2>

      <p className="mt-3 max-w-xs font-body text-sm leading-6 text-[#625640]">
        Gently rub the golden heart with your finger to discover your surprise.
      </p>

      <div className="relative mt-8 aspect-square w-full max-w-[290px]">
        {/* Hidden message */}
        <div className="absolute inset-0 flex flex-col items-center justify-center px-10">
          <span className="text-3xl text-[#a17d43]">♥</span>

          <p className="mt-3 font-heading text-2xl italic text-[#46513c]">
            Save the Date
          </p>

          <p className="mt-2 font-heading text-xl text-[#625640]">
            {invitation.event.date}
          </p>

          <p className="mt-3 font-body text-xs leading-5 text-[#625640]">
            We can&apos;t wait to celebrate with you!
          </p>
        </div>

        {/* Interactive scratch layer */}
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onLostPointerCapture={() => {
            isScratching.current = false;
            lastPoint.current = null;
          }}
          className={`absolute inset-0 h-full w-full touch-none select-none ${
            isRevealed
              ? "pointer-events-none opacity-0 transition-opacity duration-700"
              : "cursor-crosshair"
          }`}
          aria-label="Scratch the golden heart to reveal the wedding date"
        />
      </div>

      <p className="mt-6 font-body text-[10px] font-semibold uppercase tracking-[0.2em] text-[#806b49]">
        {isRevealed ? "Surprise revealed ♥" : "Scratch the golden heart"}
      </p>

      {!isRevealed && (
        <button
          type="button"
          onClick={() => setIsRevealed(true)}
          className="mt-4 text-xs font-medium text-[#806b49] underline underline-offset-4 transition-colors hover:text-[#46513c]"
        >
          Reveal without scratching
        </button>
      )}
    </section>
  );
}
