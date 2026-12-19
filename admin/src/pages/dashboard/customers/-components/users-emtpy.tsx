export function UsersEmpty() {
  return (
    <div className="flex h-full min-h-96 w-full flex-1 flex-col items-center justify-center gap-6 rounded-xl border border-dashed p-12 text-center">
      <svg
        aria-hidden="true"
        viewBox="0 0 220 130"
        className="h-32 w-56 text-foreground"
        fill="none"
      >
        <rect
          x="46"
          y="14"
          width="128"
          height="52"
          rx="10"
          fill="currentColor"
          fillOpacity="0.03"
          stroke="currentColor"
          strokeOpacity="0.08"
        />
        <rect
          x="32"
          y="30"
          width="156"
          height="56"
          rx="10"
          fill="currentColor"
          fillOpacity="0.04"
          stroke="currentColor"
          strokeOpacity="0.12"
        />
        <rect
          x="18"
          y="46"
          width="184"
          height="64"
          rx="12"
          fill="var(--background)"
          stroke="currentColor"
          strokeOpacity="0.2"
        />
        <circle
          cx="52"
          cy="78"
          r="14"
          fill="currentColor"
          fillOpacity="0.1"
        />
        <circle cx="52" cy="74" r="4.5" fill="currentColor" fillOpacity="0.25" />
        <path
          d="M43 87c1.5-5 5-7 9-7s7.5 2 9 7"
          stroke="currentColor"
          strokeOpacity="0.25"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <rect
          x="76"
          y="68"
          width="82"
          height="7"
          rx="3.5"
          fill="currentColor"
          fillOpacity="0.18"
        />
        <rect
          x="76"
          y="82"
          width="52"
          height="6"
          rx="3"
          fill="currentColor"
          fillOpacity="0.1"
        />
      </svg>

      <div className="max-w-sm space-y-2">
        <h3 className="text-sm font-semibold text-foreground">
          No customers yet
        </h3>
        <p className="text-sm text-muted-foreground">
          When someone creates an account, they will show up here.
        </p>
      </div>
    </div>
  )
}
