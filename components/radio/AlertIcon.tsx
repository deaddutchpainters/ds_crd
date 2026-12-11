/**
 * icon/alert from the Figma library, exported as SVG. Fixed: Radio's error icon can't be
 * swapped (I1). Decorative, so hidden from assistive technology (A4).
 */
export function AlertIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M10.27 4.25L2.82001 17.25C2.64456 17.5539 2.55215 17.8986 2.55206 18.2495C2.55197 18.6004 2.64421 18.9451 2.8195 19.2491C2.99479 19.5531 3.24698 19.8056 3.55073 19.9813C3.85448 20.157 4.19911 20.2496 4.55001 20.25H19.45C19.8009 20.2496 20.1455 20.157 20.4493 19.9813C20.753 19.8056 21.0052 19.5531 21.1805 19.2491C21.3558 18.9451 21.4481 18.6004 21.448 18.2495C21.4479 17.8986 21.3555 17.5539 21.18 17.25L13.73 4.25C13.5542 3.94692 13.3019 3.69535 12.9982 3.52047C12.6946 3.34559 12.3504 3.25354 12 3.25354C11.6496 3.25354 11.3054 3.34559 11.0018 3.52047C10.6982 3.69535 10.4458 3.94692 10.27 4.25Z" />
      <path d="M12 9.5V13.5" />
      <path d="M12 17H12.01" />
    </svg>
  );
}
