import { getStoryFeed } from "@/lib/stories";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const feed = await getStoryFeed({
    category: searchParams.get("category") ?? undefined,
    q: searchParams.get("q") ?? undefined,
    page: searchParams.get("page") ?? undefined,
    itemsPerPage: Number(searchParams.get("limit") ?? "4")
  });

  return NextResponse.json(feed);
}
