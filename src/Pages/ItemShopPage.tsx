import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ExternalLink,
  Github,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Play,
} from "lucide-react";
import { getContentByCategory } from "@/lib/content";
import {
  assetUrl,
  getItemSprite,
  getTrainerSprite,
  getPokemonStaticSprite,
} from "@/lib/pokeapi";
import type { ContentItem } from "@/types/content";

const ITEM_SPRITE_BY_SLUG: Record<string, { item: string; price: string; kind: string }> = {
  duedilly: { item: "master-ball", price: "HACK", kind: "GOOGLE CLOUD • TOP 50" },
  "star-ai": { item: "star-piece", price: "HACK", kind: "HACX! • 2ND PRIZE" },
  buddybeasts: { item: "friend-ball", price: "HACK", kind: "WIT NTU • 1ST RUNNER UP" },
  lecompliancer: { item: "scope-lens", price: "HACK", kind: "TIKTOK TECHJAM" },
  officedrama: { item: "tm-psychic", price: "HACK", kind: "GEMINI BUILDATHON" },
  "bac-datathon": { item: "wise-glasses", price: "DATA", kind: "BAC DATATHON • TOP 5" },
  codedance: { item: "exp-share", price: "BUILD", kind: "PYDUOLEARN • LEETCODE" },
  makankakis: { item: "leftovers", price: "SCHOOL", kind: "NTU ASE SC3040" },
  "mdp-robot-car": { item: "magnet", price: "SCHOOL", kind: "NTU MDP • ROBOTICS" },
  shopblock: { item: "amulet-coin", price: "SCHOOL", kind: "SCHOOL PROJECT" },
  "titanic-kaggle": { item: "quick-claw", price: "DATA", kind: "KAGGLE DATA SCIENCE" },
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

interface PrimaryDestination {
  href: string;
  label: string;
  kind: "live" | "video" | "repo";
}

function getPrimaryDestination(item: ContentItem): PrimaryDestination | null {
  if (item.primaryUrl) {
    const isVideo =
      item.primaryUrl === item.videoUrl ||
      item.primaryUrl.includes("youtu.be") ||
      item.primaryUrl.includes("youtube.com");
    return {
      href: item.primaryUrl,
      label: isVideo ? "WATCH VIDEO" : "OPEN LIVE APP",
      kind: isVideo ? "video" : "live",
    };
  }
  if (item.liveUrl) {
    return { href: item.liveUrl, label: "OPEN LIVE APP", kind: "live" };
  }
  if (item.videoUrl) {
    return { href: item.videoUrl, label: "WATCH VIDEO", kind: "video" };
  }
  if (item.githubUrl) {
    return { href: item.githubUrl, label: "VIEW REPO", kind: "repo" };
  }
  return null;
}

export const ItemShopPage: React.FC = () => {
  const projects = getContentByCategory("ai-projects");
  const allItems = projects;

  const [filter, setFilter] = useState<"all" | "hackathon" | "school">("all");
  const visibleItems =
    filter === "all"
      ? allItems
      : filter === "hackathon"
      ? projects.filter((p) => p.tags.includes("Hackathon") || p.tags.includes("Datathon"))
      : projects.filter((p) => p.tags.includes("School") || p.tags.includes("Personal"));

  const [selectedId, setSelectedId] = useState<string>(allItems[0]?.id || "");
  const [imgFailed, setImgFailed] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const rawIndex = visibleItems.findIndex((i) => i.id === selectedId);
  const selectedIndex = rawIndex >= 0 ? rawIndex : 0;
  const selectedItem = visibleItems[selectedIndex];

  const selectedMeta = selectedItem
    ? getShopMeta(selectedItem, allItems.indexOf(selectedItem))
    : null;

  const primaryDest = selectedItem ? getPrimaryDestination(selectedItem) : null;

  useEffect(() => {
    setImgFailed(false);
  }, [selectedItem?.id]);

  const handlePrev = () => {
    if (visibleItems.length <= 1) return;
    const prevIdx = (selectedIndex - 1 + visibleItems.length) % visibleItems.length;
    setSelectedId(visibleItems[prevIdx].id);
  };

  const handleNext = () => {
    if (visibleItems.length <= 1) return;
    const nextIdx = (selectedIndex + 1) % visibleItems.length;
    setSelectedId(visibleItems[nextIdx].id);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        handlePrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 45) {
      if (delta < 0) handleNext();
      else handlePrev();
    }
  };

  const renderPrimaryBadgeIcon = (kind: PrimaryDestination["kind"]) => {
    switch (kind) {
      case "video":
        return <Play className="h-3.5 w-3.5 fill-current" />;
      case "repo":
        return <Github className="h-3.5 w-3.5" />;
      default:
        return <ExternalLink className="h-3.5 w-3.5" />;
    }
  };

  const renderClickablePreview = () => {
    if (!selectedItem || !selectedMeta) return null;

    const showImage = Boolean(selectedItem.coverImage) && !imgFailed;
    const isClickable = Boolean(primaryDest);

    const previewInner = (
      <div
        className={`relative aspect-[16/10] sm:aspect-[16/8] w-full overflow-hidden rounded-xl border-2 border-zinc-700 bg-zinc-950 transition-all ${
          isClickable ? "group-hover:border-sky-400" : ""
        }`}
      >
        {showImage ? (
          <>
            <img
              src={assetUrl(selectedItem.coverImage)}
              alt={selectedItem.title}
              className={`h-full w-full object-cover transition-transform duration-300 ${
                isClickable ? "group-hover:scale-[1.02]" : ""
              }`}
              onError={() => setImgFailed(true)}
            />
            {isClickable && (
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
            )}
          </>
        ) : (
          <div className="relative h-full w-full flex flex-col items-center justify-center gap-3 p-5 text-center bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18),_rgba(9,9,11,0.96)_70%)]">
            <div
              className={`h-16 w-16 sm:h-20 sm:w-20 rounded-2xl border-2 border-sky-400/50 bg-zinc-900/90 flex items-center justify-center shadow-lg shadow-sky-500/15 transition-transform ${
                isClickable ? "group-hover:scale-105" : ""
              }`}
            >
              <img
                src={getItemSprite(selectedMeta.item)}
                alt={selectedItem.title}
                className="h-12 w-12 sm:h-14 sm:w-14 pixelated"
              />
            </div>
            <div className="space-y-1 max-w-md">
              <p className="font-pixel text-[8px] sm:text-[9px] text-sky-400">
                {selectedMeta.kind}
              </p>
              <p className="font-mono text-base sm:text-lg font-bold text-white line-clamp-1">
                {selectedItem.title}
              </p>
            </div>
          </div>
        )}

        {/* Tap/Click CTA Pill Overlay — only shown when a link exists */}
        {primaryDest && (
          <div className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg border border-sky-300/60 bg-sky-500/90 group-hover:bg-sky-400 px-3 py-1.5 font-pixel text-[8px] sm:text-[9px] text-slate-950 shadow-lg transition-colors">
            {renderPrimaryBadgeIcon(primaryDest.kind)}
            <span>{primaryDest.label}</span>
          </div>
        )}

        {/* Counter badge top-left on mobile */}
        <div className="lg:hidden absolute top-3 left-3 rounded-md border border-zinc-700/80 bg-zinc-950/85 px-2.5 py-1 font-pixel text-[8px] text-sky-300 backdrop-blur-sm">
          {selectedIndex + 1} / {visibleItems.length}
        </div>
      </div>
    );

    if (primaryDest) {
      return (
        <a
          href={primaryDest.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${primaryDest.label}: ${selectedItem.title}`}
          className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-xl"
        >
          {previewInner}
        </a>
      );
    }

    return <div className="block rounded-xl">{previewInner}</div>;
  };

  return (
    <div className="container mx-auto max-w-6xl px-3.5 sm:px-6 pt-4 sm:pt-10 pb-28 lg:pb-10 space-y-4 sm:space-y-6">
      {/* GBA Poké Mart Shopkeeper Dialogue Header */}
      <div className="gba-dialogue-box rounded-xl p-3.5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="h-12 w-12 sm:h-16 sm:w-16 rounded-lg border-2 border-[#3878a8] bg-[#d8f0ff] flex items-center justify-center shrink-0 overflow-hidden">
              <img
                src={getTrainerSprite("clerk")}
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src =
                    getPokemonStaticSprite(479);
                }}
                alt="Poké Mart Clerk"
                className="h-12 w-12 sm:h-16 sm:w-16 pixelated object-contain"
              />
            </div>
            <div className="min-w-0">
              <div
                className="inline-flex items-center gap-2 rounded bg-[#2878b8] px-2 py-0.5 font-pixel text-[7px] sm:text-[8px] text-white mb-1"
                style={{ textShadow: "none" }}
              >
                POKé MART • HOUSE 01
              </div>
              <h1 className="font-pixel text-xs sm:text-base text-[#203040] leading-snug">
                HACKATHON & PROJECTS
              </h1>
              <p className="hidden sm:block font-pixel text-[9px] sm:text-[10px] leading-5 text-[#404850] mt-1.5">
                "Welcome! Tap any project preview to open its live app, video, or repo!"
                <span className="inline-block ml-1.5 text-[#e04038] animate-bounce">▼</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-center">
            <div className="rounded-lg border-2 border-[#485868] bg-white px-2.5 sm:px-3 py-1 sm:py-1.5 font-pixel text-[8px] sm:text-[9px] text-[#303030]">
              STOCK: {visibleItems.length}
            </div>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-lg border-2 border-[#304858] bg-[#308860] hover:bg-[#38a070] px-3 sm:px-3.5 py-1.5 sm:py-2 font-pixel text-[8px] sm:text-[9px] text-white transition-colors"
              style={{ textShadow: "none" }}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>TOWN</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Category Filter Tabs (horizontally scrollable on mobile for compact height) */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible">
        {[
          { key: "all", label: "ALL", fullLabel: "ALL ITEMS", count: allItems.length },
          {
            key: "hackathon",
            label: "HACKATHONS",
            fullLabel: "HACKATHONS",
            count: projects.filter(
              (p) => p.tags.includes("Hackathon") || p.tags.includes("Datathon")
            ).length,
          },
          {
            key: "school",
            label: "SCHOOL",
            fullLabel: "SCHOOL & PERSONAL",
            count: projects.filter(
              (p) => p.tags.includes("School") || p.tags.includes("Personal")
            ).length,
          },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => {
              const nextFilter = tab.key as "all" | "hackathon" | "school";
              setFilter(nextFilter);
              const nextList =
                nextFilter === "all"
                  ? allItems
                  : nextFilter === "hackathon"
                  ? projects.filter(
                      (p) => p.tags.includes("Hackathon") || p.tags.includes("Datathon")
                    )
                  : projects.filter(
                      (p) => p.tags.includes("School") || p.tags.includes("Personal")
                    );
              if (nextList[0]) setSelectedId(nextList[0].id);
            }}
            className={`shrink-0 rounded-xl border-2 px-3 sm:px-3.5 py-2 font-pixel text-[8px] sm:text-[10px] transition-all ${
              filter === tab.key
                ? "border-sky-600 bg-sky-600 text-white shadow-md dark:border-sky-400 dark:bg-sky-500/20 dark:text-sky-300 dark:shadow-sky-500/10"
                : "border-emerald-300 bg-white/95 text-slate-700 hover:border-sky-500 hover:text-slate-950 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-200"
            }`}
          >
            <span className="sm:hidden">
              {tab.label} ({tab.count})
            </span>
            <span className="hidden sm:inline">
              {tab.fullLabel} ({tab.count})
            </span>
          </button>
        ))}
      </div>

      {/* Main Content: Desktop Split Shop / Mobile Instant Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Desktop Left: Item Shelf List (hidden on mobile where the bottom slider takes over) */}
        <div className="hidden lg:block lg:col-span-5 rpg-box rounded-2xl p-4 space-y-2">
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

        {/* Project Inspector / Active Showcase Card */}
        {selectedItem && selectedMeta && (
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="lg:col-span-7 rpg-box rounded-2xl p-4 sm:p-6 space-y-4 sm:space-y-5"
          >
            {/* Header Row */}
            <div className="flex items-start justify-between gap-3 border-b border-zinc-800 pb-3.5 sm:pb-4">
              <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                <div className="h-12 w-12 sm:h-16 sm:w-16 rounded-xl sm:rounded-2xl border-2 border-sky-500/40 bg-zinc-900 flex items-center justify-center shrink-0">
                  <img
                    src={getItemSprite(selectedMeta.item)}
                    alt={selectedItem.title}
                    className="h-9 w-9 sm:h-12 sm:w-12 pixelated"
                  />
                </div>
                <div className="min-w-0">
                  <span className="font-pixel text-[8px] sm:text-[9px] text-sky-400 block truncate">
                    {selectedMeta.kind} • {selectedItem.date}
                  </span>
                  <h2 className="font-mono text-lg sm:text-2xl font-bold text-white mt-0.5 leading-tight">
                    {selectedItem.title}
                  </h2>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {selectedItem.featured && (
                  <span className="hidden sm:inline-flex items-center gap-1 rounded-full border border-amber-400/40 bg-amber-500/10 px-2.5 py-1 font-mono text-[11px] text-amber-300">
                    <Sparkles className="h-3 w-3" />
                    Featured
                  </span>
                )}
                {/* Desktop quick prev/next buttons */}
                {visibleItems.length > 1 && (
                  <div className="hidden lg:flex items-center gap-1">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous project"
                      className="h-9 w-9 rounded-lg border border-zinc-700 bg-zinc-900 hover:border-sky-400 hover:text-sky-300 text-zinc-300 flex items-center justify-center transition-colors"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next project"
                      className="h-9 w-9 rounded-lg border border-zinc-700 bg-zinc-900 hover:border-sky-400 hover:text-sky-300 text-zinc-300 flex items-center justify-center transition-colors"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Clickable App / Project Visual Preview */}
            {renderClickablePreview()}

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
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {selectedItem.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-zinc-700 bg-zinc-900 px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                >
                  #{tag}
                </span>
              ))}
            </div>

            {/* Shop Action Buttons — only rendered when the project has at least one link */}
            {(selectedItem.liveUrl || selectedItem.videoUrl || selectedItem.githubUrl) && (
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-2 border-t border-zinc-800">
                {selectedItem.liveUrl && (
                  <a
                    href={selectedItem.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-pixel text-[9px] sm:text-[10px] px-3.5 sm:px-4 py-2.5 sm:py-3 shadow-lg shadow-sky-500/20 transition-colors"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>USE / LAUNCH LIVE</span>
                  </a>
                )}

                {selectedItem.videoUrl && (
                  <a
                    href={selectedItem.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border-2 border-emerald-500/50 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 font-mono text-xs px-3.5 sm:px-4 py-2.5 transition-colors"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    <span>Watch Video</span>
                  </a>
                )}

                {selectedItem.githubUrl && (
                  <a
                    href={selectedItem.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border-2 border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-zinc-100 font-mono text-xs px-3.5 sm:px-4 py-2.5 transition-colors"
                  >
                    <Github className="h-4 w-4" />
                    <span>Source Code</span>
                  </a>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Mobile Bottom Project Slider Bar */}
      {selectedItem && selectedMeta && visibleItems.length > 0 && (
        <div
          className="fixed bottom-3 inset-x-3 z-40 lg:hidden"
          role="region"
          aria-label="Project slider"
        >
          <div className="rpg-box rounded-2xl p-2 flex items-center justify-between gap-2 border-sky-400/80 shadow-[0_12px_36px_rgba(0,0,0,0.85)]">
            <button
              type="button"
              onClick={handlePrev}
              disabled={visibleItems.length <= 1}
              aria-label="Previous project"
              className="h-12 w-12 shrink-0 rounded-xl border-2 border-sky-400/60 bg-sky-500/15 active:bg-sky-500/35 text-sky-300 flex items-center justify-center transition-colors disabled:opacity-40"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <div className="min-w-0 flex-1 flex flex-col items-center justify-center text-center px-1">
              <div className="flex items-center justify-center gap-1.5 max-w-full">
                <img
                  src={getItemSprite(selectedMeta.item)}
                  alt=""
                  className="h-5 w-5 pixelated shrink-0"
                />
                <span className="font-mono text-sm font-bold text-white truncate">
                  {selectedItem.title}
                </span>
              </div>
              <div className="mt-1 flex items-center justify-center gap-1.5">
                <span className="font-pixel text-[7px] text-sky-400">
                  {selectedIndex + 1}/{visibleItems.length}
                </span>
                <div className="flex items-center gap-1">
                  {visibleItems.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedId(item.id)}
                      aria-label={`Jump to ${item.title}`}
                      className={`h-1.5 rounded-full transition-all ${
                        idx === selectedIndex
                          ? "w-4 bg-sky-400"
                          : "w-1.5 bg-zinc-600"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleNext}
              disabled={visibleItems.length <= 1}
              aria-label="Next project"
              className="h-12 w-12 shrink-0 rounded-xl border-2 border-sky-400/60 bg-sky-500/15 active:bg-sky-500/35 text-sky-300 flex items-center justify-center transition-colors disabled:opacity-40"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
