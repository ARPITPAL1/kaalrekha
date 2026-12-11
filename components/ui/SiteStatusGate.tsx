"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShieldAlert, Lock, Landmark } from "lucide-react";
import { useSiteContent } from "@/context/SiteContentContext";

export default function SiteStatusGate({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { config } = useSiteContent();

  // Always allow Admin Dashboard and Onboarding login so admin can bring the site back online
  const isExemptRoute =
    pathname?.startsWith("/admin") || pathname?.startsWith("/onboarding");

  if (config.isOffline && !isExemptRoute) {
    return (
      <div className="min-h-screen w-full bg-museum-ivory text-museum-charcoal flex flex-col items-center justify-center p-6 text-center">
        <div className="max-w-lg w-full bg-museum-parchment border border-museum-stone rounded-3xl p-8 sm:p-12 shadow-xl space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-[#8A3324]/10 border border-[#8A3324]/30 flex items-center justify-center mx-auto text-[#8A3324]">
            <ShieldAlert className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <span className="text-[11px] font-mono uppercase tracking-widest text-[#8A3324] font-bold flex items-center justify-center gap-1.5">
              <Landmark className="w-3.5 h-3.5" />
              KAALREKHA HISTORICAL ARCHIVE
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-museum-charcoal">
              Website Temporarily Offline
            </h1>
          </div>

          <p className="font-sans text-sm sm:text-base text-museum-charcoalLight leading-relaxed">
            {config.offlineMessage ||
              "KAALREKHA Historical Archive is currently undergoing scheduled maintenance. Please check back soon."}
          </p>

          <div className="pt-4 border-t border-museum-stone/70 flex flex-col items-center gap-3">
            <span className="text-xs font-mono text-museum-charcoalLight">
              Dr. Anjan Kumar Pal · Archival Repository
            </span>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-[#8A3324] hover:underline font-semibold"
            >
              <Lock className="w-3 h-3" />
              <span>Admin Access</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
