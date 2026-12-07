import { NextRequest, NextResponse } from "next/server";
import { TravelPlan } from "@/types/itinerary";
import { loadSharedPlan, saveSharedPlan } from "@/lib/share-store";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const plan: TravelPlan | undefined = body?.plan;

    if (!plan || !plan.meta || !Array.isArray(plan.days) || plan.days.length === 0) {
      return NextResponse.json(
        { success: false, error: "Invalid itinerary payload" },
        { status: 400 }
      );
    }

    const { code, savedToCloud } = await saveSharedPlan(plan);

    return NextResponse.json({
      success: true,
      code,
      savedToCloud,
      path: `/s/${code}`,
    });
  } catch (err: unknown) {
    console.error("Share POST error:", err);
    return NextResponse.json(
      { success: false, error: "Failed to create share link" },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = (searchParams.get("id") || "").trim();

    if (!id) {
      return NextResponse.json(
        { success: false, error: "Missing share id" },
        { status: 400 }
      );
    }

    const plan = await loadSharedPlan(id);
    if (!plan) {
      return NextResponse.json(
        { success: false, error: "Shared itinerary not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { success: true, plan },
      {
        headers: {
          "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800",
        },
      }
    );
  } catch (err: unknown) {
    console.error("Share GET error:", err);
    return NextResponse.json(
      { success: false, error: "Failed to load shared itinerary" },
      { status: 500 }
    );
  }
}
