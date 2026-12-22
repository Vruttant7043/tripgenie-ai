import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import TripForm from "@/components/TripForm";

export default async function GenerateTripPage({
  searchParams,
}: {
  searchParams: Promise<{ destination?: string }>;
}) {
  const { destination = "" } = await searchParams;

  return (
    <>
      <Navbar />
      <main className="mx-auto w-full max-w-3xl px-4 py-12">
        <h1 className="mb-6 text-3xl font-bold">Plan Your Trip</h1>
        <TripForm destination={destination} />
      </main>
      <Footer />
    </>
  );
}