import { NextResponse } from "next/server";
import layoutA from "@/mocks/layout.a.json";
import layoutB from "@/mocks/layout.b.json";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const variant = (searchParams.get("variant") ?? "a").toLowerCase();

  // Simulate network delay (optional)
  await new Promise((r) => setTimeout(r, 250));

  const payload = variant === "b" ? layoutB : layoutA;
  return NextResponse.json(payload);
}
