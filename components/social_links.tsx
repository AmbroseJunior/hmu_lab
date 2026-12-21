const networks = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/profile.php?id=100093108156443",
    color: "bg-[#3b5998]",
    icon: (
      <path
        fill="currentColor"
        d="M13.5 21v-8h2.7l.4-3.2h-3.1V7.8c0-.9.3-1.5 1.6-1.5h1.6V3.4c-.3 0-1.2-.1-2.3-.1-2.4 0-4 1.4-4 4.1v2.4H7.7V13h2.7v8z"
      />
    ),
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/nds_hmu/",
    color: "bg-[#d6306f]",
    icon: (
      <g fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="4" y="4" width="16" height="16" rx="4.5" />
        <circle cx="12" cy="12" r="3.6" />
        <path strokeLinecap="round" d="M16.6 7.4h.01" />
      </g>
    ),
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/channel/UC9mTr_9x3X2cooma8wJGYIw",
    color: "bg-[#a82400]",
    icon: (
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M5.5 5.5h13A3 3 0 0121.500 8.500v7a3 3 0 01-3 3h-13a3 3 0 01-3-3v-7a3 3 0 013-3zM10 8.800v6.400l5.500-3.200z"
      />
    ),
  },
];

export default function SocialLinks({ label }: { label: string }) {
  return (
    <ul className="flex gap-2">
      {networks.map(({ name, href, color, icon }) => (
        <li key={name}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${label} ${name}`}
            title={`${label} ${name}`}
            className={`block rounded p-1.5 hover:opacity-80 ${color}`}
          >
            <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
              {icon}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
