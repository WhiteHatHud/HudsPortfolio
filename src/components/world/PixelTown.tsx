import React, { useEffect, useRef, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
  COMPANION_POKEMON,
  getItemSprite,
  getOverworldPokemonIcon,
  getPokemonStaticSprite,
} from "@/lib/pokeapi";
import { PixelTrainer, Direction } from "./PixelTrainer";
import {
  ItemShopHouseArt,
  CozyHomeHouseArt,
  StarterLabHouseArt,
} from "./PixelHouses";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Sun, Moon } from "lucide-react";
import { useTheme } from "@/lib/theme";

const MAP_W = 960;
const MAP_H = 520;
const PLAYER_W = 28;
const PLAYER_H = 44;
const MOVE_SPEED = 195;

interface HouseDef {
  id: "projects" | "hobbies" | "contact";
  label: string;
  subtitle: string;
  route: string;
  x: number;
  y: number;
  w: number;
  h: number;
  doorX: number;
  doorY: number;
  mascotId: number;
  mascotName: string;
  mascotOffsetX: number;
  mascotOffsetY: number;
  dialogue: string;
}

const HOUSES: HouseDef[] = [
  {
    id: "projects",
    label: "HACKATHON & PROJECTS",
    subtitle: "POKé MART",
    route: "/projects",
    x: 72,
    y: 112,
    w: 224,
    h: 178,
    doorX: 184,
    doorY: 292,
    mascotId: 479, // Rotom
    mascotName: "Rotom",
    mascotOffsetX: -32,
    mascotOffsetY: 132,
    dialogue:
      "POKé MART — HACKATHON & PROJECTS! Browse HUD's builds like an Item Shop. Press ENTER or click to go inside!",
  },
  {
    id: "hobbies",
    label: "HOBBIES & FOOD",
    subtitle: "HUD'S HOUSE",
    route: "/hobbies",
    x: 368,
    y: 112,
    w: 224,
    h: 178,
    doorX: 480,
    doorY: 292,
    mascotId: 143, // Snorlax
    mascotName: "Snorlax",
    mascotOffsetX: 214,
    mascotOffsetY: 126,
    dialogue:
      "HUD'S HOUSE — HOBBIES & FOOD! Step inside for home-cooked recipes, gym logs & study notes. Press ENTER or click!",
  },
  {
    id: "contact",
    label: "CONTACT ME",
    subtitle: "POKéMON LAB",
    route: "/contact",
    x: 664,
    y: 112,
    w: 224,
    h: 178,
    doorX: 776,
    doorY: 292,
    mascotId: 133, // Eevee
    mascotName: "Eevee",
    mascotOffsetX: 214,
    mascotOffsetY: 132,
    dialogue:
      "POKéMON LAB — CONTACT ME! Pick one of the 3 Starter POKé BALLS on the table to reach HUD!",
  },
];

// Littleroot Town perimeter Hoenn pine trees
const TREES = [
  { x: 10, y: 18 },
  { x: 10, y: 104 },
  { x: 10, y: 196 },
  { x: 10, y: 290 },
  { x: 10, y: 384 },
  { x: 10, y: 454 },
  { x: 912, y: 18 },
  { x: 912, y: 104 },
  { x: 912, y: 196 },
  { x: 912, y: 290 },
  { x: 912, y: 384 },
  { x: 912, y: 454 },
  { x: 112, y: 12 },
  { x: 314, y: 12 },
  { x: 610, y: 12 },
  { x: 818, y: 12 },
];

// Classic Littleroot pixel flower patches
const FLOWERS = [
  { x: 100, y: 416, color: "#f85858" },
  { x: 122, y: 432, color: "#f8d830" },
  { x: 280, y: 422, color: "#f8f8f8" },
  { x: 318, y: 336, color: "#f8d830" },
  { x: 632, y: 336, color: "#f85858" },
  { x: 676, y: 426, color: "#f8d830" },
  { x: 822, y: 416, color: "#f85858" },
  { x: 846, y: 434, color: "#f8f8f8" },
];

function rectsOverlap(
  ax: number,
  ay: number,
  aw: number,
  ah: number,
  bx: number,
  by: number,
  bw: number,
  bh: number
) {
  return ax < bx + bw && ax + aw > bx && ay < by + bh && ay + ah > by;
}

