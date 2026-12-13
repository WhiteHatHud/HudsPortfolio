import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import {
  ArrowLeft,
  Calendar,
  ExternalLink,
  Github,
  Play,
  CheckCircle2,
  Tag,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { getContentBySlug } from "@/lib/content";
import { assetUrl } from "@/lib/pokeapi";
import type { ContentCategory } from "@/types/content";

export const ContentDetailPage: React.FC = () => {
  const { category, slug } = useParams<{
    category: ContentCategory;
    slug: string;
  }>();

  const item = category && slug ? getContentBySlug(category, slug) : undefined;
  const [checkedIngredients, setCheckedIngredients] = useState<Record<number, boolean>>({});

  const toggleIngredient = (idx: number) => {
    setCheckedIngredients((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
  };

  if (!item) {
    return (
      <div className="container mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-mono font-bold theme-heading">
          404 // Article Not Found
        </h2>
        <p className="theme-muted text-sm">
          The requested content could not be located in the static database.
        </p>
        <Button asChild variant="outline" className="font-mono text-xs">
          <Link to="/">← Return to Homepage</Link>
        </Button>
      </div>
    );
  }

  const getBackPath = () => {
    switch (item.category) {
      case "ai-projects":
        return "/projects";
      case "ai-agents":
        return "/projects";
      case "cooking":
        return "/cooking";
      case "gymming":
        return "/gymming";
      case "religious-education":
        return "/religious-education";
      default:
        return "/";
    }
  };

  return (
    <article className="container mx-auto max-w-4xl px-4 sm:px-8 py-6 sm:py-10 space-y-8 sm:space-y-10">
      {/* Navigation & Header */}
      <div className="space-y-4">
        <Link
          to={getBackPath()}
          className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-600 hover:text-emerald-700 dark:text-zinc-400 dark:hover:text-emerald-400 transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to {item.category.replace("-", " ")}</span>
        </Link>

        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 dark:bg-zinc-800 dark:text-emerald-400 dark:border-zinc-700 px-2.5 py-0.5 text-[10px] font-mono uppercase">
              {item.category}
            </span>
            <span className="flex items-center gap-1 text-xs font-mono theme-muted">
              <Calendar className="h-3.5 w-3.5" />
              {item.date}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-mono font-bold tracking-tight theme-heading">
            {item.title}
          </h1>

          <p className="text-base sm:text-lg theme-body font-sans leading-relaxed">
            {item.summary}
          </p>
        </div>

        {/* Action Buttons — only rendered when links exist */}
        {(item.liveUrl || item.videoUrl || item.githubUrl) && (
          <div className="flex flex-wrap items-center gap-3 pt-2">
            {item.liveUrl && (
              <Button
                asChild
                className="bg-emerald-600 text-white hover:bg-emerald-500 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400 font-mono text-xs font-semibold h-9 px-4 rounded-xl"
              >
                <a
                  href={item.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Launch Live App</span>
                </a>
              </Button>
            )}

            {item.videoUrl && (
              <Button
                asChild
                variant="outline"
                className="border-emerald-400 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-500/40 dark:bg-emerald-500/15 dark:text-emerald-300 dark:hover:bg-emerald-500/25 font-mono text-xs h-9 px-4 rounded-xl"
              >
                <a
                  href={item.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  <span>Watch Video</span>
                </a>
              </Button>
            )}

            {item.githubUrl && (
              <Button
                asChild
                variant="outline"
                className="border-slate-300 bg-white text-slate-800 hover:bg-slate-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800 font-mono text-xs h-9 px-4 rounded-xl"
              >
                <a
                  href={item.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>View Source Code</span>
                </a>
              </Button>
            )}
          </div>
        )}
      </div>

      {/* Hero Cover Image */}
      {item.coverImage && (
        <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-emerald-200 dark:border-zinc-800 bg-zinc-950 shadow-sm">
          <img
            src={assetUrl(item.coverImage)}
            alt={item.title}
            className="h-full w-full object-cover"
            onError={(e) => {
              (e.target as HTMLElement).style.display = "none";
            }}
          />
        </div>
      )}

      {/* Cooking Metadata / Interactive Ingredients Checklist */}
      {item.category === "cooking" && item.meta && (
        <div className="rounded-2xl border border-amber-300 bg-amber-50/95 dark:border-amber-500/30 dark:bg-amber-950/25 p-5 sm:p-6 space-y-6 shadow-sm">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 border-b border-amber-300/70 dark:border-amber-500/20 pb-4">
            {item.meta.prepTime && (
              <div>
                <span className="text-[10px] font-mono uppercase font-semibold text-amber-800 dark:text-amber-400">
                  Prep Time
                </span>
                <p className="font-mono text-base font-bold theme-heading">
                  {item.meta.prepTime}
                </p>
              </div>
            )}
            {item.meta.cookTime && (
              <div>
                <span className="text-[10px] font-mono uppercase font-semibold text-amber-800 dark:text-amber-400">
                  Cook Time
                </span>
                <p className="font-mono text-base font-bold theme-heading">
                  {item.meta.cookTime}
                </p>
              </div>
            )}
            {item.meta.servings && (
              <div>
                <span className="text-[10px] font-mono uppercase font-semibold text-amber-800 dark:text-amber-400">
                  Yield
                </span>
                <p className="font-mono text-base font-bold theme-heading">
                  {item.meta.servings} Servings
                </p>
              </div>
            )}
          </div>

          {item.meta.ingredients && item.meta.ingredients.length > 0 && (
            <div className="space-y-3">
              <h3 className="font-mono text-sm font-bold uppercase tracking-wider text-amber-900 dark:text-amber-300">
                Ingredients Checklist (Click to check off)
              </h3>
              <ul className="space-y-2.5">
                {item.meta.ingredients.map((ing, idx) => (
                  <li
                    key={idx}
                    onClick={() => toggleIngredient(idx)}
                    className="flex items-center gap-3 cursor-pointer text-sm font-sans select-none"
                  >
                    <CheckCircle2
                      className={`h-4 w-4 shrink-0 transition-colors ${
                        checkedIngredients[idx]
                          ? "text-emerald-600 dark:text-emerald-400"
                          : "text-amber-600/70 hover:text-amber-800 dark:text-zinc-500 dark:hover:text-zinc-300"
                      }`}
                    />
                    <span
                      className={
                        checkedIngredients[idx]
                          ? "line-through text-slate-400 dark:text-zinc-500"
                          : "text-slate-900 dark:text-zinc-200 font-medium"
                      }
                    >
                      {ing}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Markdown Content Body */}
      <div className="rounded-2xl border theme-card p-6 sm:p-8 shadow-sm">
        <div className="prose prose-slate dark:prose-invert max-w-none font-sans leading-relaxed prose-headings:font-mono prose-a:text-emerald-700 dark:prose-a:text-emerald-400 prose-code:text-emerald-800 dark:prose-code:text-emerald-300 prose-pre:border prose-pre:border-slate-200 dark:prose-pre:border-zinc-800 prose-pre:bg-slate-900 dark:prose-pre:bg-zinc-950">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[rehypeHighlight]}
          >
            {item.contentMarkdown}
          </ReactMarkdown>
        </div>
      </div>

      {/* Tags Footer */}
      <div className="border-t border-emerald-200 dark:border-zinc-800/80 pt-6 flex flex-wrap items-center gap-2">
        <Tag className="h-3.5 w-3.5 theme-muted" />
        {item.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md bg-white border border-emerald-300 text-slate-700 dark:bg-zinc-900 dark:text-zinc-400 dark:border-zinc-800 px-2.5 py-1 text-xs font-mono"
          >
            #{tag}
          </span>
        ))}
      </div>
    </article>
  );
};
