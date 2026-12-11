import { useEffect, useRef, useState } from "react";
import { cn } from "./cn";

const NOISE_TILE_SIZE = 128;
const NOISE_GRAIN_SIZE = 2;
const FLICKER_LINGER_MS = 400;

type Flicker = { kind: "still" } | { kind: "flickering"; stopTimer: number };

function createNoiseTileUrl(): string {
  const canvas = document.createElement("canvas");
  canvas.width = NOISE_TILE_SIZE;
  canvas.height = NOISE_TILE_SIZE;
  const context = canvas.getContext("2d");
  if (!context) return "";
  const image = context.createImageData(NOISE_TILE_SIZE, NOISE_TILE_SIZE);
  for (let alphaIndex = 3; alphaIndex < image.data.length; alphaIndex += 4) {
    image.data[alphaIndex] = Math.random() * 255;
  }
  context.putImageData(image, 0, 0);
  return canvas.toDataURL();
}

/**
 * Fills its parent and listens for the pointer on it, so the parent needs
 * `relative isolate overflow-hidden`; without them the noise spills out or
 * covers the content.
 */
export function StaticBackdrop({ className }: { className?: string }) {
  const [noiseTileUrl] = useState(createNoiseTileUrl);
  const noiseRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const noise = noiseRef.current;
    const surface = noise?.parentElement;
    if (!noise || !surface) return;

    let state: Flicker = { kind: "still" };

    const freeze = () => {
      if (state.kind === "flickering") window.clearTimeout(state.stopTimer);
      state = { kind: "still" };
      noise.style.animationPlayState = "paused";
    };

    const onPointerMove = () => {
      if (state.kind === "flickering") window.clearTimeout(state.stopTimer);
      state = {
        kind: "flickering",
        stopTimer: window.setTimeout(freeze, FLICKER_LINGER_MS),
      };
      noise.style.animationPlayState = "running";
    };

    surface.addEventListener("pointermove", onPointerMove);
    surface.addEventListener("pointerleave", freeze);
    return () => {
      surface.removeEventListener("pointermove", onPointerMove);
      surface.removeEventListener("pointerleave", freeze);
      freeze();
    };
  }, []);

  return (
    <div
      ref={noiseRef}
      aria-hidden
      className={cn(
        "pointer-events-none absolute -z-10 animate-[static-flicker_1s_steps(1,end)_infinite] bg-current text-label-tertiary opacity-10 [animation-play-state:paused] motion-reduce:animate-none",
        className,
      )}
      style={{
        inset: -NOISE_TILE_SIZE,
        maskImage: `url(${noiseTileUrl})`,
        maskSize: NOISE_TILE_SIZE * NOISE_GRAIN_SIZE,
        imageRendering: "pixelated",
      }}
    />
  );
}
