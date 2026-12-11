import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { SESSION_COOKIE_NAME, validateSession, isUserAdmin } from "@/lib/auth";
import { getSiteConfig, updateSiteConfig } from "@/lib/siteConfig";

export const dynamic = "force-dynamic";

export async function GET() {
  const config = getSiteConfig();
  return NextResponse.json({
    success: true,
    config,
  });
}

export async function POST(request: Request) {
  try {
    const cookieStore = await cookies();
    const sessionId = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    const session = validateSession(sessionId);

    if (!session || !isUserAdmin(session.email)) {
      return NextResponse.json(
        { error: "Unauthorized. Only Admin (kumar2000150@gmail.com) can modify site settings." },
        { status: 403 }
      );
    }

    const body = await request.json();
    const { action } = body;

    if (action === "toggleOffline") {
      const nextOffline = Boolean(body.isOffline);
      const nextMessage = typeof body.offlineMessage === "string" ? body.offlineMessage.trim() : undefined;
      const updated = updateSiteConfig((prev) => ({
        ...prev,
        isOffline: nextOffline,
        offlineMessage: nextMessage || prev.offlineMessage,
        offlineUpdatedAt: new Date().toISOString(),
      }));
      return NextResponse.json({ success: true, config: updated });
    }

    if (action === "updateContent") {
      const overrides = (body.overrides || {}) as Record<string, string>;
      const updated = updateSiteConfig((prev) => {
        const nextOverrides = { ...prev.contentOverrides };
        const nextDeleted = new Set(prev.deletedKeys);
        for (const [key, val] of Object.entries(overrides)) {
          if (typeof val === "string") {
            nextOverrides[key] = val;
            nextDeleted.delete(key);
          }
        }
        return {
          ...prev,
          contentOverrides: nextOverrides,
          deletedKeys: Array.from(nextDeleted),
        };
      });
      return NextResponse.json({ success: true, config: updated });
    }

    if (action === "deleteContentKey") {
      const key = String(body.key || "");
      const updated = updateSiteConfig((prev) => {
        const nextOverrides = { ...prev.contentOverrides };
        delete nextOverrides[key];
        const nextDeleted = new Set(prev.deletedKeys);
        if (key) nextDeleted.add(key);
        return {
          ...prev,
          contentOverrides: nextOverrides,
          deletedKeys: Array.from(nextDeleted),
        };
      });
      return NextResponse.json({ success: true, config: updated });
    }

    if (action === "resetContentKey") {
      const key = String(body.key || "");
      const updated = updateSiteConfig((prev) => {
        const nextOverrides = { ...prev.contentOverrides };
        delete nextOverrides[key];
        return {
          ...prev,
          contentOverrides: nextOverrides,
          deletedKeys: prev.deletedKeys.filter((k) => k !== key),
        };
      });
      return NextResponse.json({ success: true, config: updated });
    }

    if (action === "updateBioParagraphs") {
      const paragraphs = Array.isArray(body.paragraphs)
        ? body.paragraphs.map((p: unknown) => String(p).trim()).filter(Boolean)
        : [];
      const updated = updateSiteConfig((prev) => ({
        ...prev,
        customBioParagraphs: paragraphs,
      }));
      return NextResponse.json({ success: true, config: updated });
    }

    if (action === "updateResearchPapers") {
      const papers = Array.isArray(body.papers) ? body.papers : [];
      const updated = updateSiteConfig((prev) => ({
        ...prev,
        customResearchPapers: papers,
      }));
      return NextResponse.json({ success: true, config: updated });
    }

    if (action === "updateTalks") {
      const talks = Array.isArray(body.talks) ? body.talks : [];
      const updated = updateSiteConfig((prev) => ({
        ...prev,
        customTalks: talks,
      }));
      return NextResponse.json({ success: true, config: updated });
    }

    return NextResponse.json({ error: "Unknown action." }, { status: 400 });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Failed to update site config";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
