import Link from "next/link";

const categories = [
  "All",
  "Cricket",
  "Football",
  "WWE",
  "Tennis",
  "Basketball",
  "Esports",
  "F1"
];

type HeaderProps = {
  selectedCategory?: string;
  searchQuery?: string;
};

function buildHomeHref(category: string, searchQuery?: string) {
  const params = new URLSearchParams();

  if (category !== "All") {
    params.set("category", category);
  }

  if (searchQuery?.trim()) {
    params.set("q", searchQuery.trim());
  }

  const query = params.toString();
  return query ? `/?${query}` : "/";
}

export function Header({ selectedCategory = "All", searchQuery = "" }: HeaderProps) {
  return (
    <header className="header">
      <div className="container topBar">
        <Link className="brand" href="/">
          SPORTSNOW
        </Link>
        <div className="headerActions">
          <nav className="topNav">
            <Link href="/">Latest</Link>
            <Link href="/">Trending</Link>
            <Link href="/">Videos</Link>
            <Link href="/">Scores</Link>
          </nav>
          <form className="searchForm" action="/" method="get">
            {selectedCategory !== "All" ? (
              <input type="hidden" name="category" value={selectedCategory} />
            ) : null}
            <input
              type="search"
              name="q"
              defaultValue={searchQuery}
              placeholder="Search stories..."
              aria-label="Search stories"
            />
            <button type="submit">Search</button>
          </form>
        </div>
      </div>
      <div className="categoryBar">
        <div className="container categoryList">
          {categories.map((category) => (
            <Link
              key={category}
              href={buildHomeHref(category, searchQuery)}
              className={selectedCategory === category ? "activeCategory" : undefined}
            >
              {category}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
