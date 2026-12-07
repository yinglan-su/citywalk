import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { loadSharedPlan } from "@/lib/share-store";
import { SharedTripClientView } from "@/components/Share/SharedTripClientView";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const plan = await loadSharedPlan(id);

  if (!plan) {
    return {
      title: "Shared Itinerary | 7ka",
      robots: { index: false, follow: false },
    };
  }

  const title = plan.meta.tripTitle || "Custom Travel Itinerary";
  const description =
    plan.overview?.highlights?.[0] ||
    `${plan.meta.durationDays}-day itinerary for ${(plan.meta.destinations || []).join(" + ")}`;
  const firstActivityImg = plan.days?.[0]?.timeline?.find(
    (t) => t.type === "activity" && "image" in t && Boolean(t.image)
  );
  const coverImage =
    plan.meta.coverImage ||
    (firstActivityImg && "image" in firstActivityImg ? firstActivityImg.image : undefined) ||
    "/images/spot_tokyo_shinjuku.jpg";

  return {
    title,
    description,
    robots: { index: false, follow: true },
    openGraph: {
      title: `${title} | 7ka`,
      description,
      url: `https://7ka.fit/s/${id}`,
      siteName: "7ka",
      images: coverImage ? [{ url: coverImage }] : undefined,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | 7ka`,
      description,
      images: coverImage ? [coverImage] : undefined,
    },
  };
}

export default async function SharedTripPage({ params }: PageProps) {
  const { id } = await params;
  const plan = await loadSharedPlan(id);

  if (!plan) {
    notFound();
  }

  return <SharedTripClientView initialPlan={plan} />;
}
