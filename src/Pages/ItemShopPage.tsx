import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ExternalLink, Github, BookOpen, Sparkles } from "lucide-react";
import { getContentByCategory } from "@/lib/content";
import {
  assetUrl,
  getItemSprite,
  getTrainerSprite,
  getPokemonStaticSprite,
} from "@/lib/pokeapi";
import type { ContentItem } from "@/types/content";

const ITEM_SPRITE_BY_SLUG: Record<string, { item: string; price: string; kind: string }> = {
  duedilly: { item: "master-ball", price: "HACK", kind: "GOOGLE CLOUD • HACK2SKILL" },
  "star-ai": { item: "star-piece", price: "HACK", kind: "HACX! MS • HTX • SUTD" },
  buddybeasts: { item: "friend-ball", price: "HACK", kind: "WIT HACKATHON NTU" },
  lecompliancer: { item: "scope-lens", price: "HACK", kind: "TIKTOK JAM 2025" },
  officedrama: { item: "tm-psychic", price: "HACK", kind: "GEMINI BUILDATHON" },
  shopblock: { item: "amulet-coin", price: "SCHOOL", kind: "SCHOOL PROJECT" },
  "sc2207-database": { item: "tm-normal", price: "SCHOOL", kind: "SC2207 DATABASE" },
  codedance: { item: "exp-share", price: "SCHOOL", kind: "PYDUOLEARN • LEETCODE" },
  "codebase-refactor-bot": { item: "up-grade", price: "AGENT", kind: "AI AGENT" },
  "content-sync-daemon": { item: "dubious-disc", price: "AGENT", kind: "AI AGENT" },
};

function getShopMeta(item: ContentItem, idx: number) {
  const mapped = ITEM_SPRITE_BY_SLUG[item.slug];
  if (mapped) return mapped;
  const fallbackItems = ["rare-candy", "tm-electric", "lucky-egg", "ultra-ball"];
  return {
    item: fallbackItems[idx % fallbackItems.length],
    price: item.category === "ai-agents" ? "AGENT" : "BUILD",
    kind: item.category === "ai-agents" ? "AI AGENT" : "PROJECT",
  };
}

