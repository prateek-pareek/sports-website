import { Story } from "@/types";
import Link from "next/link";

type StoryCardProps = {
  story: Story;
};

export function StoryCard({ story }: StoryCardProps) {
  return (
    <article className="storyCard">
      <span className="tag">{story.category}</span>
      <h3>
        <Link href={`/news/${story.slug}`}>{story.title}</Link>
      </h3>
      <p>{story.excerpt}</p>
      <div className="meta">
        <span>{story.author}</span>
        <span>{story.readTime}</span>
      </div>
    </article>
  );
}
