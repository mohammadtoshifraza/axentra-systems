
export default function BrandLogo({ compact = false }) {
  return (
    <div className="flex items-center gap-3">
      <svg
        viewBox="0 0 64 64"
        width={compact ? 34 : 42}
        height={compact ? 34 : 42}
        fill="none"
        aria-label="Axentra logo"
      >
        <path
          d="M10 53 L32 11 L54 53"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
      </svg>

      {!compact && (
        <span className="text-xl font-medium tracking-[0.28em]">
          AXENTRA
        </span>
      )}
    </div>
  );
}
