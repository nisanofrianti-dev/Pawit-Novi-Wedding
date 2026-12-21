import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { GuestRecord } from "./supabase";

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function isValidUuid(value: string | null | undefined): boolean {
  return Boolean(value && UUID_REGEX.test(value.trim()));
}

export function getServerSupabaseClient(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();

  if (
    !url ||
    !key ||
    url.includes("your-project-id") ||
    key.includes("your-supabase")
  ) {
    return null;
  }

  return createClient(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

export interface ResolvedGuest {
  id: string | null;
  name: string;
  guest_code?: string | null;
  matchedInDb: boolean;
}

/**
 * Look up a guest in `public.guests` using `?to=` (matches `id`, `guest_code`, or `name`).
 */
export async function resolveGuestByToParam(
  rawTo?: string | null
): Promise<ResolvedGuest> {
  const cleaned = rawTo?.replace(/\+/g, " ").trim() || "";
  if (!cleaned) {
    return {
      id: null,
      name: "Tamu Undangan",
      guest_code: null,
      matchedInDb: false,
    };
  }

  const supabase = getServerSupabaseClient();
  if (!supabase) {
    return {
      id: null,
      name: cleaned,
      guest_code: null,
      matchedInDb: false,
    };
  }

  // 1. If `?to=` is a UUID, match directly by primary key `id`
  if (isValidUuid(cleaned)) {
    const { data } = await supabase
      .from("guests")
      .select("id, name, guest_code")
      .eq("id", cleaned)
      .maybeSingle<GuestRecord>();

    if (data) {
      return {
        id: data.id,
        name: data.name,
        guest_code: data.guest_code ?? null,
        matchedInDb: true,
      };
    }
  }

  // 2. Match by `guest_code` (case-insensitive exact)
  const { data: codeMatch } = await supabase
    .from("guests")
    .select("id, name, guest_code")
    .ilike("guest_code", cleaned)
    .limit(1)
    .maybeSingle<GuestRecord>();

  if (codeMatch) {
    return {
      id: codeMatch.id,
      name: codeMatch.name,
      guest_code: codeMatch.guest_code ?? null,
      matchedInDb: true,
    };
  }

  // 3. Match by `name` (case-insensitive exact)
  const { data: nameMatch } = await supabase
    .from("guests")
    .select("id, name, guest_code")
    .ilike("name", cleaned)
    .limit(1)
    .maybeSingle<GuestRecord>();

  if (nameMatch) {
    return {
      id: nameMatch.id,
      name: nameMatch.name,
      guest_code: nameMatch.guest_code ?? null,
      matchedInDb: true,
    };
  }

  // 4. Fallback if guest hasn't been registered in `public.guests` yet
  return {
    id: null,
    name: cleaned,
    guest_code: null,
    matchedInDb: false,
  };
}
