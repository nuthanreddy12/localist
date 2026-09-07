// Frontend-only knowledge boundary for Localist. Replaceable by a backend later.
import { hyderabadKnowledge } from "@/lib/hyderabadKnowledge";

export function getHyderabadKnowledge() {
  return hyderabadKnowledge;
}

export type TripPlanPreferences = {
  days?: number;
  interests?: string[];
  pace?: "slow" | "balanced" | "packed";
};

export function generateTripPlan(_preferences: TripPlanPreferences, _cityKnowledge = getHyderabadKnowledge()) {
  return { status: "not_enabled", message: "Trip planning will be enabled after the Hyderabad knowledge layer is accepted." } as const;
}

