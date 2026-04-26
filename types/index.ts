export type Story = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  section: "hero" | "trending" | "latest";
  readTime: string;
  author: string;
};
