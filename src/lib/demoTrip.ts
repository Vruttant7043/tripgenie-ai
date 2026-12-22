import type { Itinerary } from "./itinerarySchema";
import type { TripInput } from "./tripSchema";

export function demoTrip(t: TripInput): Itinerary {
  const start = Date.parse(t.startDate);
  const count = (Date.parse(t.endDate) - start) / 86400000 + 1;
  const share = (part: number) => Math.round(t.budget * part);

  return {
    summary: `Sample ${count}-day ${t.travelType.toLowerCase()} trip from ${t.origin} to ${t.destination}.`,
    destinationInfo: `Demo text. Real details about ${t.destination} need an OpenAI key.`,
    days: Array.from({ length: count }, (_, i) => ({
      date: new Date(start + i * 86400000).toISOString().slice(0, 10),
      morning: "Sample: visit a well-known landmark",
      afternoon: `Sample: ${t.preferences[0].toLowerCase()} activity`,
      evening: "Sample: local dinner and a walk",
    })),
    attractions: ["Sample attraction"],
    restaurants: ["Sample restaurant"],
    hotels: ["Sample mid-range hotel"],
    transport: [`Travel by ${t.transport.toLowerCase()}`],
    budget: {
      accommodation: share(0.35),
      food: share(0.2),
      transportation: share(0.2),
      activities: share(0.08),
      shopping: share(0.04),
      miscellaneous: share(0.03),
    },
  };
}