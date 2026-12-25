const paths = {
  sea: (
    <>
      <path d="M2 9c2.2 0 2.2 1.6 4.4 1.6S8.6 9 10.8 9s2.2 1.6 4.4 1.6S17.4 9 19.6 9" />
      <path d="M2 14c2.2 0 2.2 1.6 4.4 1.6S8.6 14 10.8 14s2.2 1.6 4.4 1.6S17.4 14 19.6 14" />
      <path d="M2 19c2.2 0 2.2 1.6 4.4 1.6S8.6 19 10.8 19s2.2 1.6 4.4 1.6S17.4 19 19.6 19" />
    </>
  ),
  pool: (
    <>
      <rect x="2.5" y="4" width="19" height="16" rx="1.5" />
      <path d="M2.5 12c2 0 2 1.4 4 1.4S8.5 12 10.5 12s2 1.4 4 1.4S16.5 12 18.5 12s2 1.4 3 1.4" />
      <path d="M2.5 17c2 0 2 1.4 4 1.4S8.5 17 10.5 17s2 1.4 4 1.4S16.5 17 18.5 17s2 1.4 3 1.4" />
    </>
  ),
  lift: (
    <>
      <rect x="5" y="2.5" width="14" height="19" rx="1.5" />
      <path d="M12 6.5v5M12 6.5l-2 2M12 6.5l2 2" />
      <path d="M12 17.5v-5M12 17.5l-2-2M12 17.5l2-2" />
    </>
  ),
  road: (
    <>
      <path d="M6 21 9 3M18 21 15 3" />
      <path d="M12 5v3M12 11v3M12 17v2" />
    </>
  ),
  hospital: (
    <>
      <rect x="3" y="4" width="18" height="17" rx="1.5" />
      <path d="M12 9v7M8.5 12.5h7" />
    </>
  ),
  bank: (
    <>
      <path d="M3 9.5 12 4l9 5.5" />
      <path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8" />
      <path d="M3 21h18" />
    </>
  ),
  shop: (
    <>
      <path d="M4 8h16l-1 12H5L4 8Z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </>
  ),
  services: (
    <>
      <circle cx="7" cy="7" r="2.2" />
      <circle cx="17" cy="7" r="2.2" />
      <circle cx="7" cy="17" r="2.2" />
      <circle cx="17" cy="17" r="2.2" />
    </>
  ),
  value: (
    <>
      <path d="M20 12.5 12.5 20 3 10.5V3h7.5L20 12.5Z" />
      <circle cx="7.5" cy="7.5" r="1.3" />
    </>
  ),
  promenade: (
    <>
      <path d="M12 21V9" />
      <path d="M12 9c-3.5 0-5-2.5-4.5-5 3 0 4.5 2 4.5 5Z" />
      <path d="M12 9c3.5 0 5-2.5 4.5-5-3 0-4.5 2-4.5 5Z" />
      <path d="M4 21h16" />
    </>
  ),
  airport: (
    <>
      <path d="M10.5 3.5 13 3l1 7 6 3.5v2L14 14l-.5 5 2 1.5V22l-3.5-1-3.5 1v-1.5l2-1.5L10 14l-6 1.5v-2L10 10l.5-6.5Z" />
    </>
  ),
  consulate: (
    <>
      <path d="M6 21V3" />
      <path d="M6 4h11l-2 3.5L17 11H6" />
      <path d="M3 21h9" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.4" />
    </>
  ),
  phone: (
    <>
      <path d="M6.5 3.5h3l1.5 4-2 1.5a11 11 0 0 0 5 5l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7 2 2 0 0 1 6.5 3.5Z" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M20 11.6a8 8 0 0 1-11.9 7L4 20l1.5-4A8 8 0 1 1 20 11.6Z" />
      <path d="M9 9.2c.2-.6.6-.6 1-.6s.5.4.7 1c.2.5-.5.7-.6 1.1 0 .5 1.4 2 2 2.2.5.2.7-.4 1.1-.5.4 0 1 .4 1.1.8.1.4 0 .9-.6 1.1-1.4.5-3.4-.4-4.5-1.5-1-1-1.7-2.6-1.2-3.6Z" />
    </>
  ),
  arrow: <path d="M4 12h15M13 6l6 6-6 6" />,
  zoom: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="M16 16l4.5 4.5M8.5 11h5M11 8.5v5" />
    </>
  ),
  check: <path d="M4 12.5 9 17.5 20 6.5" />,
  ruler: (
    <>
      <rect x="2.5" y="8" width="19" height="8" rx="1" />
      <path d="M7 8v3M11 8v4M15 8v3M19 8v4" />
    </>
  ),
  key: (
    <>
      <circle cx="8" cy="8" r="4" />
      <path d="M11 11l9 9M17 17l-2 2M20 20l-2 2" />
    </>
  ),
  cash: (
    <>
      <rect x="2.5" y="6" width="19" height="12" rx="1.5" />
      <circle cx="12" cy="12" r="2.6" />
      <path d="M6 9v6M18 9v6" />
    </>
  ),
  building: (
    <>
      <path d="M4 21V6l8-3 8 3v15" />
      <path d="M4 21h16M9 10h2M13 10h2M9 14h2M13 14h2M9 18h2M13 18h2" />
    </>
  ),
  layers: (
    <>
      <path d="M12 3 3 8l9 5 9-5-9-5Z" />
      <path d="M3 13l9 5 9-5" />
    </>
  ),
};

export default function Icon({ name, size = 18, strokeWidth = 1.3, className }) {
  const d = paths[name] || paths.pin;
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {d}
    </svg>
  );
}
