import type { WeddingEvent } from "@/data/wedding";

export function buildGoogleCalendarUrl(event: WeddingEvent): string {
  const formatUtcCompact = (iso: string) => {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) {
      return "20270314T010000Z";
    }
    return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
  };

  const dates = `${formatUtcCompact(event.startIso)}/${formatUtcCompact(event.endIso)}`;
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${event.title} — Pawit & Novi`,
    dates,
    details: `Undangan Pernikahan Pawit & Novi (${event.dateLabel}, ${event.timeLabel})`,
    location: `${event.venueName}, ${event.address}`,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function downloadIcsCalendar(event: WeddingEvent): void {
  const formatUtcCompact = (iso: string) => {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) {
      return "20270314T010000Z";
    }
    return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
  };

  const icsContent = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Pawit & Novi//Wedding Invitation//ID",
    "BEGIN:VEVENT",
    `UID:${event.id}-pawit-novi-2027@undangan`,
    `DTSTAMP:${formatUtcCompact(new Date().toISOString())}`,
    `DTSTART:${formatUtcCompact(event.startIso)}`,
    `DTEND:${formatUtcCompact(event.endIso)}`,
    `SUMMARY:${event.title} — Pawit & Novi`,
    `DESCRIPTION:Undangan Pernikahan Pawit & Novi (${event.timeLabel})`,
    `LOCATION:${event.venueName}, ${event.address}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${event.id}-pawit-novi.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
