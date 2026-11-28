import { type NextRequest, NextResponse } from "next/server";
import { searchPosts } from "@/lib/data-service/posts";
import { UnauthorizedError } from "@/lib/errors";
import { MIN_SEARCH_LENGTH } from "@/lib/validation";

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("q") ?? "";

  if (query.length < MIN_SEARCH_LENGTH)
    return NextResponse.json(
      { message: "Invalid search query" },
      { status: 400 },
    );

  try {
    const posts = await searchPosts(query);

    return NextResponse.json({ posts });
  } catch (error) {
    if (error instanceof UnauthorizedError)
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

    console.error("Search error:", error);

    return NextResponse.json(
      { message: "Failed to search posts" },
      { status: 500 },
    );
  }
}
