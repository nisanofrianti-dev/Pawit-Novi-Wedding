import { NextResponse } from "next/server";
import { resolveGuestByToParam } from "@/lib/supabase-server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const rawTo = searchParams.get("to") || searchParams.get("tamu");

  const guest = await resolveGuestByToParam(rawTo);
  return NextResponse.json({ guest });
}
