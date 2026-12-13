export type ContentCategory =
  | "ai-projects"
  | "ai-agents"
  | "cooking"
  | "gymming"
  | "religious-education";

export interface ContentMeta {
  prepTime?: string;
  cookTime?: string;
  servings?: number;
  ingredients?: string[];
  workoutSplit?: string;
  topic?: string;
  referenceUrl?: string;
  duration?: string;
  level?: string;
}

export interface ContentItem {
  id: string;
  slug: string;
  category: ContentCategory;
  title: string;
  summary: string;
  contentMarkdown: string;
  coverImage: string;
  featured?: boolean;
  date: string;
  tags: string[];
  // Tech / AI specific
  githubUrl?: string;
  liveUrl?: string;
  videoUrl?: string;
  primaryUrl?: string;
  agentCapabilities?: string[];
  architecture?: string;
  // Domain metadata
  meta?: ContentMeta;
}

export interface CategoryTabConfig {
  slug: ContentCategory;
  label: string;
  path: string;
  description: string;
  badgeCount?: number;
}
