import Link from "next/link";
import { MapPin, Menu } from "lucide-react";

const links = [
  { href: "/#destinations", label: "Destinations" },
  { href: "/#how", label: "How It Works" },
  { href: "/#features", label: "Features" },
  { href: "/my-trips", label: "My Trips" },
  { href: "/generate-trip", label: "Plan a Trip" },
];

export default function Navbar() {
  const items = links.map((l) => (
    <Link key={l.href} href={l.href} className="hover:text-blue-600">
      {l.label}
    </Link>
  ));

  return (
    <header className="sticky top-0 z-10 border-b border-slate-100 bg-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between p-4">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold text-blue-600">
          <MapPin /> TripGenie AI
        </Link>
        <div className="hidden gap-6 text-sm font-medium md:flex">{items}</div>
        <details className="relative md:hidden">
          <summary className="list-none" aria-label="Menu">
            <Menu />
          </summary>
          <div className="absolute right-0 mt-3 flex w-44 flex-col gap-3 rounded-xl bg-white p-4 shadow-lg">
            {items}
          </div>
        </details>
      </nav>
    </header>
  );
}