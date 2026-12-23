"use client";

import { useEffect, useState } from "react";
import { AdvancedMarker, APIProvider, InfoWindow, Map, Pin } from "@vis.gl/react-google-maps";

type Place = {
  id: string;
  category: "Attraction" | "Restaurant" | "Hotel";
  name: string;
  address: string;
  position: { lat: number; lng: number };
};

const colors = { Attraction: "#2563eb", Restaurant: "#ea580c", Hotel: "#9333ea" };
const box = "rounded-2xl border border-slate-100 p-5 shadow-sm";

export default function PlacesMap({ destination }: { destination: string }) {
  const [data, setData] = useState<{ demo?: boolean; places?: Place[]; error?: string }>();
  const [selected, setSelected] = useState<Place | null>(null);

  useEffect(() => {
    fetch(`/api/places?destination=${encodeURIComponent(destination)}`)
      .then((res) => res.json())
      .then(setData)
      .catch(() => setData({ error: "Could not load places" }));
  }, [destination]);

  if (!data) return <p className={box}>Loading map...</p>;
  if (data.error) return <p className={box}>{data.error}</p>;
  if (data.demo || !data.places?.length) {
    return (
      <p className={box}>
        {data.demo ? "DEMO MODE: add Google keys to see real places on a map." : "No places found."}
      </p>
    );
  }

  return (
    <div className={box}>
      <p className="mb-3 text-sm">Blue: attractions. Orange: restaurants. Purple: hotels.</p>
      <div className="h-96">
        <APIProvider apiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY!}>
          <Map mapId="DEMO_MAP_ID" defaultCenter={data.places[0].position} defaultZoom={11}>
            {data.places.map((p) => (
              <AdvancedMarker key={p.id} position={p.position} onClick={() => setSelected(p)}>
                <Pin background={colors[p.category]} borderColor="#fff" glyphColor="#fff" />
              </AdvancedMarker>
            ))}
            {selected && (
              <InfoWindow position={selected.position} onCloseClick={() => setSelected(null)}>
                <b>{selected.name}</b>
                <p>{selected.address}</p>
              </InfoWindow>
            )}
          </Map>
        </APIProvider>
      </div>
    </div>
  );
}   