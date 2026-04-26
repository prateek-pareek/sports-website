import { Story } from "@/types";
import { createClient } from "@supabase/supabase-js";
import path from "node:path";
import { readFile } from "node:fs/promises";

export type StoryQuery = {
  category?: string;
  q?: string;
  page?: string;
  itemsPerPage?: number;
};

export type StoryFeed = {
  heroStory: Story | null;
  trendingStories: Story[];
  latestStories: Story[];
  paginatedStories: Story[];
  totalResults: number;
  currentPage: number;
  totalPages: number;
  selectedCategory: string;
  searchQuery: string;
};

const storiesPath = path.join(process.cwd(), "data", "stories.json");
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

function getSupabaseClient() {
  if (!supabaseUrl || !supabaseAnonKey) {
    return null;
  }

  return createClient(supabaseUrl, supabaseAnonKey);
}

async function getStoriesFromJson(): Promise<Story[]> {
  const raw = await readFile(storiesPath, "utf-8");
  return JSON.parse(raw) as Story[];
}

export async function getAllStories(): Promise<Story[]> {
  const supabase = getSupabaseClient();

  if (!supabase) {
    return getStoriesFromJson();
  }

  const { data, error } = await supabase
    .from("stories")
    .select("id, slug, title, excerpt, content, category, section, read_time, author")
    .order("id", { ascending: true });

  if (error || !data) {
    return getStoriesFromJson();
  }

  return data.map((story) => ({
    id: story.id,
    slug: story.slug,
    title: story.title,
    excerpt: story.excerpt,
    content: story.content,
    category: story.category,
    section: story.section,
    readTime: story.read_time,
    author: story.author
  }));
}

export async function getStoryBySlug(slug: string): Promise<Story | undefined> {
  const stories = await getAllStories();
  return stories.find((story) => story.slug === slug);
}

function matchesQuery(story: Story, query: string) {
  if (!query) {
    return true;
  }

  const normalized = query.toLowerCase();
  return (
    story.title.toLowerCase().includes(normalized) ||
    story.excerpt.toLowerCase().includes(normalized) ||
    story.author.toLowerCase().includes(normalized) ||
    story.content.toLowerCase().includes(normalized)
  );
}

export async function getStoryFeed(query: StoryQuery): Promise<StoryFeed> {
  const stories = await getAllStories();
  const selectedCategory = query.category?.trim() || "All";
  const searchQuery = query.q?.trim() || "";
  const shouldFilterByCategory = selectedCategory !== "All";

  const heroStory = stories.find((story) => story.section === "hero") ?? stories[0] ?? null;
  const nonHeroStories = stories.filter((story) => story.section !== "hero");

  const filteredStories = nonHeroStories.filter((story) => {
    const categoryMatch = shouldFilterByCategory ? story.category === selectedCategory : true;
    return categoryMatch && matchesQuery(story, searchQuery);
  });

  const trendingStories = filteredStories.filter((story) => story.section === "trending");
  const latestStories = filteredStories.filter((story) => story.section === "latest");

  const itemsPerPage = query.itemsPerPage ?? 4;
  const parsedPage = Number(query.page ?? "1");
  const safePage = Number.isFinite(parsedPage) && parsedPage > 0 ? Math.floor(parsedPage) : 1;
  const totalResults = filteredStories.length;
  const totalPages = Math.max(1, Math.ceil(totalResults / itemsPerPage));
  const currentPage = Math.min(safePage, totalPages);
  const start = (currentPage - 1) * itemsPerPage;
  const paginatedStories = filteredStories.slice(start, start + itemsPerPage);

  return {
    heroStory,
    trendingStories,
    latestStories,
    paginatedStories,
    totalResults,
    currentPage,
    totalPages,
    selectedCategory,
    searchQuery
  };
}
