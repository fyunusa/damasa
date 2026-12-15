export default function Icon({ name, className = "" }) {
  const shared = {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  if (name === "book") {
    return (
      <svg {...shared}>
        <path d="M12 7v14m0-14C9.5 4.8 6.5 4 3 4v14c3.5 0 6.5.8 9 3m0-14c2.5-2.2 5.5-3 9-3v14c-3.5 0-6.5.8-9 3" />
      </svg>
    );
  }
  if (name === "sound") {
    return (
      <svg {...shared}>
        <path d="M11 5 6 9H3v6h3l5 4V5Z" />
        <path d="M15.5 8.5a5 5 0 0 1 0 7m3-10a9 9 0 0 1 0 13" />
      </svg>
    );
  }
  if (name === "spark") {
    return (
      <svg {...shared}>
        <path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" />
        <path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z" />
      </svg>
    );
  }
  if (name === "letters") {
    return (
      <svg {...shared}>
        <path d="M4 19 9 5l5 14M6 14h6m2-4c1.1-1 2.2-1.5 3.5-1.5A2.5 2.5 0 0 1 20 11v8h-2v-1.5c-.6 1-1.6 1.5-3 1.5a2.5 2.5 0 0 1 0-5h3" />
      </svg>
    );
  }
  if (name === "check") {
    return (
      <svg {...shared}>
        <path d="m5 12 4 4L19 6" />
      </svg>
    );
  }
  if (name === "facebook") {
    return (
      <svg {...shared} fill="currentColor" stroke="none">
        <path d="M13.4 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.2v3h2.8v8h3.4Z" />
      </svg>
    );
  }
  if (name === "youtube") {
    return (
      <svg {...shared}>
        <rect x="3" y="5.5" width="18" height="13" rx="4" />
        <path d="m10 9 5 3.1-5 3.1V9Z" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (name === "instagram") {
    return (
      <svg {...shared}>
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.8" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (name === "tiktok") {
    return (
      <svg {...shared}>
        <path d="M14 4v10.2a3.5 3.5 0 1 1-3-3.45" />
        <path d="M14 4c.5 2.3 2 3.8 4.5 4.2" />
      </svg>
    );
  }
  if (name === "x") {
    return (
      <svg {...shared} fill="currentColor" stroke="none">
        <path d="M18.9 2h3.3L15 10.7 23.5 22h-6.7l-5.3-7L5.4 22H2.1l7.7-8.8L1.7 2h6.9l4.8 6.4L18.9 2Zm-1.2 18h1.8L7.6 3.9H5.7L17.7 20Z" />
      </svg>
    );
  }
  return (
    <svg {...shared}>
      <path d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  );
}

