import { NextResponse } from "next/server";
import {
  getServerSupabaseClient,
  isValidUuid,
} from "@/lib/supabase-server";
import type { SupabaseClient } from "@supabase/supabase-js";

interface RsvpJoinRow {
  id: string;
  guest_id: string;
  attendance: string;
  number_of_guests: number;
  message: string | null;
  created_at: string;
  updated_at?: string;
  guests: { name: string; guest_code?: string | null } | Array<{ name: string; guest_code?: string | null }> | null;
}

const RSVP_SELECT_FIELDS =
  "id, guest_id, attendance, number_of_guests, message, created_at, updated_at, guests(name, guest_code)";

function extractGuestName(
  guestsField: RsvpJoinRow["guests"],
  fallback = "Tamu Undangan"
): string {
  if (!guestsField) return fallback;
  if (Array.isArray(guestsField)) {
    return guestsField[0]?.name || fallback;
  }
  return guestsField.name || fallback;
}

async function resolveOrCreateGuestId(
  supabase: SupabaseClient,
  guestId: string | null | undefined,
  guestName: string
): Promise<{ id: string | null; name: string; error?: string }> {
  const trimmedName = guestName.trim();

  // 1. If a valid guestId was resolved from `?to=`, confirm it exists in `public.guests`
  if (isValidUuid(guestId)) {
    const { data: existingById } = await supabase
      .from("guests")
      .select("id, name")
      .eq("id", guestId!.trim())
      .maybeSingle();

    if (existingById) {
      return { id: existingById.id, name: existingById.name };
    }
  }

  // 2. Match existing guest by `guest_code` or `name` (case-insensitive)
  if (trimmedName) {
    const { data: existingByCode } = await supabase
      .from("guests")
      .select("id, name")
      .ilike("guest_code", trimmedName)
      .limit(1)
      .maybeSingle();

    if (existingByCode) {
      return { id: existingByCode.id, name: existingByCode.name };
    }

    const { data: existingByName } = await supabase
      .from("guests")
      .select("id, name")
      .ilike("name", trimmedName)
      .limit(1)
      .maybeSingle();

    if (existingByName) {
      return { id: existingByName.id, name: existingByName.name };
    }

    // 3. Create new guest entry so `rsvps.guest_id` references `public.guests(id)`
    const slugCode = trimmedName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

    const { data: inserted, error: insertError } = await supabase
      .from("guests")
      .insert({
        name: trimmedName,
        guest_code: slugCode ? `${slugCode}-${Date.now().toString(36)}` : null,
      })
      .select("id, name")
      .single();

    if (inserted) {
      return { id: inserted.id, name: inserted.name };
    }
    if (insertError) {
      return { id: null, name: trimmedName, error: insertError.message };
    }
  }

  return { id: null, name: trimmedName || "Tamu Undangan" };
}

export async function GET() {
  const supabase = getServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ configured: false, wishes: [] });
  }

  const { data, error } = await supabase
    .from("rsvps")
    .select(RSVP_SELECT_FIELDS)
    .order("created_at", { ascending: false })
    .limit(50);

  if (error) {
    return NextResponse.json(
      { configured: true, error: error.message, wishes: [] },
      { status: 500 }
    );
  }

  const rows = (data ?? []) as unknown as RsvpJoinRow[];
  const wishes = rows
    .filter((row) => row.message && row.message.trim().length > 0)
    .map((row) => ({
      id: row.id,
      guest_id: row.guest_id,
      sender_name: extractGuestName(row.guests),
      message: row.message!.trim(),
      created_at: row.created_at,
    }));

  return NextResponse.json({ configured: true, wishes });
}

