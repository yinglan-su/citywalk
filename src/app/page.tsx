"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { TripWizard } from "@/components/Wizard/TripWizard";
import { AtelierHome } from "@/components/Home/AtelierHome";
import { SavedPlansView } from "@/components/Saved/SavedPlansView";
import { ItineraryDashboard } from "@/components/Itinerary/ItineraryDashboard";
import { TravelPlan, WizardConfig } from "@/types/itinerary";
import { decompressPlan, getLocalPlans, saveLocalPlan } from "@/lib/storage";
import { useLanguage } from "@/context/LanguageContext";
import {
  DESTINATION_DIRECTORY,
  getDestinationPlanBySlug,
} from "@/lib/destination-slugs";

export default function Home() {
  const { locale, t } = useLanguage();
  const [viewMode, setViewMode] = useState<"home" | "saved" | "itinerary">("home");
  const [currentPlan, setCurrentPlan] = useState<TravelPlan | null>(null);
  const [remixConfig, setRemixConfig] = useState<Partial<WizardConfig> | undefined>(undefined);
  const [savedCount, setSavedCount] = useState(0);

  const updateSavedCount = () => {
    setSavedCount(getLocalPlans().length);
  };

  useEffect(() => {
    updateSavedCount();

    if (typeof window !== "undefined") {
      // Check URL query params (?dest=beijing or ?view=saved)
      const params = new URLSearchParams(window.location.search);
      const destParam = params.get("dest");
      const viewParam = params.get("view");
      if (destParam) {
        const matched = getDestinationPlanBySlug(destParam, locale);
        if (matched) {
          setCurrentPlan(matched.plan);
          setViewMode("itinerary");
        }
      } else if (viewParam === "saved") {
        setViewMode("saved");

      // Check ?s=<code > short share link
      const shareId = params.get("s");
      if (shareId) {
        fetch(`/api/share?id=${encodeURIComponent(shareId)}`)
          .then((r) => r.json())
          .then((data) => {
            if (data?.success && data?.plan) {
              setCurrentPlan(data.plan);
              setViewMode("itinerary");
              saveLocalPlan(data.plan);
              updateSavedCount();
            }
          })
          .catch(() => {});
      }

      // Check URL Hash for shared compressed plan (works on initial load AND same-tab hash paste!)
      const tryLoadHashPlan = () => {
        const hash = window.location.hash || "";
        if (!hash.includes("plan=")) return;
        const idx = hash.indexOf("plan=");
        const rawEncoded = hash.slice(idx + "plan=".length).split("&")[0];
        if (!rawEncoded) return;
        const decompressed = decompressPlan(rawEncoded);
        if (decompressed) {
          setCurrentPlan(decompressed);
          setViewMode("itinerary");
          saveLocalPlan(decompressed);
          updateSavedCount();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      };

      tryLoadHashPlan();
      window.addEventListener("hashchange", tryLoadHashPlan);
      window.addEventListener("popstate", tryLoadHashPlan);
      return () => {
        window.removeEventListener("hashchange", tryLoadHashPlan);
        window.removeEventListener("popstate", tryLoadHashPlan);
      };
    }
  }, []);

  const handlePlanGenerated = (plan: TravelPlan) => {
    setCurrentPlan(plan);
    saveLocalPlan(plan);
    updateSavedCount();
    setViewMode("itinerary");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectPlan = (plan: TravelPlan) => {
    setCurrentPlan(plan);
    saveLocalPlan(plan);
    updateSavedCount();
    setViewMode("itinerary");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleRemixPlan = (config: Partial<WizardConfig>) => {
    setRemixConfig(config);
    setViewMode("home");
    // Smooth scroll to top generator capsule
    const el = document.getElementById("generator-capsule");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleScrollToGenerator = () => {
    if (viewMode !== "home") setViewMode("home");
    setTimeout(() => {
      const el = document.getElementById("generator-capsule");
      if (el) el.scrollIntoView({ behavior: "smooth" });
      else window.scrollTo({ top: 0, behavior: "smooth" });
    }, 50);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-zinc-900 flex flex-col justify-between">
      <div>
        <Navbar
          onGoToHome={() => {
            setViewMode("home");
            setRemixConfig(undefined);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          onGoToSaved={() => {
            setViewMode("saved");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          onScrollToGenerator={handleScrollToGenerator}
          savedCount={savedCount}
        />

        <main>
          {viewMode === "home" && (
            <div className="space-y-4 sm:space-y-6">
              {/* Elevated Editorial Hero Section */}
              <section className="relative overflow-hidden pt-8 pb-2 sm:pt-12 sm:pb-3 px-4 sm:px-6">
                <div className="relative z-10 max-w-3xl mx-auto text-center space-y-3">
                  {/* Editorial Headline */}
                  <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-zinc-900 tracking-tight leading-[1.18]">
                    {locale === "en" ? (
                      <>
                        Plan Your Trip, <span className="italic font-normal text-zinc-700">Your Way.</span>
                      </>
                    ) : (
                      <>
                        自由规划 · <span className="font-normal text-zinc-700">随心成行</span>
                      </>
                    )}
                  </h1>

                  {/* Generator Console */}
                  <div id="generator-capsule" className="pt-2">
                    <TripWizard
                      onPlanGenerated={handlePlanGenerated}
                      initialConfig={remixConfig}
                    />
                  </div>
                </div>
              </section>

              {/* Atelier Showcase (Rotating Curator's Spotlight & Thematic Collections) */}
              <AtelierHome
                onSelectPlan={handleSelectPlan}
                onRemixPlan={handleRemixPlan}
              />
            </div>
          )}

          {viewMode === "saved" && (
            <SavedPlansView
              onSelectPlan={handleSelectPlan}
              onGoToWizard={() => {
                setViewMode("home");
                handleScrollToGenerator();
              }}
            />
          )}

          {viewMode === "itinerary" && currentPlan && (
            <ItineraryDashboard
              plan={currentPlan}
              onBack={() => {
                if (typeof window !== "undefined" && window.location.hash.includes("plan=")) {
                  window.history.replaceState(null, "", window.location.pathname);
                }
                setViewMode("home");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              onPlanUpdated={(updatedPlan) => {
                setCurrentPlan(updatedPlan);
                saveLocalPlan(updatedPlan);
                updateSavedCount();
              }}
            />
          )}
        </main>
      </div>

      {/* Footer with Crawlable APAC Destination Directory */}
      <footer className="border-t border-stone-200/80 bg-white py-10 mt-20 text-xs text-zinc-400">
        <div className="max-w-6xl mx-auto px-4 space-y-6">
          <nav
            aria-label="Curated APAC Destinations"
            className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-2 pb-6 border-b border-stone-100"
          >
            {DESTINATION_DIRECTORY.map((dest) => (
              <Link
                key={dest.slug}
                href={`/destinations/${dest.slug}`}
                className="text-zinc-500 hover:text-zinc-900 transition-colors"
              >
                {locale === "en" ? dest.cityEn : dest.cityZh}
              </Link>
            ))}
          </nav>

          <div className="flex items-center justify-between gap-4">
            <div className="font-serif text-sm font-bold text-zinc-800">
              7ka<span className="text-[#C5A880]">.</span>
            </div>
            <div className="text-zinc-400">© 7ka</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
