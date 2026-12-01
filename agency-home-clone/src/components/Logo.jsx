/** Geometric stylised "8": two stacked rings (smaller on top). */
export default function Logo({ className = "h-14 w-auto" }) {
  return (
    <svg
      viewBox="0 0 64 112"
      fill="none"
      stroke="currentColor"
      strokeWidth="7"
      className={className}
      role="img"
      aria-label="Agency logo"
    >
      <circle cx="32" cy="27" r="20" />
      <circle cx="32" cy="76" r="29" />
    </svg>
  );
}
