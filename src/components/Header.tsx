import Link from "next/link";

export default function Header() {
  return (
    <header className="glass-top">
      <Link className="glass-brand" href="/" aria-label="Webcam Sex Sites home">
        <svg className="brand-mark" viewBox="0 0 56 56" aria-hidden="true">
          <defs>
            <linearGradient id="brand-shell" x1="8" y1="5" x2="48" y2="52" gradientUnits="userSpaceOnUse">
              <stop stopColor="#B5FBFF" />
              <stop offset=".48" stopColor="#38C8FF" />
              <stop offset="1" stopColor="#0873D1" />
            </linearGradient>
            <linearGradient id="brand-lens" x1="18" y1="15" x2="40" y2="43" gradientUnits="userSpaceOnUse">
              <stop stopColor="#E8FFFF" />
              <stop offset=".4" stopColor="#53E1FF" />
              <stop offset="1" stopColor="#1786F7" />
            </linearGradient>
          </defs>
          <path d="M28 3.5 49.5 15.9v24.2L28 52.5 6.5 40.1V15.9L28 3.5Z" fill="#05234E" stroke="url(#brand-shell)" strokeWidth="2.5" />
          <path d="M28 8.5 45 18.3v19.4L28 47.5 11 37.7V18.3L28 8.5Z" fill="url(#brand-shell)" fillOpacity=".18" stroke="#A6F5FF" strokeOpacity=".42" />
          <circle cx="27" cy="28" r="12.5" fill="#072B5E" stroke="url(#brand-lens)" strokeWidth="2.5" />
          <circle cx="27" cy="28" r="7.6" fill="url(#brand-lens)" />
          <path d="m25 22.5 8.8 5.1-8.8 5.1V22.5Z" fill="#062958" />
          <path d="m18 15 4.8-2.8" stroke="white" strokeOpacity=".8" strokeWidth="2" strokeLinecap="round" />
          <circle cx="42" cy="14" r="2" fill="#B9FCFF" />
        </svg>
        <span className="brand-wordmark"><span>Webcam Sex</span><span className="brand-wordmark-accent">Sites</span></span>
      </Link>
      <form action="/cams" role="search" className="glass-search">
        <input type="search" name="q" aria-label="Search live channels" placeholder="Search live channels…" required />
        <button type="submit" aria-label="Submit search">⌕</button>
      </form>
      <nav className="header-actions" aria-label="Quick links">
        <Link className="live-chip" href="/cams">Categories</Link>
        <Link className="live-chip header-model-link" href="/become-a-model">Become a model</Link>
      </nav>
    </header>
  );
}
