import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { allStories } from "@/data/mockData";
import Link from "next/link";
import { notFound } from "next/navigation";

type ArticlePageProps = {
  params: Promise<{ slug: string }>;
};

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const story = allStories.find((item) => item.slug === slug);

  if (!story) {
    notFound();
  }

  return (
    <main>
      <Header />
      <div className="container articlePage">
        <Link className="backLink" href="/">
          ← Back to homepage
        </Link>
        <article className="articleCard">
          <span className="tag">{story.category}</span>
          <h1>{story.title}</h1>
          <div className="meta articleMeta">
            <span>{story.author}</span>
            <span>{story.readTime}</span>
          </div>
          <p>{story.content}</p>
        </article>
      </div>
      <Footer />
    </main>
  );
}
