export function Portrait({ className = "h-12 w-12" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} role="img" aria-label="Editorial portrait of Eleanor Davis">
      <defs>
        <linearGradient id="portrait-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#efe7d8" />
          <stop offset="100%" stopColor="#e3d8c4" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" fill="url(#portrait-bg)" />
      <path d="M6 64c2-20 13-25 26-25s24 5 26 25" fill="#7d8a6f" />
      <path d="M23 39c3 4 15 4 18 0" fill="none" stroke="#98a48a" strokeWidth="2" strokeLinecap="round" />
      <path d="M25 35h14v11c-5 5-10 5-14 0Z" fill="#d2a98f" />
      <ellipse cx="32" cy="25.5" rx="13.5" ry="17.5" fill="#e2c0a7" />
      <path d="M18.5 26.5C10 6 28 0.5 39.5 6.5c9 5 11.5 12.5 7 22-2-7.5-5.5-8.5-7.5-17-6 9.5-13.5 1-20.5 15Z" fill="#f2ede4" />
      <path d="M16.5 26.5c-4-10.5-1-20 9.5-23-8.5 7.5-5.5 15-9.5 23Z" fill="#faf6ee" />
      <path d="M25 26.5h4m6 0h4m-10.5 8.5c2.2 2.2 4.8 2.2 7 0" stroke="#8a6c58" strokeWidth="1.35" strokeLinecap="round" fill="none" />
    </svg>
  );
}
