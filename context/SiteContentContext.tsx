"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import type { SiteConfig } from "@/lib/siteConfig";

interface SiteContentContextValue {
  config: SiteConfig;
  getText: (key: string, fallback: string) => string;
  isDeleted: (key: string) => boolean;
  refreshConfig: () => Promise<void>;
}

const defaultConfig: SiteConfig = {
  isOffline: false,
  offlineMessage:
    "KAALREKHA Historical Archive is currently undergoing scheduled scholarly maintenance. We will be back online shortly.",
  offlineUpdatedAt: "",
  contentOverrides: {},
  deletedKeys: [],
  customBioParagraphs: null,
  customResearchPapers: null,
  customTalks: null,
};

const SiteContentContext = createContext<SiteContentContextValue>({
  config: defaultConfig,
  getText: (_key, fallback) => fallback,
  isDeleted: () => false,
  refreshConfig: async () => {},
});

export function SiteContentProvider({
  children,
  initialConfig,
}: {
  children: React.ReactNode;
  initialConfig?: SiteConfig;
}) {
  const [config, setConfig] = useState<SiteConfig>(initialConfig || defaultConfig);

  const refreshConfig = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/site-config", { cache: "no-store" });
      const data = await res.json();
      if (data?.success && data.config) {
        setConfig(data.config);
      }
    } catch {
      // Keep current config
    }
  }, []);

  useEffect(() => {
    refreshConfig();
  }, [refreshConfig]);

  const isDeleted = useCallback(
    (key: string) => {
      return config.deletedKeys.includes(key);
    },
    [config.deletedKeys]
  );

  const getText = useCallback(
    (key: string, fallback: string) => {
      if (config.deletedKeys.includes(key)) return "";
      if (Object.prototype.hasOwnProperty.call(config.contentOverrides, key)) {
        return config.contentOverrides[key];
      }
      return fallback;
    },
    [config.contentOverrides, config.deletedKeys]
  );

  return (
    <SiteContentContext.Provider value={{ config, getText, isDeleted, refreshConfig }}>
      {children}
    </SiteContentContext.Provider>
  );
}

export function useSiteContent() {
  return useContext(SiteContentContext);
}
