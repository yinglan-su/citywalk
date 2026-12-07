"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { ItineraryDashboard } from "@/components/Itinerary/ItineraryDashboard";
import { TravelPlan } from "@/types/itinerary";
import { getLocalPlans, saveLocalPlan } from "@/lib/storage";

interface SharedTripClientViewProps {
  initialPlan: TravelPlan;
}

export const SharedTripClientView: React.FC<SharedTripClientViewProps> = ({
  initialPlan,
}) => {
  const router = useRouter();
  const [currentPlan, setCurrentPlan] = useState<TravelPlan>(initialPlan);
  const [savedCount, setSavedCount] = useState(0);

  useEffect(() => {
    saveLocalPlan(initialPlan);
    setSavedCount(getLocalPlans().length);
  }, [initialPlan]);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-zinc-900 flex flex-col justify-between">
      <div>
        <Navbar
          onGoToHome={() => router.push("/")}
          onGoToSaved={() => router.push("/?view=saved")}
          onScrollToGenerator={() => router.push("/#generator-capsule")}
          savedCount={savedCount}
        />

        <main>
          <ItineraryDashboard
            plan={currentPlan}
            onBack={() => router.push("/")}
            onPlanUpdated={(updatedPlan) => {
              setCurrentPlan(updatedPlan);
              saveLocalPlan(updatedPlan);
              setSavedCount(getLocalPlans().length);
            }}
          />
        </main>
      </div>
    </div>
  );
};
