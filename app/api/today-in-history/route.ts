import { NextResponse } from "next/server";
import todayInHistoryCalendar from "@/data/todayInHistoryCalendar.json";

interface HistoricalEvent {
  year: number | string;
  text: string;
  textOdia?: string;
  category?: string;
  source?: string;
}

const calendarData = todayInHistoryCalendar as Record<string, HistoricalEvent[]>;

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const now = new Date();
  const monthNum = Math.min(12, Math.max(1, parseInt(searchParams.get("month") || String(now.getMonth() + 1), 10) || now.getMonth() + 1));
  const dayNum = Math.min(31, Math.max(1, parseInt(searchParams.get("day") || String(now.getDate()), 10) || now.getDate()));

  const month = String(monthNum).padStart(2, "0");
  const day = String(dayNum).padStart(2, "0");
  const dateKey = `${month}-${day}`;

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];
  const dateFormatted = `${monthNames[monthNum - 1]} ${dayNum}`;

  const fallbackForDate = calendarData[dateKey] || [];

  // Try live fetch from Wikipedia On-This-Day API (selected curated historical events)
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);

    const res = await fetch(`https://en.wikipedia.org/api/rest_v1/feed/onthisday/selected/${month}/${day}`, {
      signal: controller.signal,
      headers: {
        "User-Agent": "Kaalrekha-History-Archive/1.0 (academic-research)",
      },
      next: { revalidate: 3600 },
    });
    clearTimeout(timeoutId);

    if (res.ok) {
      const data = await res.json();
      const rawEvents = Array.isArray(data?.selected) ? data.selected : [];
      const liveEvents: HistoricalEvent[] = rawEvents
        .slice(0, 7)
        .map((ev: { year?: number; text?: string }) => ({
          year: ev.year !== undefined ? (ev.year >= 0 ? String(ev.year) : `${Math.abs(ev.year)} BCE`) : "Historical",
          text: (ev.text || "").trim(),
          category: "Verified Historical Record",
          source: "Wikipedia Live On-This-Day Archive",
        }))
        .filter((ev: HistoricalEvent) => ev.text.length > 0);

      if (liveEvents.length > 0) {
        return NextResponse.json({
          success: true,
          date: dateFormatted,
          day: dayNum,
          month: monthNum,
          events: liveEvents,
          timestamp: new Date().toISOString(),
        });
      }
    }
  } catch {
    // Fall back to the verified 366-day local calendar for this exact date
  }

  return NextResponse.json({
    success: true,
    date: dateFormatted,
    day: dayNum,
    month: monthNum,
    events: fallbackForDate,
    timestamp: new Date().toISOString(),
  });
}
