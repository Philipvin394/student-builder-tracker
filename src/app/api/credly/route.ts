import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const rawInput = req.nextUrl.searchParams.get("username")?.trim() ?? "";
  if (!rawInput) {
    return NextResponse.json(
      { error: "Missing Credly username or URL" },
      { status: 400 },
    );
  }

  // Extract username whether the user pasted a full URL or just their handle
  const match = rawInput.match(/credly\.com\/users\/([^/?#]+)/i);
  const username = match ? match[1] : rawInput.replace(/^@/, "");

  if (!/^[a-zA-Z0-9._-]+$/.test(username)) {
    return NextResponse.json(
      { error: "Invalid Credly username format" },
      { status: 400 },
    );
  }

  try {
    const res = await fetch(
      `https://www.credly.com/users/${encodeURIComponent(username)}/badges.json`,
      {
        headers: { Accept: "application/json" },
        next: { revalidate: 300 }, // cache for 5 minutes
      },
    );

    if (!res.ok) {
      return NextResponse.json(
        { error: "Could not find a public Credly profile for that username." },
        { status: res.status === 404 ? 404 : 502 },
      );
    }

    const data = await res.json();
    const badges = Array.isArray(data?.data)
      ? data.data.map(
          (item: {
            badge_template?: { name?: string };
            issued_at?: string;
          }) => ({
            name: item?.badge_template?.name ?? "",
            issuedAt: item?.issued_at ?? null,
          }),
        )
      : [];

    return NextResponse.json({ username, count: badges.length, badges });
  } catch {
    return NextResponse.json(
      { error: "Failed to reach Credly right now. Please try again." },
      { status: 500 },
    );
  }
}
