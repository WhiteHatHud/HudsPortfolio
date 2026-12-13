import React from "react";
import { Link } from "react-router-dom";
import { Dumbbell, Activity, ArrowRight } from "lucide-react";
import { getContentByCategory } from "@/lib/content";

export const GymmingPage: React.FC = () => {
  const gymPosts = getContentByCategory("gymming");

  return (
    <div className="container mx-auto px-4 sm:px-8 py-8 sm:py-10 space-y-10">
      <div className="space-y-3 max-w-2xl border-b border-emerald-200 dark:border-zinc-800/80 pb-6">
        <div className="flex items-center gap-2 text-xs font-mono text-rose-700 dark:text-rose-400 uppercase tracking-widest font-semibold">
          <Dumbbell className="h-4 w-4" />
          <span>Hypertrophy & Mobility</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-mono font-bold tracking-tight theme-heading">
          Gym & Physical Longevity
        </h1>
        <p className="text-sm sm:text-base theme-body">
          Structured lifting protocols, marathon endurance, desk-worker mobility routines, and nutritional habits for sustainable energy and strength.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {gymPosts.map((post) => (
          <Link
            key={post.id}
            to={`/gymming/${post.slug}`}
            className="group rounded-2xl border theme-card p-6 space-y-4 hover:border-rose-500/60 transition-all shadow-sm flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="rounded bg-rose-100 text-rose-800 border border-rose-300 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-500/20 px-2 py-0.5 text-[10px] font-mono">
                  {post.meta?.workoutSplit || "Workout Protocol"}
                </span>
                <span className="text-xs font-mono theme-muted">{post.date}</span>
              </div>

              <h3 className="font-mono text-xl font-bold theme-heading group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors">
                {post.title}
              </h3>

              <p className="text-sm theme-body font-sans leading-relaxed">
                {post.summary}
              </p>
            </div>

            <div className="pt-4 border-t border-emerald-100 dark:border-zinc-800/80 flex items-center justify-between text-xs font-mono theme-muted">
              <span className="flex items-center gap-1.5">
                <Activity className="h-3.5 w-3.5 text-rose-600 dark:text-rose-400" />
                {post.meta?.duration || "Routine Guide"}
              </span>
              <span className="flex items-center gap-1 text-rose-700 dark:text-rose-400 group-hover:underline">
                View Breakdown <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};
