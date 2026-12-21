import React from "react";
import { WeddingInvitationApp } from "@/components/WeddingInvitationApp";
import { resolveGuestByToParam } from "@/lib/supabase-server";

export const dynamic = "force-dynamic";

interface PageProps {
  searchParams: Promise<{ to?: string; tamu?: string }>;
}

export default async function HomePage({ searchParams }: PageProps) {
  const params = await searchParams;
  const rawGuest = params?.to || params?.tamu || "";
  const resolved = await resolveGuestByToParam(rawGuest);

  return (
    <WeddingInvitationApp
      initialGuestId={resolved.id}
      initialGuestName={resolved.name}
    />
  );
}
