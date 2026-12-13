import React from "react";
import { assetUrl } from "@/lib/pokeapi";

export type Direction = "down" | "up" | "left" | "right";

interface PixelTrainerProps {
  direction: Direction;
  step: number; // 0 = idle, 1 = walk frame 1, 2 = walk frame 2
  size?: number;
}

/**
 * Authentic Game Boy Advance Pokémon Emerald overworld trainer sprite sheet
 * (144x32 = 9 frames of 16x32: down/up/left idle + 2 walk frames each; right mirrors left).
 */
export const PixelTrainer: React.FC<PixelTrainerProps> = ({
  direction,
  step,
  size = 44,
}) => {
  // Frame index mapping from pret/pokeemerald brendan/walking.png
  let frameIndex = 0;
  let flipX = false;

  if (direction === "down") {
    frameIndex = step === 0 ? 0 : step === 1 ? 3 : 4;
  } else if (direction === "up") {
    frameIndex = step === 0 ? 1 : step === 1 ? 5 : 6;
  } else if (direction === "left") {
    frameIndex = step === 0 ? 2 : step === 1 ? 7 : 8;
  } else if (direction === "right") {
    frameIndex = step === 0 ? 2 : step === 1 ? 7 : 8;
    flipX = true;
  }

  // Aspect ratio of each frame is 16x32 (1:2)
  const spriteHeight = size;
  const spriteWidth = Math.round(size / 2);

  return (
    <div
      className="relative flex items-end justify-center select-none pointer-events-none"
      style={{ width: spriteWidth + 8, height: spriteHeight }}
      aria-label="Pokémon Emerald Overworld Trainer"
    >
      {/* Classic GBA oval shadow under feet */}
      <div
        className="absolute bottom-0.5 rounded-full bg-black/35"
        style={{
          width: spriteWidth * 0.85,
          height: 5,
        }}
      />

      {/* Sliced 16x32 GBA Emerald frame */}
      <div
        className="pixelated"
        style={{
          width: spriteWidth,
          height: spriteHeight,
          backgroundImage: `url(${assetUrl("/images/sprites/emerald-trainer.png")})`,
          backgroundRepeat: "no-repeat",
          backgroundSize: `${spriteWidth * 9}px ${spriteHeight}px`,
          backgroundPosition: `-${frameIndex * spriteWidth}px 0px`,
          transform: flipX ? "scaleX(-1)" : undefined,
        }}
      />
    </div>
  );
};
