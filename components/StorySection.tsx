import Link from "next/link";
import { Story } from "@/types";
import { StoryCard } from "./StoryCard";

type StorySectionProps = {
  title: string;
  stories: Story[];
};

export function StorySection({ title, stories }: StorySectionProps) {
  if (!stories.length) {
    return (
      <section className="section">
        <div className="sectionHeading">
          <h2>{title}</h2>
        </div>
        <div className="emptyState">No stories available for this category yet.</div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="sectionHeading">
        <h2>{title}</h2>
        <Link href="/">View all</Link>
      </div>
      <div className="storyGrid">
        {stories.map((story) => (
          <StoryCard key={story.id} story={story} />
        ))}
      </div>
    </section>
  );
}
