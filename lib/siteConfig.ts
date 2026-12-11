import fs from "fs";
import path from "path";

export interface ResearchPaperItem {
  id: string;
  title: string;
  category: string;
  year: string;
  author: string;
  fileName: string;
  fileSize: string;
  commentary: string;
  downloadUrl?: string;
  driveUrl?: string;
  uploadedAt: string;
}

export interface TalkMediaItem {
  id: string;
  title: string;
  category: "DOCUMENTARY" | "KEYNOTE" | "PODCAST" | "LECTURE";
  event: string;
  location: string;
  date: string;
  duration: string;
  description: string;
  linkText: string;
  url?: string;
}

export interface SiteConfig {
  isOffline: boolean;
  offlineMessage: string;
  offlineUpdatedAt: string;
  contentOverrides: Record<string, string>;
  deletedKeys: string[];
  customBioParagraphs: string[] | null;
  customResearchPapers: ResearchPaperItem[] | null;
  customTalks: TalkMediaItem[] | null;
}

const DEFAULT_CONFIG: SiteConfig = {
  isOffline: false,
  offlineMessage:
    "KAALREKHA Historical Archive is currently undergoing scheduled scholarly maintenance. We will be back online shortly.",
  offlineUpdatedAt: new Date().toISOString(),
  contentOverrides: {},
  deletedKeys: [],
  customBioParagraphs: null,
  customResearchPapers: null,
  customTalks: null,
};

const CONFIG_FILE_PATH = path.join(process.cwd(), "data", "siteConfig.json");

declare global {
  // eslint-disable-next-line no-var
  var __kaalrekha_site_config: SiteConfig | undefined;
}

function loadConfigFromDisk(): SiteConfig {
  try {
    if (fs.existsSync(CONFIG_FILE_PATH)) {
      const raw = fs.readFileSync(CONFIG_FILE_PATH, "utf-8");
      const parsed = JSON.parse(raw);
      return {
        ...DEFAULT_CONFIG,
        ...parsed,
        contentOverrides: parsed.contentOverrides || {},
        deletedKeys: Array.isArray(parsed.deletedKeys) ? parsed.deletedKeys : [],
      };
    }
  } catch {
    // Ignore disk read error and fall back to memory/default
  }
  return { ...DEFAULT_CONFIG };
}

function persistConfigToDisk(config: SiteConfig): void {
  try {
    fs.writeFileSync(CONFIG_FILE_PATH, JSON.stringify(config, null, 2), "utf-8");
  } catch {
    // Read-only filesystem fallback: memory state still works
  }
}

export function getSiteConfig(): SiteConfig {
  if (!global.__kaalrekha_site_config) {
    global.__kaalrekha_site_config = loadConfigFromDisk();
  }
  return global.__kaalrekha_site_config;
}

export function updateSiteConfig(updater: (prev: SiteConfig) => SiteConfig): SiteConfig {
  const current = getSiteConfig();
  const next = updater(current);
  global.__kaalrekha_site_config = next;
  persistConfigToDisk(next);
  return next;
}
