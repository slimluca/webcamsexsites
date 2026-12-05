"use client";

import { useEffect, useState } from "react";
import { providers, type Feed, type Provider } from "@/lib/live";

export default function LiveDirectory({ category = "", home = false }: { category?: string; home?: boolean }) {
  const [allowed, setAllowed] = useState(false);
  const [feeds, setFeeds] = useState<Feed[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [provider, setProvider] = useState<Provider | "All">("All");
  const [tag, setTag] = useState("");
  const [search, setSearch] = useState("");
  const [limit, setLimit] = useState(6);
  const [page, setPage] = useState(0);

  useEffect(() => {
    const sync = () => {
      try { setAllowed(localStorage.getItem("wss_age_ok") === "1"); }
      catch { setAllowed(false); }
    };
    const frame = requestAnimationFrame(() => {
      sync();
      setSearch(new URLSearchParams(window.location.search).get("q") ?? "");
    });
    window.addEventListener("wss-age-confirmed", sync);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("wss-age-confirmed", sync);
    };
  }, []);
  useEffect(() => {
    if (!allowed) return;
    const controller = new AbortController();
    const params = new URLSearchParams({ category, page: String(page) });
    fetch("/api/live?" + params, { signal: controller.signal })
      .then(response => {
        if (!response.ok) throw new Error("Feed unavailable");
        return response.json();
      })
      .then(data => { setFeeds(data); setFailed(false); })
      .catch(() => { if (!controller.signal.aborted) setFailed(true); });
    return () => controller.abort();
  }, [allowed, category, page]);

  const visibleFeeds = (feeds ?? []).filter(feed => provider === "All" || feed.provider === provider);
  const matches = (value: string, wanted: string) => value.replaceAll(" ", "-") === wanted;
  const rooms = visibleFeeds.flatMap(feed => feed.rooms).filter(room =>
    (!category || room.tags.some(value => matches(value, category))) &&
    (!tag || room.tags.includes(tag)) &&
    room.name.toLowerCase().includes(search.trim().toLowerCase()),
  );
  const availableTags = [...new Set(visibleFeeds.flatMap(feed => feed.rooms.flatMap(room => room.tags)))].sort();
  return (
    <section className="live-panel space-y-4" aria-labelledby="live-title">
      {home ? <h1 id="live-title" className="directory-title">Discover live creators</h1> : <h2 id="live-title" className="directory-title">Live directory</h2>}
      <p className="directory-intro">Browse live channels by platform, category or name.</p>
      <div className="platform-tabs" aria-label="Platforms">
        {(["All", ...providers] as const).map(name => (
          <button type="button" key={name} aria-pressed={provider === name} className="live-chip" onClick={() => {
            setProvider(name); setTag(""); setLimit(6);
          }}>{name}</button>
        ))}
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <label>Search by name<input className="live-input" type="search" value={search} onChange={event => { setSearch(event.target.value); setLimit(6); }} /></label>
        <label>Provider tags<select className="live-input" value={tag} onChange={event => { setTag(event.target.value); setLimit(6); }}>
          <option value="">All tags</option>
          {availableTags.map(value => <option key={value} value={value}>{value}</option>)}
        </select></label>
      </div>
      {!allowed && <p>Confirm your age to load current listings.</p>}
      {allowed && !feeds && !failed && <p role="status">Loading live rooms…</p>}
      {failed && <p role="status">The directory is temporarily unavailable.</p>}
      {visibleFeeds.filter(feed => feed.status === "unavailable").map(feed => (
        <p key={feed.provider} role="status">{feed.provider} is currently unavailable.</p>
      ))}
      {feeds && !rooms.length && visibleFeeds.some(feed => feed.status === "ok") && <p>No matching rooms in this batch.</p>}
      <div className="room-grid">
        {!feeds && !failed && Array.from({ length: 6 }, (_, index) => (
          <div className="live-room room-preview" key={index} aria-hidden="true">
            <div className={`room-art room-art-${index}`} />
            <div className="room-preview-caption" />
          </div>
        ))}
        {rooms.slice(0, limit).map(room => (
          <a key={room.provider + room.url} href={room.url} target="_blank" rel="sponsored noopener noreferrer" className="live-room">
            {room.image && (
              // Provider thumbnail URLs are supplied at runtime.
              // eslint-disable-next-line @next/next/no-img-element
              <img src={room.image} alt="" width={320} height={180} loading="lazy" referrerPolicy="no-referrer" />
            )}
            <span className="block truncate px-3 pt-2 font-semibold">{room.name}</span>
            <span className="room-meta"><b>● LIVE</b> {room.provider}</span>
          </a>
        ))}
      </div>
      {rooms.length > limit && <button type="button" className="live-chip" onClick={() => setLimit(limit + 6)}>Show more</button>}
      {feeds?.some(feed => feed.provider === "Chaturbate" && feed.status === "ok") && provider !== "BongaCams" && provider !== "LiveJasmin" && (
        <div className="flex flex-wrap gap-2">
          {page > 0 && <button type="button" className="live-chip" onClick={() => { setFeeds(null); setPage(page - 1); }}>Previous Chaturbate batch</button>}
          {page < 20 && (feeds.find(feed => feed.provider === "Chaturbate")?.rooms.length ?? 0) >= 100 &&
            <button type="button" className="live-chip" onClick={() => { setFeeds(null); setTag(""); setLimit(6); setPage(page + 1); }}>Next Chaturbate batch</button>}
        </div>
      )}
    </section>
  );
}