const EmeraldTree: React.FC = () => (
  <svg
    viewBox="0 0 24 32"
    shapeRendering="crispEdges"
    className="w-full h-full pixelated"
  >
    {/* Ground shadow */}
    <rect x="4" y="28" width="16" height="3" fill="rgba(0,0,0,0.22)" />
    {/* Trunk */}
    <rect x="8" y="23" width="8" height="7" fill="#583818" />
    <rect x="10" y="23" width="4" height="7" fill="#785028" />
    {/* Classic Hoenn Layered Pine Canopy */}
    <rect x="2" y="15" width="20" height="10" fill="#185028" />
    <rect x="3" y="14" width="18" height="8" fill="#287038" />
    <rect x="4" y="8" width="16" height="9" fill="#308840" />
    <rect x="6" y="3" width="12" height="7" fill="#40a048" />
    <rect x="8" y="1" width="8" height="4" fill="#60b858" />
    {/* Pixel leaf highlights */}
    <rect x="6" y="10" width="3" height="2" fill="#60b858" />
    <rect x="14" y="15" width="3" height="2" fill="#40a048" />
  </svg>
);

const PixelFlower: React.FC<{ color: string }> = ({ color }) => (
  <svg viewBox="0 0 8 8" shapeRendering="crispEdges" className="w-full h-full pixelated">
    <rect x="3" y="5" width="2" height="3" fill="#287830" />
    <rect x="2" y="2" width="4" height="4" fill={color} />
    <rect x="3" y="3" width="2" height="2" fill="#f8f8b0" />
  </svg>
);

