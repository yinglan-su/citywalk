import { NextRequest, NextResponse } from "next/server";
import { generateTravelPlan } from "@/lib/gemini";
import { formatGeminiUserError } from "@/lib/gemini-client";
import { WizardConfig } from "@/types/itinerary";

export const maxDuration = 60;

export async function POST(req: NextRequest) {
  let locale: string | undefined;
  try {
    const body = await req.json();
    const config: WizardConfig = body.config;
    locale = config?.locale;

    if (!config || !config.destinations) {
      return NextResponse.json(
        {
          error:
            locale === "en"
              ? "Destination is required."
              : "缺少目的地等必要参数",
        },
        { status: 400 }
      );
    }

    const plan = await generateTravelPlan(config);

    return NextResponse.json({
      success: true,
      plan,
    });
  } catch (error: unknown) {
    console.error("Travel plan generation error:", error);
    const { status, message } = formatGeminiUserError(
      error,
      locale,
      "生成行程时遇到问题，请稍后重试",
      "Something went wrong while generating your itinerary. Please try again."
    );
    return NextResponse.json({ error: message }, { status });
  }
}
