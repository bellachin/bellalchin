// Crescent moon mark used for the logo.
export default function MoonMark({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" className="moon-mark">
      <circle cx="16" cy="16" r="12" fill="var(--gold)" />
      <circle cx="21.5" cy="11.5" r="10.5" fill="var(--night)" />
    </svg>
  );
}