export async function POST(request: Request) {
  const supabase = getServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json(
      { configured: false, error: "Konfigurasi Supabase belum tersedia." },
      { status: 503 }
    );
  }

  let body: {
    mode?: "rsvp" | "wish";
    guestId?: string | null;
    guestName?: string;
    attendance?: "hadir" | "tidak_hadir";
    count?: number;
    number_of_guests?: number;
    message?: string;
  };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Payload JSON tidak valid." },
      { status: 400 }
    );
  }

  const mode = body.mode === "wish" ? "wish" : "rsvp";
  const guestName = (body.guestName || "").trim();
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const attendanceChoice =
    body.attendance === "tidak_hadir" ? "tidak_hadir" : "hadir";
  const rawCount = Number(body.number_of_guests ?? body.count ?? 1);
  const numberOfGuests =
    attendanceChoice === "hadir"
      ? Math.min(10, Math.max(1, Number.isFinite(rawCount) ? rawCount : 1))
      : 1;

  if (!guestName) {
    return NextResponse.json(
      { error: "Nama tamu wajib diisi." },
      { status: 400 }
    );
  }

  if (mode === "wish" && !message) {
    return NextResponse.json(
      { error: "Ucapan dan doa restu wajib diisi." },
      { status: 400 }
    );
  }

  const resolvedGuest = await resolveOrCreateGuestId(
    supabase,
    body.guestId,
    guestName
  );

  if (!resolvedGuest.id) {
    return NextResponse.json(
      {
        error:
          resolvedGuest.error ||
          "Gagal memverifikasi atau membuat data tamu di tabel guests.",
      },
      { status: 500 }
    );
  }

  // Check if this guest already has an RSVP row
  const { data: existingRows } = await supabase
    .from("rsvps")
    .select("id, message")
    .eq("guest_id", resolvedGuest.id)
    .order("created_at", { ascending: false })
    .limit(1);

  const existingRow = existingRows?.[0] ?? null;

  let savedResult: {
    data: RsvpJoinRow | null;
    error: { code?: string; message: string } | null;
  };

  if (mode === "rsvp") {
    if (existingRow) {
      const res = await supabase
        .from("rsvps")
        .update({
          attendance: attendanceChoice,
          number_of_guests: numberOfGuests,
          ...(message ? { message } : {}),
          updated_at: new Date().toISOString(),
        })
        .eq("id", existingRow.id)
        .select(RSVP_SELECT_FIELDS)
        .single();
      savedResult = {
        data: res.data as unknown as RsvpJoinRow | null,
        error: res.error,
      };
    } else {
      const res = await supabase
        .from("rsvps")
        .insert({
          guest_id: resolvedGuest.id,
          attendance: attendanceChoice,
          number_of_guests: numberOfGuests,
          message: message || null,
        })
        .select(RSVP_SELECT_FIELDS)
        .single();
      savedResult = {
        data: res.data as unknown as RsvpJoinRow | null,
        error: res.error,
      };
    }
  } else {
    // mode === "wish"
    if (existingRow && (!existingRow.message || !existingRow.message.trim())) {
      const res = await supabase
        .from("rsvps")
        .update({
          message,
          updated_at: new Date().toISOString(),
        })
        .eq("id", existingRow.id)
        .select(RSVP_SELECT_FIELDS)
        .single();
      savedResult = {
        data: res.data as unknown as RsvpJoinRow | null,
        error: res.error,
      };
    } else {
      const res = await supabase
        .from("rsvps")
        .insert({
          guest_id: resolvedGuest.id,
          attendance: "hadir",
          number_of_guests: 1,
          message,
        })
        .select(RSVP_SELECT_FIELDS)
        .single();
      savedResult = {
        data: res.data as unknown as RsvpJoinRow | null,
        error: res.error,
      };

      if (savedResult.error?.code === "23505" && existingRow) {
        const upd = await supabase
          .from("rsvps")
          .update({
            message,
            updated_at: new Date().toISOString(),
          })
          .eq("id", existingRow.id)
          .select(RSVP_SELECT_FIELDS)
          .single();
        savedResult = {
          data: upd.data as unknown as RsvpJoinRow | null,
          error: upd.error,
        };
      }
    }
  }

  if (savedResult.error || !savedResult.data) {
    return NextResponse.json(
      {
        error:
          savedResult.error?.message || "Gagal menyimpan data ke tabel rsvps.",
      },
      { status: 500 }
    );
  }

  const saved = savedResult.data;
  return NextResponse.json({
    configured: true,
    guest: resolvedGuest,
    rsvp: {
      id: saved.id,
      guest_id: saved.guest_id,
      attendance: saved.attendance,
      number_of_guests: saved.number_of_guests,
      message: saved.message,
      created_at: saved.created_at,
    },
    wish:
      saved.message && saved.message.trim()
        ? {
            id: saved.id,
            guest_id: saved.guest_id,
            sender_name: extractGuestName(saved.guests, resolvedGuest.name),
            message: saved.message.trim(),
            created_at: saved.created_at,
          }
        : null,
  });
}
