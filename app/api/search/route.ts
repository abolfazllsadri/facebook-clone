import { type NextRequest, NextResponse } from "next/server";
import { searchPosts } from "@/lib/data-service/posts";
import { UnauthorizedError } from "@/lib/errors";

export async function GET(request: NextRequest) {
  try {
    const query = request.nextUrl.searchParams.get("q") ?? "";

    return NextResponse.json({ posts: await searchPosts(query) });
  } catch (error) {
    if (error instanceof UnauthorizedError)
      return NextResponse.json({ posts: [] }, { status: 401 });

    console.error("Search error:", error);

    return NextResponse.json(
      { message: "Failed to search posts" },
      { status: 500 },
    );
  }
}