export const PixelTown: React.FC = () => {
  const navigate = useNavigate();
  const { isNight, toggleTheme } = useTheme();

  const [playerPos, setPlayerPos] = useState({ x: 466, y: 368 });
  const [followerPos, setFollowerPos] = useState({ x: 422, y: 382 });
  const [direction, setDirection] = useState<Direction>("up");
  const [step, setStep] = useState<number>(0);
  const [nearHouse, setNearHouse] = useState<HouseDef | null>(null);
  const [hoveredHouse, setHoveredHouse] = useState<HouseDef | null>(null);
  const [companionIdx, setCompanionIdx] = useState<number>(0);
  const [enteringHouse, setEnteringHouse] = useState<HouseDef | null>(null);

  const keysRef = useRef<Set<string>>(new Set());
  const posRef = useRef({ x: 466, y: 368 });
  const followerRef = useRef({ x: 422, y: 382 });
  const dirRef = useRef<Direction>("up");
  const walkAccumRef = useRef(0);
  const enteringRef = useRef(false);

  const companion = COMPANION_POKEMON[companionIdx];

  const enterHouse = useCallback(
    (house: HouseDef) => {
      if (enteringRef.current) return;
      enteringRef.current = true;
      setEnteringHouse(house);
      setTimeout(() => {
        navigate(house.route);
      }, 260);
    },
    [navigate]
  );

  // Keyboard listeners
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;

      const key = e.key.toLowerCase();
      if (
        ["arrowup", "arrowdown", "arrowleft", "arrowright", "w", "a", "s", "d"].includes(
          key
        )
      ) {
        e.preventDefault();
        keysRef.current.add(key);
      }

      if (key === "enter" || key === " ") {
        if (nearHouse) {
          e.preventDefault();
          enterHouse(nearHouse);
        }
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      keysRef.current.delete(e.key.toLowerCase());
    };

    const onBlur = () => {
      keysRef.current.clear();
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("blur", onBlur);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("blur", onBlur);
    };
  }, [nearHouse, enterHouse]);

  // 60fps GBA movement & collision loop
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!enteringRef.current) {
        const keys = keysRef.current;
        let vx = 0;
        let vy = 0;
        if (keys.has("arrowleft") || keys.has("a")) vx -= 1;
        if (keys.has("arrowright") || keys.has("d")) vx += 1;
        if (keys.has("arrowup") || keys.has("w")) vy -= 1;
        if (keys.has("arrowdown") || keys.has("s")) vy += 1;

        if (vx !== 0 || vy !== 0) {
          const len = Math.hypot(vx, vy);
          vx = (vx / len) * MOVE_SPEED * dt;
          vy = (vy / len) * MOVE_SPEED * dt;

          let nextDir: Direction = dirRef.current;
          if (Math.abs(vx) > Math.abs(vy)) {
            nextDir = vx < 0 ? "left" : "right";
          } else {
            nextDir = vy < 0 ? "up" : "down";
          }
          if (nextDir !== dirRef.current) {
            dirRef.current = nextDir;
            setDirection(nextDir);
          }

          const cur = posRef.current;
          let nextX = Math.max(52, Math.min(MAP_W - 52 - PLAYER_W, cur.x + vx));
          let nextY = Math.max(76, Math.min(MAP_H - 64 - PLAYER_H, cur.y + vy));

          const colliders = HOUSES.map((h) => ({
            x: h.x + 18,
            y: h.y + 42,
            w: h.w - 36,
            h: h.h - 52,
          }));

          const blockedX = colliders.some((c) =>
            rectsOverlap(nextX, cur.y, PLAYER_W, PLAYER_H, c.x, c.y, c.w, c.h)
          );
          if (blockedX) nextX = cur.x;

          const blockedY = colliders.some((c) =>
            rectsOverlap(nextX, nextY, PLAYER_W, PLAYER_H, c.x, c.y, c.w, c.h)
          );
          if (blockedY) nextY = cur.y;

          posRef.current = { x: nextX, y: nextY };
          setPlayerPos({ x: nextX, y: nextY });

          // Smooth 8-bit icon partner following behind
          const targetFX =
            nextDir === "left"
              ? nextX + 34
              : nextDir === "right"
              ? nextX - 38
              : nextX - 34;
          const targetFY =
            nextDir === "up"
              ? nextY + 30
              : nextDir === "down"
              ? nextY - 22
              : nextY + 12;
          const f = followerRef.current;
          followerRef.current = {
            x: f.x + (targetFX - f.x) * Math.min(1, dt * 7),
            y: f.y + (targetFY - f.y) * Math.min(1, dt * 7),
          };
          setFollowerPos({ ...followerRef.current });

          walkAccumRef.current += dt;
          if (walkAccumRef.current > 0.14) {
            walkAccumRef.current = 0;
            setStep((prev) => (prev === 1 ? 2 : 1));
          }

          const px = nextX + PLAYER_W / 2;
          const py = nextY + PLAYER_H / 2;
          const closest =
            HOUSES.find((h) => Math.hypot(px - h.doorX, py - h.doorY) < 58) || null;
          setNearHouse(closest);

          if (
            closest &&
            vy < 0 &&
            Math.abs(px - closest.doorX) < 28 &&
            py < closest.doorY + 10
          ) {
            enterHouse(closest);
          }
        } else {
          if (walkAccumRef.current !== 0) {
            walkAccumRef.current = 0;
            setStep(0);
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [enterHouse]);

  const holdKey = (key: string) => () => keysRef.current.add(key);
  const releaseKey = (key: string) => () => keysRef.current.delete(key);

  const activeHouse = hoveredHouse || nearHouse;
  const dialogueText = enteringHouse
    ? `Entering ${enteringHouse.label}...`
    : activeHouse
    ? activeHouse.dialogue
    : "Welcome to LITTLEROOT — HUDSPORTFOLIO! Use Arrow Keys / WASD to walk, or click any of the 3 houses!";

  return (
    <div className="w-full max-w-6xl mx-auto px-3 sm:px-6 py-4 sm:py-5 space-y-4 select-none">
      {/* GBA Top Location Banner & 8-bit Partner Switcher */}
      <div className="gba-window rounded-xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <img
            src={getItemSprite("town-map")}
            alt="Town Map"
            className="h-7 w-7 pixelated"
          />
          <div>
            <h1 className="font-pixel text-[11px] sm:text-xs text-[#285040]">
              LITTLEROOT TOWN • HUDSPORTFOLIO
            </h1>
            <p className="font-mono text-[11px] text-[#505860]">
              Hudzaifah Bin M. Taufiq — AI & Software Engineer
            </p>
          </div>
        </div>

        {/* 8-Bit Icon Partner Switcher + Day/Night Pill */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={toggleTheme}
            title={isNight ? "Switch town to Day" : "Switch town to Night"}
            className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 border-2 font-pixel text-[8px] transition-all mr-1 ${
              isNight
                ? "bg-[#1a2448] border-[#4f65a8] text-[#fde68a]"
                : "bg-[#fef3c7] border-[#d97706] text-[#92400e]"
            }`}
            style={{ textShadow: "none" }}
          >
            {isNight ? (
              <>
                <Moon className="h-3 w-3" />
                <span>NIGHT</span>
              </>
            ) : (
              <>
                <Sun className="h-3 w-3" />
                <span>DAY</span>
              </>
            )}
          </button>
          <span className="hidden sm:inline font-pixel text-[8px] text-[#485868] mr-1">
            PARTNER:
          </span>
          {COMPANION_POKEMON.map((poke, idx) => (
            <button
              key={poke.id}
              onClick={() => setCompanionIdx(idx)}
              title={`Walk with ${poke.name}`}
              className={`flex items-center gap-1 rounded-md px-2 py-1 border-2 transition-all ${
                idx === companionIdx
                  ? "bg-[#d0f0e0] border-[#308060] text-[#183828]"
                  : "bg-white border-[#c0c8d0] text-[#505860] hover:border-[#60a890]"
              }`}
            >
              <img
                src={getOverworldPokemonIcon(poke.id)}
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src =
                    getPokemonStaticSprite(poke.id);
                }}
                alt={poke.name}
                className="h-5 w-7 pixelated object-contain"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Main Pokémon Emerald Littleroot Town Viewport */}
      <div className="relative w-full aspect-[960/520] rounded-xl border-4 border-[#304858] bg-[#68b858] overflow-hidden shadow-[0_14px_40px_rgba(0,0,0,0.6)]">
        {/* Authentic Emerald Hoenn Grass Tilemap */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundColor: "#68b858",
            backgroundImage: `
              radial-gradient(circle at 25% 25%, #58a848 2px, transparent 2px),
              radial-gradient(circle at 75% 75%, #78c860 2px, transparent 2px),
              linear-gradient(90deg, rgba(40, 100, 40, 0.06) 1px, transparent 1px),
              linear-gradient(rgba(40, 100, 40, 0.06) 1px, transparent 1px)
            `,
            backgroundSize: "32px 32px, 32px 32px, 16px 16px, 16px 16px",
          }}
        />

        {/* Littleroot Sandy Dirt Road (Main Horizontal Path) */}
        <div
          className="absolute pointer-events-none border-y-[3px] border-[#c0a868]"
          style={{
            left: `${(160 / MAP_W) * 100}%`,
            top: `${(350 / MAP_H) * 100}%`,
            width: `${(640 / MAP_W) * 100}%`,
            height: `${(52 / MAP_H) * 100}%`,
            backgroundColor: "#e8d8a0",
            backgroundImage:
              "radial-gradient(circle at 20% 40%, #d8c488 1.5px, transparent 1.5px), radial-gradient(circle at 80% 70%, #f0e4b8 1.5px, transparent 1.5px)",
            backgroundSize: "24px 24px",
          }}
        />

        {/* Vertical dirt walkways leading up to each house door */}
        {HOUSES.map((h) => (
          <div
            key={`path-${h.id}`}
            className="absolute pointer-events-none border-x-[3px] border-[#c0a868]"
            style={{
              left: `${((h.doorX - 24) / MAP_W) * 100}%`,
              top: `${((h.doorY - 8) / MAP_H) * 100}%`,
              width: `${(48 / MAP_W) * 100}%`,
              height: `${(70 / MAP_H) * 100}%`,
              backgroundColor: "#e8d8a0",
            }}
          />
        ))}

        {/* Littleroot White Wooden Picket Fences (Bottom Border) */}
        <div
          className="absolute pointer-events-none flex items-end justify-between"
          style={{
            left: `${(84 / MAP_W) * 100}%`,
            bottom: `${(16 / MAP_H) * 100}%`,
            width: `${(792 / MAP_W) * 100}%`,
            height: `${(20 / MAP_H) * 100}%`,
          }}
        >
          <div
            className="w-full h-full pixelated"
            style={{
              backgroundImage:
                "repeating-linear-gradient(90deg, #f8f8f0 0px, #f8f8f0 8px, #586068 8px, #586068 10px, transparent 10px, transparent 16px)",
              borderTop: "3px solid #d8d8d0",
              borderBottom: "3px solid #98a0a8",
            }}
          />
        </div>

        {/* Classic Littleroot Wildflowers */}
        {FLOWERS.map((fl, i) => (
          <div
            key={i}
            className="absolute pointer-events-none animate-gba-bob"
            style={{
              left: `${(fl.x / MAP_W) * 100}%`,
              top: `${(fl.y / MAP_H) * 100}%`,
              width: `${(16 / MAP_W) * 100}%`,
              height: `${(16 / MAP_H) * 100}%`,
            }}
          >
            <PixelFlower color={fl.color} />
          </div>
        ))}

        {/* Perimeter Hoenn Pine Trees */}
        {TREES.map((t, i) => (
          <div
            key={`tree-${i}`}
            className="absolute pointer-events-none"
            style={{
              left: `${(t.x / MAP_W) * 100}%`,
              top: `${(t.y / MAP_H) * 100}%`,
              width: `${(38 / MAP_W) * 100}%`,
              height: `${(50 / MAP_H) * 100}%`,
            }}
          >
            <EmeraldTree />
          </div>
        ))}

        {/* The 3 Littleroot Buildings with GBA Wooden Town Signboards */}
        {HOUSES.map((house) => {
          const isHighlighted =
            nearHouse?.id === house.id || hoveredHouse?.id === house.id;
          return (
            <div
              key={house.id}
              onClick={() => enterHouse(house)}
              onMouseEnter={() => setHoveredHouse(house)}
              onMouseLeave={() => setHoveredHouse(null)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") enterHouse(house);
              }}
              aria-label={`Enter ${house.label}`}
              className="absolute cursor-pointer group focus:outline-none"
              style={{
                left: `${(house.x / MAP_W) * 100}%`,
                top: `${(house.y / MAP_H) * 100}%`,
                width: `${(house.w / MAP_W) * 100}%`,
                height: `${(house.h / MAP_H) * 100}%`,
                zIndex: 10,
              }}
            >
              {/* Classic GBA Wooden Town Signboard right on top of each house */}
              <div className="absolute -top-9 sm:-top-11 left-1/2 -translate-x-1/2 w-max max-w-[135%] z-20 flex flex-col items-center pointer-events-none">
                <div
                  className={`gba-sign px-2.5 sm:px-3 py-1 rounded-sm font-pixel text-[8px] sm:text-[9px] tracking-tight transition-transform ${
                    isHighlighted ? "-translate-y-1 scale-105" : ""
                  }`}
                >
                  {house.label}
                </div>
              </div>

              {/* Gen 3 House Pixel Art */}
              {house.id === "projects" && (
                <ItemShopHouseArt highlighted={isHighlighted} />
              )}
              {house.id === "hobbies" && (
                <CozyHomeHouseArt highlighted={isHighlighted} />
              )}
              {house.id === "contact" && (
                <StarterLabHouseArt highlighted={isHighlighted} />
              )}

              {/* GBA Prompt Arrow when standing at door */}
              {isHighlighted && (
                <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 z-30 whitespace-nowrap gba-window rounded-sm px-2 py-0.5 font-pixel text-[8px] text-[#303030] animate-bounce">
                  ▶ ENTER
                </div>
              )}

              {/* 8-Bit Overworld Icon Mascot Pokémon outside each house */}
              <div
                className="absolute pointer-events-none animate-gba-bob flex items-end justify-center"
                style={{
                  left: `${(house.mascotOffsetX / house.w) * 100}%`,
                  top: `${(house.mascotOffsetY / house.h) * 100}%`,
                  width: "40px",
                  height: "32px",
                }}
                title={house.mascotName}
              >
                <div className="absolute bottom-0.5 w-6 h-1.5 rounded-full bg-black/30" />
                <img
                  src={getOverworldPokemonIcon(house.mascotId)}
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src =
                      getPokemonStaticSprite(house.mascotId);
                  }}
                  alt={house.mascotName}
                  className="w-full h-full object-contain pixelated"
                />
              </div>
            </div>
          );
        })}

        {/* 8-Bit Overworld Partner Pokémon following Trainer */}
        <div
          className="absolute pointer-events-none flex items-end justify-center animate-gba-bob"
          style={{
            left: `${(followerPos.x / MAP_W) * 100}%`,
            top: `${(followerPos.y / MAP_H) * 100}%`,
            width: `${(40 / MAP_W) * 100}%`,
            height: `${(32 / MAP_H) * 100}%`,
            zIndex: 18,
          }}
        >
          <div className="absolute bottom-0.5 w-6 h-1.5 rounded-full bg-black/30" />
          <img
            src={getOverworldPokemonIcon(companion.id)}
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src = getPokemonStaticSprite(
                companion.id
              );
            }}
            alt={companion.name}
            className="w-full h-full object-contain pixelated"
          />
        </div>

        {/* Authentic Pokémon Emerald GBA Overworld Trainer */}
        <div
          className="absolute pointer-events-none flex items-end justify-center"
          style={{
            left: `${(playerPos.x / MAP_W) * 100}%`,
            top: `${(playerPos.y / MAP_H) * 100}%`,
            width: `${(PLAYER_W / MAP_W) * 100}%`,
            height: `${(PLAYER_H / MAP_H) * 100}%`,
            zIndex: 20,
          }}
        >
          <PixelTrainer direction={direction} step={step} size={44} />
        </div>

        {/* Day / Night Pokémon Overworld Atmosphere Overlay */}
        {isNight ? (
          <>
            {/* Deep Hoenn twilight tint */}
            <div className="absolute inset-0 z-30 pointer-events-none bg-[#0a143c]/45 mix-blend-multiply transition-opacity duration-500" />
            <div
              className="absolute inset-0 z-30 pointer-events-none transition-opacity duration-500"
              style={{
                background:
                  "radial-gradient(circle at 50% 45%, rgba(15, 23, 66, 0.08) 35%, rgba(6, 10, 30, 0.52) 100%)",
              }}
            />
            {/* Warm lantern glow outside each house doorway */}
            {HOUSES.map((h) => (
              <div
                key={`glow-${h.id}`}
                className="absolute z-30 pointer-events-none rounded-full"
                style={{
                  left: `${((h.doorX - 58) / MAP_W) * 100}%`,
                  top: `${((h.doorY - 56) / MAP_H) * 100}%`,
                  width: `${(116 / MAP_W) * 100}%`,
                  height: `${(110 / MAP_H) * 100}%`,
                  background:
                    "radial-gradient(circle, rgba(254, 215, 102, 0.42) 0%, rgba(251, 191, 36, 0.14) 50%, transparent 72%)",
                }}
              />
            ))}
            {/* Twinkling fireflies */}
            {[
              { x: 12, y: 22, delay: "0s" },
              { x: 34, y: 74, delay: "0.6s" },
              { x: 52, y: 18, delay: "1.1s" },
              { x: 66, y: 78, delay: "0.3s" },
              { x: 86, y: 26, delay: "0.9s" },
              { x: 24, y: 84, delay: "1.4s" },
              { x: 78, y: 66, delay: "0.4s" },
            ].map((ff, idx) => (
              <span
                key={`ff-${idx}`}
                className="absolute z-30 pointer-events-none h-1.5 w-1.5 rounded-full bg-amber-300 shadow-[0_0_8px_2px_rgba(253,224,71,0.85)] animate-pulse"
                style={{
                  left: `${ff.x}%`,
                  top: `${ff.y}%`,
                  animationDelay: ff.delay,
                }}
              />
            ))}
          </>
        ) : (
          <div
            className="absolute inset-0 z-30 pointer-events-none transition-opacity duration-500"
            style={{
              background:
                "radial-gradient(circle at 88% 8%, rgba(255, 248, 200, 0.28) 0%, transparent 45%)",
            }}
          />
        )}

        {/* Classic GBA Black Door Transition */}
        {enteringHouse && (
          <div className="absolute inset-0 z-50 bg-[#101820]/95 flex flex-col items-center justify-center gap-3 animate-in fade-in duration-150">
            <img
              src={getItemSprite("poke-ball")}
              alt="Loading"
              className="h-9 w-9 pixelated animate-spin"
            />
            <p className="font-pixel text-[10px] sm:text-xs text-[#f8f8f0]">
              ENTERING {enteringHouse.label}...
            </p>
          </div>
        )}
      </div>

      {/* Authentic GBA Pokémon Emerald Bottom Dialogue Box + GBA D-Pad */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* GBA Emerald White Dialogue Box */}
        <div className="lg:col-span-8 gba-dialogue-box rounded-xl p-4 sm:p-5 flex flex-col justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="h-11 w-11 rounded-md border-2 border-[#60a890] bg-[#e8f4ee] flex items-center justify-center shrink-0">
              <img
                src={getOverworldPokemonIcon(companion.id)}
                alt={companion.name}
                className="h-8 w-10 pixelated object-contain"
              />
            </div>
            <div className="space-y-1.5 flex-1">
              <div className="flex items-center justify-between">
                <span className="font-pixel text-[9px] text-[#286850]">
                  {activeHouse ? activeHouse.subtitle : "LITTLEROOT SIGN"}
                </span>
                <span className="font-mono text-[10px] text-[#687880]">
                  GBA EMERALD EDITION
                </span>
              </div>
              <p className="font-pixel text-[10px] sm:text-[11px] leading-6 text-[#303030]">
                {dialogueText}
                <span className="inline-block ml-1.5 text-[#e04038] animate-bounce">
                  ▼
                </span>
              </p>
            </div>
          </div>

          {/* GBA Quick-Jump Menu Strip */}
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t-2 border-[#d8e0d8]">
            <span className="font-pixel text-[8px] text-[#586870] mr-1">
              WARP TO:
            </span>
            {HOUSES.map((h) => (
              <button
                key={h.id}
                onClick={() => enterHouse(h)}
                className="rounded border-2 border-[#485868] bg-white hover:bg-[#d0f0e0] px-2.5 py-1 font-pixel text-[8px] text-[#303030] transition-colors"
              >
                ▶ {h.label}
              </button>
            ))}
          </div>
        </div>

        {/* Game Boy Advance Styled D-Pad + A Button */}
        <div className="lg:col-span-4 gba-window rounded-xl p-3.5 flex items-center justify-between gap-4">
          <div className="grid grid-cols-3 gap-1 w-28">
            <div />
            <button
              onMouseDown={holdKey("arrowup")}
              onMouseUp={releaseKey("arrowup")}
              onMouseLeave={releaseKey("arrowup")}
              onTouchStart={holdKey("arrowup")}
              onTouchEnd={releaseKey("arrowup")}
              className="h-9 rounded bg-[#384048] hover:bg-[#48525c] active:bg-[#308060] text-white border-2 border-[#202428] flex items-center justify-center"
              aria-label="Move Up"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
            <div />
            <button
              onMouseDown={holdKey("arrowleft")}
              onMouseUp={releaseKey("arrowleft")}
              onMouseLeave={releaseKey("arrowleft")}
              onTouchStart={holdKey("arrowleft")}
              onTouchEnd={releaseKey("arrowleft")}
              className="h-9 rounded bg-[#384048] hover:bg-[#48525c] active:bg-[#308060] text-white border-2 border-[#202428] flex items-center justify-center"
              aria-label="Move Left"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <div className="h-9 rounded bg-[#282e34] border-2 border-[#202428] flex items-center justify-center">
              <div className="h-2.5 w-2.5 rounded-full bg-[#48525c]" />
            </div>
            <button
              onMouseDown={holdKey("arrowright")}
              onMouseUp={releaseKey("arrowright")}
              onMouseLeave={releaseKey("arrowright")}
              onTouchStart={holdKey("arrowright")}
              onTouchEnd={releaseKey("arrowright")}
              className="h-9 rounded bg-[#384048] hover:bg-[#48525c] active:bg-[#308060] text-white border-2 border-[#202428] flex items-center justify-center"
              aria-label="Move Right"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
            <div />
            <button
              onMouseDown={holdKey("arrowdown")}
              onMouseUp={releaseKey("arrowdown")}
              onMouseLeave={releaseKey("arrowdown")}
              onTouchStart={holdKey("arrowdown")}
              onTouchEnd={releaseKey("arrowdown")}
              className="h-9 rounded bg-[#384048] hover:bg-[#48525c] active:bg-[#308060] text-white border-2 border-[#202428] flex items-center justify-center"
              aria-label="Move Down"
            >
              <ArrowDown className="h-4 w-4" />
            </button>
            <div />
          </div>

          <div className="flex-1 flex flex-col items-end justify-between gap-2">
            <div className="text-right font-mono text-[11px] text-[#485868] space-y-0.5">
              <p className="font-bold text-[#303030]">ARROW KEYS / WASD</p>
              <p>Walk or click house</p>
            </div>
            <button
              onClick={() => nearHouse && enterHouse(nearHouse)}
              disabled={!nearHouse}
              className={`rounded-full px-4 py-2 font-pixel text-[9px] border-2 transition-all ${
                nearHouse
                  ? "bg-[#308860] border-[#184830] text-white shadow-md hover:bg-[#38a070] cursor-pointer"
                  : "bg-[#d0d8d8] border-[#98a8b0] text-[#708088] cursor-not-allowed"
              }`}
            >
              A: ENTER
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
