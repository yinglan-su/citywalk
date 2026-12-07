import { NextRequest, NextResponse } from "next/server";
import { tweakTravelPlan } from "@/lib/gemini";
import { formatGeminiUserError } from "@/lib/gemini-client";
import { TravelPlan } from "@/types/itinerary";

export const maxDuration = 60;

export async function POST(req: NextRequest) {
  let locale: string | undefined;
  try {
    const body = await req.json();
    const { plan, instruction, activeDayIndex } = body as {
      plan?: TravelPlan;
      instruction?: string;
      activeDayIndex?: number;
    };
    locale = plan?.meta?.locale;

    if (!plan || !plan.days || !instruction || !instruction.trim()) {
      return NextResponse.json(
        {
          success: false,
          error:
            locale === "en"
              ? "Missing itinerary data or tweak instruction."
              : "缺少原行程数据或修改指令",
        },
        { status: 400 }
      );
    }

    const updatedPlan = await tweakTravelPlan(
      plan,
      instruction.trim(),
      activeDayIndex
    );

    return NextResponse.json({
      success: true,
      plan: updatedPlan,
    });
  } catch (err: unknown) {
    console.error("Failed to tweak travel plan:", err);
    const { status, message } = formatGeminiUserError(
      err,
      locale,
      "行程微调失败，请稍后重试",
      "Unable to update the itinerary right now. Please try again shortly."
    );
    return NextResponse.json(
      {
        success: false,
        error: message,
      },
      { status }
    );
  }
}
