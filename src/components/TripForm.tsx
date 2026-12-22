"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import ItineraryView from "@/components/ItineraryView";
import type { Itinerary } from "@/lib/itinerarySchema";
import { tripSchema } from "@/lib/tripSchema";

const input = "mt-1 w-full rounded-xl border border-slate-200 bg-white p-3 focus:border-blue-600 focus:outline-none";

const textFields = [
  { name: "destination", label: "Destination", type: "text" },
  { name: "origin", label: "Starting location", type: "text" },
  { name: "startDate", label: "Start date", type: "date" },
  { name: "endDate", label: "End date", type: "date" },
  { name: "budget", label: "Total budget", type: "number" },
  { name: "travellers", label: "Number of travellers", type: "number" },
];

const selects = [
  { name: "currency", label: "Currency", options: ["INR", "USD", "EUR", "GBP"] },
  { name: "travelType", label: "Travel type", options: ["Solo", "Family", "Friends", "Couple"] },
  { name: "transport", label: "Preferred transport", options: ["Flight", "Train", "Bus", "Car"] },
];

const preferences = ["Adventure", "Nature", "Historical", "Shopping", "Food", "Relaxation"];

type Result = { plan: Itinerary; demo: boolean; budget: number; currency: string };

export default function TripForm({ destination }: { destination: string }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<Result | null>(null);
  const [loading, setLoading] = useState(false);
  const [failure, setFailure] = useState("");

  async function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const checked = tripSchema.safeParse({
      ...Object.fromEntries(data),
      preferences: data.getAll("preferences"),
    });

    if (!checked.success) {
      setErrors(Object.fromEntries(checked.error.issues.map((i) => [String(i.path[0]), i.message])));
      return;
    }

    setErrors({});
    setFailure("");
    setResult(null);
    setLoading(true);
    try {
      const res = await fetch("/api/generate-trip", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(checked.data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error);
      const { budget, currency } = checked.data;
      setResult({ plan: json.itinerary, demo: json.demo, budget, currency });
    } catch {
      setFailure("Could not generate the trip. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const error = (name: string) =>
    errors[name] && <p className="mt-1 text-sm text-red-600">{errors[name]}</p>;

  return (
    <>
      <form onSubmit={handleSubmit} noValidate className="grid gap-5 rounded-2xl border border-slate-100 p-6 shadow-lg md:grid-cols-2">
        {textFields.map((f) => (
          <label key={f.name} className="text-sm font-medium">
            {f.label}
            <input name={f.name} type={f.type} defaultValue={f.name === "destination" ? destination : ""} className={input} />
            {error(f.name)}
          </label>
        ))}

        {selects.map((s) => (
          <label key={s.name} className="text-sm font-medium">
            {s.label}
            <select name={s.name} className={input}>
              {s.options.map((o) => <option key={o}>{o}</option>)}
            </select>
          </label>
        ))}

        <fieldset className="md:col-span-2">
          <legend className="mb-2 text-sm font-medium">Travel preferences</legend>
          <div className="flex flex-wrap gap-3">
            {preferences.map((p) => (
              <label key={p} className="flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm">
                <input type="checkbox" name="preferences" value={p} />
                {p}
              </label>
            ))}
          </div>
          {error("preferences")}
        </fieldset>

        <button disabled={loading} className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 p-4 font-semibold text-white disabled:opacity-50 md:col-span-2">
          <Sparkles className="h-5 w-5" /> {loading ? "Generating..." : "Generate My Trip"}
        </button>

        {failure && <p role="alert" className="text-red-600 md:col-span-2">{failure}</p>}
      </form>

      {result && <ItineraryView {...result} />}
    </>
  );
}