import React from "react";
import { Link } from "react-router-dom";
import { Utensils, Clock, Users, ArrowRight } from "lucide-react";
import { getContentByCategory } from "@/lib/content";
import { assetUrl } from "@/lib/pokeapi";

export const CookingPage: React.FC = () => {
  const recipes = getContentByCategory("cooking");

  return (
    <div className="container mx-auto px-4 sm:px-8 py-8 sm:py-10 space-y-10">
      <div className="space-y-3 max-w-2xl border-b border-emerald-200 dark:border-zinc-800/80 pb-6">
        <div className="flex items-center gap-2 text-xs font-mono text-amber-700 dark:text-amber-400 uppercase tracking-widest font-semibold">
          <Utensils className="h-4 w-4" />
          <span>"WFH Hubby" Culinary Lab</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-mono font-bold tracking-tight theme-heading">
          Cooking & Food Archive
        </h1>
        <p className="text-sm sm:text-base theme-body">
          From slow-simmered Indonesian Sup Kambing to artisan Turkish Pide. Authentic comfort recipes cooked with love for the family.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {recipes.map((recipe) => (
          <Link
            key={recipe.id}
            to={`/cooking/${recipe.slug}`}
            className="group flex flex-col justify-between overflow-hidden rounded-2xl border theme-card transition-all hover:border-amber-500/60 hover:shadow-xl shadow-sm"
          >
            <div>
              <div className="aspect-[16/10] w-full overflow-hidden bg-zinc-950">
                <img
                  src={assetUrl(recipe.coverImage)}
                  alt={recipe.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = "none";
                  }}
                />
              </div>

              <div className="p-5 space-y-2">
                <div className="flex items-center gap-2">
                  {recipe.tags.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="rounded bg-amber-100 text-amber-800 border border-amber-300 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20 px-2 py-0.5 text-[10px] font-mono"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="font-mono text-lg font-bold theme-heading group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                  {recipe.title}
                </h3>

                <p className="text-xs theme-body line-clamp-2 leading-relaxed">
                  {recipe.summary}
                </p>
              </div>
            </div>

            <div className="px-5 pb-5 pt-3 border-t border-emerald-100 dark:border-zinc-800/80 flex items-center justify-between text-xs font-mono theme-muted">
              {recipe.meta ? (
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {recipe.meta.cookTime || recipe.meta.prepTime}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="h-3 w-3" />
                    {recipe.meta.servings} Servings
                  </span>
                </div>
              ) : (
                <span>{recipe.date}</span>
              )}
              <ArrowRight className="h-3.5 w-3.5 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};
