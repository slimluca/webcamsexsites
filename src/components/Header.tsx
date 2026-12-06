import Link from "next/link";

export default function Header() {
  return (
    <header className="glass-top">
      <Link className="glass-brand" href="/"><span aria-hidden="true">▷</span> Webcam Sex Sites</Link>
      <form action="/cams" role="search" className="glass-search">
        <input type="search" name="q" aria-label="Search live channels" placeholder="Search live channels…" required />
        <button type="submit" aria-label="Submit search">⌕</button>
      </form>
      <Link className="live-chip" href="/cams">Categories</Link>
    </header>
  );
}