export const ItemShopPage: React.FC = () => {
  const projects = getContentByCategory("ai-projects");
  const agents = getContentByCategory("ai-agents");
  const allItems = [...projects, ...agents];

  const [filter, setFilter] = useState<"all" | "hackathon" | "school" | "ai-agents">("all");
  const visibleItems =
    filter === "all"
      ? allItems
      : filter === "hackathon"
      ? projects.filter((p) => p.tags.includes("Hackathon"))
      : filter === "school"
      ? projects.filter((p) => p.tags.includes("School"))
      : agents;

  const [selectedId, setSelectedId] = useState<string>(allItems[0]?.id || "");
  const selectedItem =
    visibleItems.find((i) => i.id === selectedId) || visibleItems[0];

  const selectedMeta = selectedItem
    ? getShopMeta(selectedItem, allItems.indexOf(selectedItem))
    : null;

  return (
    <div className="container mx-auto max-w-6xl px-4 sm:px-6 py-6 sm:py-10 space-y-6">
      {/* GBA Poké Mart Shopkeeper Dialogue Header */}
      <div className="gba-dialogue-box rounded-xl p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-lg border-2 border-[#3878a8] bg-[#d8f0ff] flex items-center justify-center shrink-0 overflow-hidden">
              <img
                src={getTrainerSprite("clerk")}
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src =
                    getPokemonStaticSprite(479);
                }}
                alt="Poké Mart Clerk"
                className="h-16 w-16 pixelated object-contain"
              />
            </div>
            <div>
              <div className="inline-flex items-center gap-2 rounded bg-[#2878b8] px-2 py-0.5 font-pixel text-[8px] text-white mb-1.5" style={{ textShadow: "none" }}>
                POKé MART • HOUSE 01
              </div>
              <h1 className="font-pixel text-sm sm:text-base text-[#203040]">
                HACKATHON & PROJECTS SHOP
              </h1>
              <p className="font-pixel text-[9px] sm:text-[10px] leading-5 text-[#404850] mt-1.5">
                "Welcome! How may I serve you? Browse HUD's Hackathon & School builds!"
                <span className="inline-block ml-1.5 text-[#e04038] animate-bounce">▼</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 self-start sm:self-center">
            <div className="rounded-lg border-2 border-[#485868] bg-white px-3 py-1.5 font-pixel text-[9px] text-[#303030]">
              STOCK: {allItems.length}
            </div>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-lg border-2 border-[#304858] bg-[#308860] hover:bg-[#38a070] px-3.5 py-2 font-pixel text-[9px] text-white transition-colors"
              style={{ textShadow: "none" }}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>TOWN</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {[
          { key: "all", label: "ALL ITEMS", count: allItems.length },
          {
            key: "hackathon",
            label: "HACKATHONS",
            count: projects.filter((p) => p.tags.includes("Hackathon")).length,
          },
          {
            key: "school",
            label: "SCHOOL PROJECTS",
            count: projects.filter((p) => p.tags.includes("School")).length,
          },
          { key: "ai-agents", label: "AI AGENTS", count: agents.length },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => {
              const nextFilter = tab.key as "all" | "hackathon" | "school" | "ai-agents";
              setFilter(nextFilter);
              const nextList =
                nextFilter === "all"
                  ? allItems
                  : nextFilter === "hackathon"
                  ? projects.filter((p) => p.tags.includes("Hackathon"))
                  : nextFilter === "school"
                  ? projects.filter((p) => p.tags.includes("School"))
                  : agents;
              if (nextList[0]) setSelectedId(nextList[0].id);
            }}
            className={`rounded-xl border-2 px-3.5 py-2 font-pixel text-[9px] sm:text-[10px] transition-all ${
              filter === tab.key
                ? "border-sky-400 bg-sky-500/20 text-sky-300 shadow-lg shadow-sky-500/10"
                : "border-zinc-800 bg-zinc-900/70 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200"
            }`}
          >
            {tab.label} ({tab.count})
          </button>
        ))}
      </div>

      {/* Split RPG Shop Menu */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Item Shelf List */}
        <div className="lg:col-span-5 rpg-box rounded-2xl p-3 sm:p-4 space-y-2">
          <div className="flex items-center justify-between px-2 pb-2 border-b border-zinc-800 font-pixel text-[9px] text-sky-400">
            <span>SELECT AN ITEM</span>
            <span>TYPE</span>
          </div>

          <div className="space-y-1.5">
            {visibleItems.map((item, idx) => {
              const meta = getShopMeta(item, idx);
              const isSelected = selectedItem?.id === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setSelectedId(item.id)}
                  className={`w-full flex items-center justify-between gap-3 rounded-xl px-3 py-3 text-left transition-all border-2 ${
                    isSelected
                      ? "border-sky-400 bg-sky-500/15 text-white shadow-md"
                      : "border-transparent bg-zinc-900/60 hover:bg-zinc-800/80 text-zinc-300"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`font-pixel text-[10px] w-3 shrink-0 ${
                        isSelected ? "text-sky-400" : "opacity-0"
                      }`}
                    >
                      ▶
                    </span>
                    <img
                      src={getItemSprite(meta.item)}
                      alt={meta.item}
                      className="h-8 w-8 pixelated shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-mono text-sm font-bold truncate">
                        {item.title}
                      </p>
                      <p className="font-mono text-[11px] text-zinc-400 truncate">
                        {item.tags.slice(0, 3).join(" • ")}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-md border border-sky-500/30 bg-sky-950/70 px-2 py-0.5 font-mono text-[10px] text-sky-300">
                    {meta.price}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Item Inspector Box */}
        {selectedItem && selectedMeta && (
          <div className="lg:col-span-7 rpg-box rounded-2xl p-5 sm:p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-zinc-800 pb-4">
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 rounded-2xl border-2 border-sky-500/40 bg-zinc-900 flex items-center justify-center shrink-0">
                  <img
                    src={getItemSprite(selectedMeta.item)}
                    alt={selectedItem.title}
                    className="h-12 w-12 pixelated"
                  />
                </div>
                <div>
                  <span className="font-pixel text-[9px] text-sky-400">
                    {selectedMeta.kind} • {selectedItem.date}
                  </span>
                  <h2 className="font-mono text-2xl font-bold text-white mt-0.5">
                    {selectedItem.title}
                  </h2>
                </div>
              </div>
              {selectedItem.featured && (
                <span className="inline-flex items-center gap-1 self-start rounded-full border border-amber-400/40 bg-amber-500/10 px-2.5 py-1 font-mono text-[11px] text-amber-300">
                  <Sparkles className="h-3 w-3" />
                  Featured
                </span>
              )}
            </div>

            {selectedItem.coverImage && (
              <div className="aspect-[16/8] w-full overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950">
                <img
                  src={assetUrl(selectedItem.coverImage)}
                  alt={selectedItem.title}
                  className="h-full w-full object-cover"
                  onError={(e) => {
                    (e.currentTarget as HTMLElement).style.display = "none";
                  }}
                />
              </div>
            )}

            <p className="text-sm sm:text-base text-zinc-200 leading-relaxed">
              {selectedItem.summary}
            </p>

            {selectedItem.architecture && (
              <div className="rounded-xl border border-zinc-800 bg-zinc-900/80 p-3.5 font-mono text-xs text-zinc-300">
                <span className="text-sky-400 font-bold">ARCHITECTURE: </span>
                {selectedItem.architecture}
              </div>
            )}

            {selectedItem.agentCapabilities && (
              <div className="space-y-2">
                <p className="font-pixel text-[9px] text-cyan-400">
                  SPECIAL ABILITIES
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedItem.agentCapabilities.map((cap, idx) => (
                    <li
                      key={idx}
                      className="rounded-lg border border-zinc-800 bg-zinc-900/60 px-3 py-2 font-mono text-xs text-zinc-300 flex items-start gap-2"
                    >
                      <span className="text-cyan-400">▸</span>
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Tech Tags */}
            <div className="flex flex-wrap gap-2">
              {selectedItem.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-zinc-700 bg-zinc-900 px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                >
                  #{tag}
                </span>
              ))}
            </div>

            {/* Shop Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-zinc-800">
              {selectedItem.liveUrl && (
                <a
                  href={selectedItem.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-pixel text-[10px] px-4 py-3 shadow-lg shadow-sky-500/20 transition-colors"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>USE / LAUNCH LIVE</span>
                </a>
              )}

              {selectedItem.githubUrl && (
                <a
                  href={selectedItem.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border-2 border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-zinc-100 font-mono text-xs px-4 py-2.5 transition-colors"
                >
                  <Github className="h-4 w-4" />
                  <span>Source Code</span>
                </a>
              )}

              <Link
                to={`/${selectedItem.category}/${selectedItem.slug}`}
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900/60 hover:border-sky-400/50 text-sky-300 font-mono text-xs px-4 py-2.5 transition-colors"
              >
                <BookOpen className="h-4 w-4" />
                <span>Full Spec</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
