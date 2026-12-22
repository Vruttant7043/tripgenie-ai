import { z } from "zod";

const today = () => new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD

export const tripSchema = z
  .object({
    destination: z.string().trim().min(2, "Enter a destination"),
    origin: z.string().trim().min(2, "Enter your starting location"),
    startDate: z.string().min(1, "Choose a start date"),
    endDate: z.string().min(1, "Choose an end date"),
    budget: z.coerce.number().positive("Enter a budget above 0"),
    currency: z.enum(["INR", "USD", "EUR", "GBP"]),
    travellers: z.coerce.number().int("Use a whole number").min(1, "At least 1").max(20, "At most 20"),
    travelType: z.enum(["Solo", "Family", "Friends", "Couple"]),
    preferences: z.array(z.string()).min(1, "Pick at least one preference"),
    transport: z.enum(["Flight", "Train", "Bus", "Car"]),
  })
  .refine((d) => d.startDate >= today(), {
    message: "Start date cannot be in the past",
    path: ["startDate"],
  })
  .refine((d) => d.endDate >= d.startDate, {
    message: "End date must be on or after the start date",
    path: ["endDate"],
  })
  .refine((d) => Date.parse(d.endDate) - Date.parse(d.startDate) < 14 * 86400000, {
    message: "Trips can be up to 14 days",
    path: ["endDate"],
  });

export type TripInput = z.infer<typeof tripSchema>;