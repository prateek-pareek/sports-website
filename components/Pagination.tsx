import Link from "next/link";

type PaginationProps = {
  currentPage: number;
  totalPages: number;
  selectedCategory?: string;
  searchQuery?: string;
};

function pageHref(page: number, selectedCategory?: string, searchQuery?: string) {
  const params = new URLSearchParams();
  params.set("page", String(page));

  if (selectedCategory && selectedCategory !== "All") {
    params.set("category", selectedCategory);
  }

  if (searchQuery?.trim()) {
    params.set("q", searchQuery.trim());
  }

  return `/?${params.toString()}`;
}

export function Pagination({
  currentPage,
  totalPages,
  selectedCategory,
  searchQuery
}: PaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  return (
    <nav className="pagination">
      <Link
        href={pageHref(Math.max(currentPage - 1, 1), selectedCategory, searchQuery)}
        aria-disabled={currentPage === 1}
        className={currentPage === 1 ? "disabled" : undefined}
      >
        Prev
      </Link>
      <span>
        Page {currentPage} of {totalPages}
      </span>
      <Link
        href={pageHref(Math.min(currentPage + 1, totalPages), selectedCategory, searchQuery)}
        aria-disabled={currentPage === totalPages}
        className={currentPage === totalPages ? "disabled" : undefined}
      >
        Next
      </Link>
    </nav>
  );
}
