type Platform = "Chaturbate" | "BongaCams" | "LiveJasmin";

export default function PlatformLogo({ name }: { name: Platform }) {
  return (
    <span className="platform-logo">
      {/* Local, optimised brand artwork. The adjacent heading identifies the platform. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/logos/${name.toLowerCase()}.webp`} alt={`${name} logo`} width={112} height={34} />
    </span>
  );
}
