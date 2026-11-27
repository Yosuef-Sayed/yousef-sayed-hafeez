"use client";

import { useCallback, useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import type { Dictionary } from "@/i18n/dictionary";

type Now = { t: number; feels: number; hum: number; wind: number; code: number; time: string };

const CAIRO = { lat: 30.0444, lon: 31.2357 };

function codeKey(c: number): keyof Dictionary["demos"]["weather"]["codes"] {
  if (c === 0) return "clear";
  if (c <= 3) return "cloudy";
  if (c === 45 || c === 48) return "fog";
  if (c >= 51 && c <= 57) return "drizzle";
  if ((c >= 61 && c <= 67) || (c >= 80 && c <= 82)) return "rain";
  if ((c >= 71 && c <= 77) || c === 85 || c === 86) return "snow";
  return "storm";
}

/** Live card that calls Open-Meteo — the same free API Feather is built on. */
export default function WeatherDemo({ labels, locale }: { labels: Dictionary["demos"]["weather"]; locale: string }) {
  const [now, setNow] = useState<Now | null>(null);
  const [place, setPlace] = useState(labels.city);
  const [state, setState] = useState<"loading" | "ready" | "error" | "locating">("loading");
  const [note, setNote] = useState("");

  const load = useCallback(async (lat: number, lon: number) => {
    setState("loading");
    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat.toFixed(3)}&longitude=${lon.toFixed(3)}&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code&timezone=auto`;
      const res = await fetch(url);
      if (!res.ok) throw new Error(String(res.status));
      const j = await res.json();
      const c = j.current;
      setNow({ t: c.temperature_2m, feels: c.apparent_temperature, hum: c.relative_humidity_2m, wind: c.wind_speed_10m, code: c.weather_code, time: c.time });
      setState("ready");
    } catch {
      setState("error");
    }
  }, []);

  useEffect(() => {
    const id = requestAnimationFrame(() => load(CAIRO.lat, CAIRO.lon));
    return () => cancelAnimationFrame(id);
  }, [load]);

  const useMine = () => {
    if (!navigator.geolocation) return setNote(labels.denied);
    setState("locating");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setPlace(labels.mine);
        setNote("");
        load(pos.coords.latitude, pos.coords.longitude);
      },
      () => {
        setNote(labels.denied);
        setPlace(labels.city);
        load(CAIRO.lat, CAIRO.lon);
      },
      { timeout: 8000, maximumAge: 600000 },
    );
  };

  const fmt = (n: number) => new Intl.NumberFormat(locale === "ar" ? "ar-EG-u-nu-latn" : "en", { maximumFractionDigits: 0 }).format(n);

  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#1d3f8f] via-[#24508f] to-[#0e1f44] p-7 text-white shadow-[var(--shadow-lift)] md:p-9">
      <div className="pointer-events-none absolute -end-16 -top-16 size-64 rounded-full bg-white/10 blur-2xl" />
      <div className="relative flex items-start justify-between gap-4">
        <div>
          <p className="flex items-center gap-2 text-sm text-white/80">
            <Icon name="pin" size={16} /> {place}
          </p>
          <p className="mt-3 font-display text-[clamp(3.5rem,8vw,5.5rem)] font-light leading-none tabular" dir="ltr">
            {now ? `${fmt(now.t)}°` : "—"}
          </p>
          <p className="mt-2 text-lg" aria-live="polite">
            {state === "error" ? labels.error : state === "loading" || state === "locating" ? (state === "locating" ? labels.locating : "…") : now ? labels.codes[codeKey(now.code)] : ""}
          </p>
        </div>
        <button type="button" onClick={useMine} className="flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-sm hover:bg-white/10" disabled={state === "locating"}>
          <Icon name="pin" size={15} />
          {labels.useMine}
        </button>
      </div>
      <dl className="relative mt-8 grid grid-cols-3 gap-3 text-sm">
        {[
          [labels.feels, now ? `${fmt(now.feels)}°C` : "—"],
          [labels.humidity, now ? `${fmt(now.hum)}%` : "—"],
          [labels.wind, now ? `${fmt(now.wind)} km/h` : "—"],
        ].map(([k, v]) => (
          <div key={k} className="rounded-2xl bg-white/10 p-3 backdrop-blur">
            <dt className="text-white/70">{k}</dt>
            <dd className="mt-1 text-lg font-medium tabular" dir="ltr">{v}</dd>
          </div>
        ))}
      </dl>
      {note ? <p className="relative mt-4 text-sm text-white/80">{note}</p> : null}
      <p className="relative mt-5 text-xs text-white/60">
        <a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer" className="underline-offset-2 hover:underline">{labels.source}</a>
        {now ? <span dir="ltr"> · {now.time.replace("T", " ")}</span> : null}
      </p>
    </div>
  );
}
