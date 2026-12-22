import { z } from "zod";

const list = z.array(z.string());

export const itinerarySchema = z.object({
  summary: z.string(),
  destinationInfo: z.string(),
  days: z.array(
    z.object({ date: z.string(), morning: z.string(), afternoon: z.string(), evening: z.string() })
  ),
  attractions: list,
  restaurants: list,
  hotels: list,
  transport: list,
  budget: z.object({
    accommodation: z.number(),
    food: z.number(),
    transportation: z.number(),
    activities: z.number(),
    shopping: z.number(),
    miscellaneous: z.number(),
  }),
});

export type Itinerary = z.infer<typeof itinerarySchema>;