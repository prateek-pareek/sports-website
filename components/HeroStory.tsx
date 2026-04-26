import { Story } from "@/types";
import Link from "next/link";

type HeroStoryProps = {
  story: Story;
};

export function HeroStory({ story }: HeroStoryProps) {
  return (
    <section className="hero">
      <div className="heroContent">
        <span className="tag">{story.category}</span>
        <h1>
          <Link href={`/news/${story.slug}`}>{story.title}</Link>
        </h1>
        <p>{story.excerpt}</p>
        <div className="meta">
          <span>{story.author}</span>
          <span>{story.readTime}</span>
        </div>
      </div>
    </section>
  );
}
