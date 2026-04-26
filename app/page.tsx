import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Pagination } from "@/components/Pagination";
import { HeroStory } from "@/components/HeroStory";
import { StorySection } from "@/components/StorySection";
import { getStoryFeed } from "@/lib/stories";

type HomePageProps = {
  searchParams: Promise<{ category?: string; q?: string; page?: string }>;
};

export default async function HomePage({ searchParams }: HomePageProps) {
  const { category, q, page } = await searchParams;
  const feed = await getStoryFeed({
    category,
    q,
    page,
    itemsPerPage: 4
  });
  const shouldFilter = feed.selectedCategory !== "All";

  return (
    <main>
      <Header selectedCategory={feed.selectedCategory} searchQuery={feed.searchQuery} />
      <div className="container mainContent">
        {feed.heroStory ? <HeroStory story={feed.heroStory} /> : null}
        <div className="resultsBar">
          <p>
            {feed.totalResults} result{feed.totalResults === 1 ? "" : "s"}
            {feed.searchQuery ? ` for "${feed.searchQuery}"` : ""}
            {shouldFilter ? ` in ${feed.selectedCategory}` : ""}
          </p>
        </div>
        <StorySection
          title={shouldFilter ? `Trending: ${feed.selectedCategory}` : "Trending Now"}
          stories={feed.trendingStories}
        />
        <StorySection
          title={shouldFilter ? `Latest: ${feed.selectedCategory}` : "Latest News"}
          stories={feed.latestStories}
        />
        <StorySection title="All Stories" stories={feed.paginatedStories} />
        <Pagination
          currentPage={feed.currentPage}
          totalPages={feed.totalPages}
          selectedCategory={feed.selectedCategory}
          searchQuery={feed.searchQuery}
        />
      </div>
      <Footer />
    </main>
  );
}
