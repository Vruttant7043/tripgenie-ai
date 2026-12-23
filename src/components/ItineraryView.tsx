import type { Itinerary } from "@/lib/itinerarySchema";
import PlacesMap from "./PlacesMap";

type Props = {
  plan: Itinerary & { destination?: string };
  demo: boolean;
  budget: number;
  currency: string;
};

const card = "rounded-2xl border border-slate-100 p-5 shadow-sm";

export default function ItineraryView({ plan, demo, budget, currency }: Props) {
  const total = Object.values(plan.budget).reduce((a, b) => a + b, 0);
  const lists = [
    ["Attractions", plan.attractions],
    ["Restaurants", plan.restaurants],
    ["Hotels", plan.hotels],
    ["Transport", plan.transport],
  ] as const;

  return (
    <section className="mt-10 space-y-4">
      <p className="rounded-xl bg-amber-50 p-4 text-sm text-amber-900">
        {demo ? "DEMO MODE: sample data, not real recommendations." : "AI-generated plan."} Costs are
        estimates and itinerary places are not verified.
      </p>
      <h2 className="text-2xl font-bold">{plan.summary}</h2>
      <p>{plan.destinationInfo}</p>

      <div className={card}>
        <h3 className="font-bold">
          Estimated total: {currency} {total.toLocaleString()}
        </h3>
        {total > budget && <p className="text-red-600">Warning: this is over your budget.</p>}
        {Object.entries(plan.budget).map(([name, cost]) => (
          <p key={name} className="flex justify-between capitalize">
            <span>{name}</span>
            <span>{cost.toLocaleString()}</span>
          </p>
        ))}
      </div>

      {plan.days.map((d, i) => (
        <div key={d.date} className={card}>
          <h3 className="font-bold text-blue-600">Day {i + 1}: {d.date}</h3>
          <p><b>Morning:</b> {d.morning}</p>
          <p><b>Afternoon:</b> {d.afternoon}</p>
          <p><b>Evening:</b> {d.evening}</p>
        </div>
      ))}

      {lists.map(([title, items]) => (
        <div key={title} className={card}>
          <h3 className="font-bold">{title}</h3>
          <ul className="list-disc pl-5">
            {items.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      ))}

      {plan.destination && <PlacesMap destination={plan.destination} />}
    </section>
  );
}