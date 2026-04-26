import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Pagination } from "@/components/Pagination";
import { HeroStory } from "@/components/HeroStory";
import { StorySection } from "@/components/StorySection";
import { allStories, heroStory, latestStories, trendingStories } from "@/data/mockData";

type HomePageProps = {
  searchParams: Promise<{ category?: string; q?: string; page?: string }>;
};

export default async function HomePage({ searchParams }: HomePageProps) {
  const { category, q, page } = await searchParams;
  const selectedCategory = category?.trim();
  const searchQuery = q?.trim() ?? "";
  const normalizedQuery = searchQuery.toLowerCase();
  const shouldFilter = Boolean(selectedCategory && selectedCategory !== "All");
  const matchesQuery = (text: string) =>
    normalizedQuery ? text.toLowerCase().includes(normalizedQuery) : true;

  const filteredTrending = shouldFilter
    ? trendingStories.filter((story) => story.category === selectedCategory && matchesQuery(story.title))
    : trendingStories.filter((story) => matchesQuery(story.title));
  const filteredLatest = shouldFilter
    ? latestStories.filter((story) => story.category === selectedCategory && matchesQuery(story.title))
    : latestStories.filter((story) => matchesQuery(story.title));

  const baseFeed = allStories.filter((story) => {
    const categoryMatch = shouldFilter ? story.category === selectedCategory : true;
    const queryMatch =
      !normalizedQuery ||
      matchesQuery(story.title) ||
      matchesQuery(story.excerpt) ||
      matchesQuery(story.author);
    return categoryMatch && queryMatch;
  });

  const itemsPerPage = 4;
  const pageNumber = Number(page ?? "1");
  const safePage = Number.isFinite(pageNumber) && pageNumber > 0 ? Math.floor(pageNumber) : 1;
  const totalPages = Math.max(1, Math.ceil(baseFeed.length / itemsPerPage));
  const currentPage = Math.min(safePage, totalPages);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedStories = baseFeed.slice(startIndex, startIndex + itemsPerPage);

  return (
    <main>
      <Header selectedCategory={selectedCategory ?? "All"} searchQuery={searchQuery} />
      <div className="container mainContent">
        <HeroStory story={heroStory} />
        <div className="resultsBar">
          <p>
            {baseFeed.length} result{baseFeed.length === 1 ? "" : "s"}
            {searchQuery ? ` for "${searchQuery}"` : ""}
            {shouldFilter ? ` in ${selectedCategory}` : ""}
          </p>
        </div>
        <StorySection
          title={shouldFilter ? `Trending: ${selectedCategory}` : "Trending Now"}
          stories={filteredTrending}
        />
        <StorySection
          title={shouldFilter ? `Latest: ${selectedCategory}` : "Latest News"}
          stories={filteredLatest}
        />
        <StorySection title="All Stories" stories={paginatedStories} />
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          selectedCategory={selectedCategory}
          searchQuery={searchQuery}
        />
      </div>
      <Footer />
    </main>
  );
}
