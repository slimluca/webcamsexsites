"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { providers, type Feed, type Provider } from "@/lib/live";

type CategoryRoute = { slug: string; tag: string };

export default function LiveDirectory({ category = "", home = false, categoryRoutes = [] }: { category?: string; home?: boolean; categoryRoutes?: CategoryRoute[] }) {
  const router = useRouter();
  const initialGender = category === "men" || category === "boy" ? "men" : category === "couples" || category === "group" ? "couples" : category === "trans" || category === "transgender" ? "trans" : "women";
  const [allowed, setAllowed] = useState(false);
  const [feeds, setFeeds] = useState<Feed[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [provider, setProvider] = useState<Provider | "All">("All");
  const [tag, setTag] = useState("");
  const [search, setSearch] = useState("");
  const [gender, setGender] = useState(initialGender);
  const [roomPage, setRoomPage] = useState(0);
  const pageSize = 24;
  const [page, setPage] = useState(0);

  useEffect(() => {
    const sync = () => {
      try { setAllowed(localStorage.getItem("wss_age_ok") === "1"); }
      catch { setAllowed(false); }
    };
    const frame = requestAnimationFrame(() => {
      sync();
      const query = new URLSearchParams(window.location.search);
      setSearch(query.get("q") ?? "");
      const platform = query.get("platform");
      setProvider(providers.find(item => item.toLowerCase() === platform) ?? "All");
    });
    window.addEventListener("wss-age-confirmed", sync);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("wss-age-confirmed", sync);
    };
  }, [category]);
  useEffect(() => {
    if (!allowed) return;
    const controller = new AbortController();
    const params = new URLSearchParams({ category, page: String(page), gender });
    fetch("/api/live?" + params, { signal: controller.signal })
      .then(response => {
        if (!response.ok) throw new Error("Feed unavailable");
        return response.json();
      })
      .then(data => { setFeeds(data); setFailed(false); })
      .catch(() => { if (!controller.signal.aborted) setFailed(true); });
    return () => controller.abort();
  }, [allowed, category, gender, page]);

  const visibleFeeds = (feeds ?? []).filter(feed => provider === "All" || feed.provider === provider);
  const normalize = (value: string) => value.toLowerCase().trim().replace(/[^a-z0-9]/g, "");
  const matchesGender = (value: string, wanted: string) => normalize(value) === normalize(wanted);
  const matchesCategory = (value: string, wanted: string) => {
    const tag = normalize(value);
    const filter = normalize(wanted);
    return tag === filter || tag.startsWith(filter);
  };
  // Omit rooms carrying youth-coded sexual tags from this adults-only directory.
  const excludedYouthCodedTag = /teen|young|student|school/i;
  const roomGroups = visibleFeeds.map(feed => feed.rooms.filter(room =>
    !room.tags.some(value => excludedYouthCodedTag.test(value)) &&
    (gender === "all" || room.tags.some(value => matchesGender(value, gender))) &&
    (!category || room.tags.some(value => matchesCategory(value, category))) &&
    (!tag || room.tags.includes(tag)) &&
    room.name.toLowerCase().includes(search.trim().toLowerCase()),
  ));
  const rooms = Array.from({ length: Math.max(0, ...roomGroups.map(group => group.length)) }, (_, index) =>
    roomGroups.flatMap(group => group[index] ? [group[index]] : []),
  ).flat();
  const start = roomPage * pageSize;
  const unavailable = visibleFeeds.filter(feed => feed.status === "unavailable");
  const availableTags = [...new Set(visibleFeeds.flatMap(feed => feed.rooms.flatMap(room => room.tags)))].filter(value => !excludedYouthCodedTag.test(value)).sort();
  return (
    <section className="live-panel space-y-4" aria-labelledby="live-title">
      {home ? <h1 id="live-title" className="directory-title">Live Sex Cams Directory</h1> : <h2 id="live-title" className="directory-title">Live directory</h2>}
      <p className="directory-intro">Browse live channels by platform, category or name.</p>
      <div className="platform-tabs" aria-label="Platforms">
        {(["All", ...providers] as const).map(name => (
          <button type="button" key={name} aria-pressed={provider === name} className="live-chip" onClick={() => {
            setProvider(name); setTag(""); setRoomPage(0);
          }}>{name}</button>
        ))}
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <label>Search by name<input className="live-input" type="search" value={search} onChange={event => { setSearch(event.target.value); setRoomPage(0); }} /></label>
        <label>Provider tags<select className="live-input" value={tag} onChange={event => {
          const selectedTag = event.target.value;
          setTag(selectedTag); setRoomPage(0);
          const normalized = normalize(selectedTag);
          const route = categoryRoutes.find(item => normalize(item.tag) === normalized || normalize(item.slug) === normalized);
          if (route) router.push(`/${route.slug}`);
        }}>
          <option value="">All tags</option>
          {availableTags.map(value => <option key={value} value={value}>{value}</option>)}
        </select></label>
        <label>Model gender<select className="live-input" value={gender} onChange={event => { setGender(event.target.value); setRoomPage(0); }}>
          <option value="women">Women (default)</option>
          <option value="men">Men</option>
          <option value="couples">Couples</option>
          <option value="trans">Trans</option>
          <option value="all">All genders</option>
        </select></label>
      </div>
      {!allowed && <p>Confirm your age to load current listings.</p>}
      {allowed && !feeds && !failed && <p role="status">Loading live rooms…</p>}
      {failed && <p role="status">The directory is temporarily unavailable.</p>}
      {unavailable.length > 0 && <p className="text-sm text-muted" role="status">Feed unavailable: {unavailable.map(feed => feed.provider).join(", ")}.</p>}
      {rooms.length > 0 && <p className="text-sm text-muted" aria-live="polite">Showing {start + 1}–{Math.min(start + pageSize, rooms.length)} of {rooms.length.toLocaleString()} matching channels in this batch</p>}
      {feeds && !rooms.length && visibleFeeds.some(feed => feed.status === "ok") && <p>No matching rooms in this batch.</p>}
      <div className="room-grid">
        {!feeds && !failed && Array.from({ length: 6 }, (_, index) => (
          <div className="live-room room-preview" key={index} aria-hidden="true">
            <div className={`room-art room-art-${index}`} />
            <div className="room-preview-caption" />
          </div>
        ))}
        {rooms.slice(start, start + pageSize).map(room => (
          <a key={room.provider + room.url} href={room.url} target="_blank" rel="sponsored noopener noreferrer" className="live-room">
            {room.image && (
              // Provider thumbnail URLs are supplied at runtime.
              // eslint-disable-next-line @next/next/no-img-element
              <img src={room.image} alt="" width={320} height={180} loading="lazy" referrerPolicy="no-referrer" />
            )}
            <span className="block truncate px-3 pt-2 font-semibold">{room.name}</span>
            <span className="room-meta"><span className="room-live-label">● LIVE</span> {room.provider}</span>
          </a>
        ))}
      </div>
      {rooms.length > pageSize && <nav className="flex flex-wrap gap-2" aria-label="Channel results pages">
        <button type="button" className="live-chip disabled:opacity-40" disabled={roomPage === 0} onClick={() => setRoomPage(roomPage - 1)}>Previous channels</button>
        <button type="button" className="live-chip disabled:opacity-40" disabled={start + pageSize >= rooms.length} onClick={() => setRoomPage(roomPage + 1)}>Next channels</button>
      </nav>}
      {feeds?.some(feed => feed.provider === "Chaturbate" && feed.status === "ok") && provider !== "BongaCams" && provider !== "LiveJasmin" && (
        <div className="flex flex-wrap gap-2">
          {page > 0 && <button type="button" className="live-chip" onClick={() => { setFeeds(null); setRoomPage(0); setPage(page - 1); }}>Previous Chaturbate batch</button>}
          {page < 20 && (feeds.find(feed => feed.provider === "Chaturbate")?.rooms.length ?? 0) >= 100 &&
            <button type="button" className="live-chip" onClick={() => { setFeeds(null); setTag(""); setRoomPage(0); setPage(page + 1); }}>Next Chaturbate batch</button>}
        </div>
      )}
    </section>
  );
}
