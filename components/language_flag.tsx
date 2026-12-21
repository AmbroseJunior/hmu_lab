export default function LanguageFlag({ locale }: { locale: "en" | "el" }) {
  return (
    <svg viewBox="0 0 27 18" className="h-3.5 w-[21px]" aria-hidden="true">
      {locale === "el" ? (
        <>
          <path fill="#0d5eaf" d="M0 0h27v18H0z" />
          <path stroke="#fff" strokeWidth="2" d="M5 0v10M0 5h10M10 3h17M10 7h17M0 11h27M0 15h27" />
        </>
      ) : (
        <>
          <path fill="#012169" d="M0 0h27v18H0z" />
          <path stroke="#fff" strokeWidth="3.6" d="M0 0l27 18M27 0L0 18" />
          <path stroke="#c8102e" strokeWidth="1.4" d="M0 0l27 18M27 0L0 18" />
          <path stroke="#fff" strokeWidth="6" d="M13.5 0v18M0 9h27" />
          <path stroke="#c8102e" strokeWidth="3.6" d="M13.5 0v18M0 9h27" />
        </>
      )}
    </svg>
  );
}
