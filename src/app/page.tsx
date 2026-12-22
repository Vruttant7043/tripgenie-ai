import Link from "next/link";
import { Bookmark, MapIcon, Search, Sparkles, Wallet } from "lucide-react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

const destinations = [
  { name: "Goa", note: "Beaches and food", image: "goa" },
  { name: "Jaipur", note: "Forts and culture", image: "jaipur" },
  { name: "Manali", note: "Mountains and adventure", image: "manali" },
];

const steps = ["Tell us your plans", "Get your itinerary", "Save and explore"];

const features = [
  { icon: Sparkles, title: "AI itineraries", text: "Day-by-day plans for your interests." },
  { icon: MapIcon, title: "Interactive maps", text: "See places, food and hotels." },
  { icon: Wallet, title: "Budget dashboard", text: "Track estimated spending." },
  { icon: Bookmark, title: "Saved trips", text: "Return to your plans anytime." },
];

const card = "rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg";
const section = "mx-auto max-w-6xl scroll-mt-20 px-4 py-16";
const heading = "mb-8 text-center text-3xl font-bold";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <section className="bg-gradient-to-br from-blue-600 to-purple-600 px-4 py-24 text-center text-white">
          <h1 className="text-4xl font-bold md:text-6xl">Your Next Adventure Starts Here.</h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-blue-100">
            Share your budget, dates and interests, and get a personalised travel plan.
          </p>
          <form action="/generate-trip" className="mx-auto mt-8 flex max-w-xl gap-2 rounded-2xl bg-white p-2 shadow-xl">
            <input
              name="destination"
              required
              placeholder="Where do you want to go?"
              aria-label="Destination"
              className="min-w-0 flex-1 px-3 text-slate-900 outline-none"
            />
            <button className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold hover:bg-blue-700">
              <Search className="h-4 w-4" /> Search
            </button>
          </form>
        </section>

        <section id="destinations" className={section}>
          <h2 className={heading}>Popular Destinations</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {destinations.map((d) => (
              <Link
                key={d.name}
                href={`/generate-trip?destination=${d.name}`}
                style={{ backgroundImage: `url(/images/${d.image}.jpg), linear-gradient(135deg, #3b82f6, #9333ea)` }}
                className="flex h-64 flex-col justify-end rounded-2xl bg-cover bg-center p-5 text-white shadow-md transition hover:-translate-y-1 hover:shadow-xl"
              >
                <span className="text-2xl font-bold drop-shadow-lg">{d.name}</span>
                <span className="drop-shadow-lg">{d.note}</span>
              </Link>
            ))}
          </div>
        </section>

        <section id="how" className={section}>
          <h2 className={heading}>How It Works</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {steps.map((s, i) => (
              <div key={s} className={card}>
                <p className="text-3xl font-bold text-purple-600">{i + 1}</p>
                <p className="mt-2 font-semibold">{s}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="features" className={section}>
          <h2 className={heading}>Features</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <div key={f.title} className={card}>
                <f.icon className="mb-3 text-blue-600" />
                <h3 className="font-semibold">{f.title}</h3>
                <p className="mt-1 text-sm text-slate-600">{f.text}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}