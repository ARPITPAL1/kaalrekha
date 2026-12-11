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

const INDIA_RE =
  /\b(India|Indian|Odisha|Orissa|Kalinga|Bengal|Delhi|Calcutta|Kolkata|Bombay|Mumbai|Madras|Chennai|Mughal|Maurya|Gupta|Maratha|Ashoka|Akbar|Gandhi|Nehru|Patel|Subhas|Bose|Tagore|British Raj|East India Company|Hindustan|Punjab|Mysore|Hyderabad|Lahore|Vijayanagara|Chola|Sikh|Rajput)\b/i;

function categorizeEvent(year: number, text: string): string {
  if (INDIA_RE.test(text)) return "Indian History";
  if (year <= 1500) return "Ancient & Medieval History";
  return "Modern World History";
}

function selectHistoricalEvents(rawEvents: Array<{ year?: number; text?: string }>): HistoricalEvent[] {
  let historical = rawEvents
    .filter((ev) => typeof ev.year === "number" && ev.year <= 1995 && typeof ev.text === "string" && ev.text.trim().length > 0)
    .map((ev) => ({ year: ev.year as number, text: (ev.text as string).trim() }));

  if (historical.length < 3) {
    historical = rawEvents
      .filter((ev) => typeof ev.year === "number" && ev.year <= 2000 && typeof ev.text === "string" && ev.text.trim().length > 0)
      .map((ev) => ({ year: ev.year as number, text: (ev.text as string).trim() }));
  }

  const india = historical.filter((item) => INDIA_RE.test(item.text));
  const ancientMedieval = historical.filter((item) => item.year <= 1500 && !INDIA_RE.test(item.text));
  const modernWorld = historical.filter((item) => item.year > 1500 && item.year <= 1995 && !INDIA_RE.test(item.text));

  const chosen: Array<{ year: number; text: string }> = [];
  const seen = new Set<string>();

  const addItems = (pool: Array<{ year: number; text: string }>, limit: number) => {
    let count = 0;
    for (const item of pool) {
      const sig = `${item.year}:${item.text}`;
      if (!seen.has(sig) && chosen.length < 7 && count < limit) {
        seen.add(sig);
        chosen.push(item);
        count++;
      }
    }
  };

  addItems(india, 3);
  addItems(ancientMedieval, 2);
  addItems(modernWorld, 7);
  addItems(historical, 7);

  chosen.sort((a, b) => a.year - b.year);

  return chosen.map((item) => ({
    year: item.year >= 0 ? String(item.year) : `${Math.abs(item.year)} BCE`,
    text: item.text,
    category: categorizeEvent(item.year, item.text),
    source: "Wikipedia Live On-This-Day Historical Archive",
  }));
}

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

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);

    const res = await fetch(`https://en.wikipedia.org/api/rest_v1/feed/onthisday/events/${month}/${day}`, {
      signal: controller.signal,
      headers: {
        "User-Agent": "Kaalrekha-History-Archive/1.0 (academic-research)",
      },
      next: { revalidate: 3600 },
    });
    clearTimeout(timeoutId);

    if (res.ok) {
      const data = await res.json();
      const rawEvents = Array.isArray(data?.events) ? data.events : [];
      const liveEvents = selectHistoricalEvents(rawEvents);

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
    // Fall back to the verified 366-day local historical calendar for this exact date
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
