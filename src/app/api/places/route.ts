export async function GET(request: Request) {
  const destination = new URL(request.url).searchParams.get("destination")?.trim();
  if (!destination || destination.length > 100) {
    return Response.json({ error: "Invalid destination" }, { status: 400 });
  }

  const key = process.env.GOOGLE_PLACES_API_KEY;
  if (!key || !process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY) {
    return Response.json({ demo: true, places: [] });
  }

  try {
    const groups = await Promise.all(
      ["Attraction", "Restaurant", "Hotel"].map(async (category) => {
        const res = await fetch("https://places.googleapis.com/v1/places:searchText", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-Goog-Api-Key": key,
            "X-Goog-FieldMask": "places.id,places.displayName,places.formattedAddress,places.location",
          },
          body: JSON.stringify({ textQuery: `${category}s in ${destination}`, pageSize: 5 }),
        });
        if (!res.ok) throw new Error(await res.text());
        const data = await res.json();
        return (data.places ?? []).map((p: any) => ({
          id: p.id,
          category,
          name: p.displayName.text,
          address: p.formattedAddress,
          position: { lat: p.location.latitude, lng: p.location.longitude },
        }));
      })
    );
    return Response.json({ demo: false, places: groups.flat() });
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Could not load places" }, { status: 502 });
  }
}