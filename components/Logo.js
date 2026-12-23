/** WEBSRC logo: one circuit line that draws a W and ends in a node. Takes the text colour around it. */
export default function Logo({ className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 font-extrabold leading-none tracking-[-0.04em] [font-stretch:125%] ${className}`}>
      <svg viewBox="0 0 68 47" className="h-[1.15em] w-auto" fill="none" aria-hidden="true">
        <path d="M7 4V27L20 40L33 27L46 40L59 27V17" stroke="currentColor" strokeWidth="9" />
        <circle cx="59" cy="10" r="6.5" fill="#22d0f2" stroke="currentColor" strokeWidth="5" />
      </svg>
      WEBSRC
    </span>
  );
}
