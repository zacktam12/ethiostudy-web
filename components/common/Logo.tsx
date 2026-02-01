export default function Logo({ className = "h-8 w-auto text-primary" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="size-8"
        aria-label="EthioStudy Logo"
      >
        <path d="M12 2L2 7l10 5 10-5-10-5zm0 9l2.5-1.25L12 8.5l-2.5 1.25L12 11zm0 2.5l-5-2.5-5 2.5L12 22l10-8.5-5-2.5-5 2.5z" />
      </svg>
      <span className="text-xl font-bold tracking-tight">EthioStudy</span>
    </div>
  )
}
