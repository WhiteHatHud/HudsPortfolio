import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Utensils, Dumbbell, BookOpen, ArrowRight } from "lucide-react";
import { getContentByCategory } from "@/lib/content";
import {
  assetUrl,
  getItemSprite,
  getOverworldPokemonIcon,
  getPokemonStaticSprite,
} from "@/lib/pokeapi";

type RoomTab = "cooking" | "gymming" | "religious-education";

const ROOMS: {
  id: RoomTab;
  label: string;
  roomName: string;
  itemSprite: string;
  accent: string;
  icon: React.FC<{ className?: string }>;
  intro: string;
}[] = [
  {
    id: "cooking",
    label: "Kitchen • Food",
    roomName: "THE KITCHEN",
    itemSprite: "leftovers",
    accent: "amber",
    icon: Utensils,
    intro: "Hearty home-cooked comfort food and family recipes by @wfhubby.",
  },
  {
    id: "gymming",
    label: "Training Room • Gym",
    roomName: "TRAINING ROOM",
    itemSprite: "protein",
    accent: "rose",
    icon: Dumbbell,
    intro: "Consistency, hypertrophy splits, and physical longevity logs.",
  },
  {
    id: "religious-education",
    label: "Study • Education",
    roomName: "THE STUDY",
    itemSprite: "soothe-bell",
    accent: "indigo",
    icon: BookOpen,
    intro: "Notes, Tazkirah, and reflections as a part-time Asatizah.",
  },
];

export const HobbiesHousePage: React.FC = () => {
  const [activeRoom, setActiveRoom] = useState<RoomTab>("cooking");
  const items = getContentByCategory(activeRoom);
  const currentRoom = ROOMS.find((r) => r.id === activeRoom)!;

  return (
    <div className="container mx-auto max-w-6xl px-4 sm:px-6 py-6 sm:py-10 space-y-6">
      {/* GBA Cozy House Interior Dialogue Banner */}
      <div className="gba-dialogue-box rounded-xl p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-lg border-2 border-[#c88838] bg-[#fff4d8] flex items-center justify-center shrink-0">
              <img
                src={getOverworldPokemonIcon(143)}
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src =
                    getPokemonStaticSprite(143);
                }}
                alt="Snorlax at Home"
                className="h-12 w-14 pixelated object-contain animate-gba-bob"
              />
            </div>
            <div>
              <div className="inline-flex items-center gap-2 rounded bg-[#c87828] px-2 py-0.5 font-pixel text-[8px] text-white mb-1.5" style={{ textShadow: "none" }}>
                HUD'S HOUSE • HOUSE 02
              </div>
              <h1 className="font-pixel text-sm sm:text-base text-[#302010]">
                HOBBIES & FOOD
              </h1>
              <p className="font-pixel text-[9px] sm:text-[10px] leading-5 text-[#484038] mt-1.5">
                "Make yourself at home! Explore the Kitchen, Training Room & Study."
                <span className="inline-block ml-1.5 text-[#e04038] animate-bounce">▼</span>
              </p>
            </div>
          </div>

          <Link
            to="/"
            className="inline-flex items-center gap-1.5 self-start sm:self-center rounded-lg border-2 border-[#304858] bg-[#308860] hover:bg-[#38a070] px-3.5 py-2 font-pixel text-[9px] text-white transition-colors"
            style={{ textShadow: "none" }}
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>TOWN</span>
          </Link>
        </div>
      </div>

      {/* Room Switcher Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {ROOMS.map((room) => {
          const Icon = room.icon;
          const isActive = room.id === activeRoom;
          const count = getContentByCategory(room.id).length;
          return (
            <button
              key={room.id}
              onClick={() => setActiveRoom(room.id)}
              className={`flex items-center justify-between gap-3 rounded-2xl border-2 p-3.5 text-left transition-all ${
                isActive
                  ? "border-amber-600 bg-amber-100 text-amber-950 shadow-md dark:border-amber-400 dark:bg-amber-500/15 dark:text-white dark:shadow-lg"
                  : "border-emerald-300 bg-white/95 text-slate-700 hover:border-amber-500 hover:text-slate-950 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-200"
              }`}
            >
              <div className="flex items-center gap-3">
                <img
                  src={getItemSprite(room.itemSprite)}
                  alt={room.roomName}
                  className="h-8 w-8 pixelated shrink-0"
                />
                <div>
                  <p className="font-pixel text-[9px] text-amber-800 dark:text-amber-300">
                    {room.roomName}
                  </p>
                  <p className="font-mono text-xs font-semibold flex items-center gap-1.5 mt-0.5">
                    <Icon className="h-3.5 w-3.5" />
                    <span>{room.label}</span>
                  </p>
                </div>
              </div>
              <span className="rounded-lg bg-white border border-emerald-300 px-2 py-0.5 font-mono text-xs text-slate-800 dark:bg-zinc-950/80 dark:border-zinc-700 dark:text-zinc-300">
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Room Description Bar */}
      <div className="rpg-box rounded-2xl px-4 py-3 flex items-center justify-between gap-3">
        <p className="font-mono text-xs sm:text-sm text-zinc-200">
          <span className="text-amber-400 font-bold">
            [{currentRoom.roomName}]
          </span>{" "}
          {currentRoom.intro}
        </p>
        <Link
          to={`/${activeRoom}`}
          className="shrink-0 font-mono text-xs text-amber-400 hover:text-amber-300 flex items-center gap-1"
        >
          <span>Full Archive</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Content Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item) => (
          <Link
            key={item.id}
            to={`/${item.category}/${item.slug}`}
            className="group rounded-2xl border-2 border-zinc-800 bg-zinc-900/70 overflow-hidden hover:border-amber-400/70 transition-all flex flex-col shadow-lg"
          >
            {item.coverImage && (
              <div className="aspect-[4/3] w-full overflow-hidden bg-zinc-950">
                <img
                  src={assetUrl(item.coverImage)}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    (e.currentTarget as HTMLElement).style.display = "none";
                  }}
                />
              </div>
            )}

            <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
              <div>
                <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500 mb-1">
                  <span>{item.date}</span>
                  <span className="text-amber-400 group-hover:translate-x-0.5 transition-transform">
                    Read →
                  </span>
                </div>
                <h3 className="font-mono text-base font-bold text-white group-hover:text-amber-300 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-zinc-400 line-clamp-3 mt-1.5 leading-relaxed">
                  {item.summary}
                </p>
              </div>

              {item.meta && (item.meta.cookTime || item.meta.prepTime || item.meta.servings) && (
                <div className="flex items-center gap-3 text-[11px] font-mono text-zinc-400 border-t border-zinc-800 pt-2">
                  {(item.meta.cookTime || item.meta.prepTime) && (
                    <span>⏱ {item.meta.cookTime || item.meta.prepTime}</span>
                  )}
                  {item.meta.servings && <span>🍽 {item.meta.servings} Servings</span>}
                </div>
              )}

              {item.tags && item.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {item.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="rounded bg-zinc-950 border border-zinc-800 px-2 py-0.5 font-mono text-[10px] text-zinc-400"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};
