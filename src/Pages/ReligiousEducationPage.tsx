import React from "react";
import { Link } from "react-router-dom";
import { BookOpen, ArrowRight } from "lucide-react";
import { getContentByCategory } from "@/lib/content";

export const ReligiousEducationPage: React.FC = () => {
  const eduPosts = getContentByCategory("religious-education");

  return (
    <div className="container mx-auto px-4 sm:px-8 py-8 sm:py-10 space-y-10">
      <div className="space-y-3 max-w-2xl border-b border-emerald-200 dark:border-zinc-800/80 pb-6">
        <div className="flex items-center gap-2 text-xs font-mono text-indigo-700 dark:text-indigo-400 uppercase tracking-widest font-semibold">
          <BookOpen className="h-4 w-4" />
          <span>Part-time Asatizah Notes</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-mono font-bold tracking-tight theme-heading">
          Religious Education & Reflections
        </h1>
        <p className="text-sm sm:text-base theme-body">
          Bridging Islamic values, ethics, and Ihsan (excellence) with technology, modern life, and community service.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {eduPosts.map((post) => (
          <Link
            key={post.id}
            to={`/religious-education/${post.slug}`}
            className="group rounded-2xl border theme-card p-6 space-y-4 hover:border-indigo-500/60 transition-all shadow-sm flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="rounded bg-indigo-100 text-indigo-800 border border-indigo-300 dark:bg-indigo-500/10 dark:text-indigo-400 dark:border-indigo-500/20 px-2 py-0.5 text-[10px] font-mono">
                  {post.meta?.topic || "Islamic Studies"}
                </span>
                <span className="text-xs font-mono theme-muted">{post.date}</span>
              </div>

              <h3 className="font-mono text-xl font-bold theme-heading group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                {post.title}
              </h3>

              <p className="text-sm theme-body font-sans leading-relaxed">
                {post.summary}
              </p>
            </div>

            <div className="pt-4 border-t border-emerald-100 dark:border-zinc-800/80 flex items-center justify-between text-xs font-mono text-indigo-700 dark:text-indigo-400">
              <span>Read Full Reflection</span>
              <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};
