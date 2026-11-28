import { NextResponse } from "next/server";
import { fetchGitHubActivity } from "@/lib/github/client";

export const revalidate = 3600;

export async function GET() {
  const data = await fetchGitHubActivity();
  return NextResponse.json(data, {
    status: 200,
    headers: {
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=7200",
    },
  });
}
