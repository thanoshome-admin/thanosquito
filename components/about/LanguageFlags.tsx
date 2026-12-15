export type LanguageCode = "en" | "de" | "fr" | "es" | "nl" | "pl" | "sv" | "no" | "da";

export function LanguageFlag({ code }: { code: LanguageCode }) {
  const content = {
    en: (
      <>
        <rect width="20" height="14" fill="#012169" />
        <path d="M0 0L20 14ZM20 0L0 14Z" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="square" />
        <path d="M0 0L20 14ZM20 0L0 14Z" stroke="#C8102E" strokeWidth="1.15" strokeLinecap="square" />
        <path d="M10 0V14M0 7H20" stroke="#FFFFFF" strokeWidth="4.4" />
        <path d="M10 0V14M0 7H20" stroke="#C8102E" strokeWidth="2.2" />
      </>
    ),
    de: (
      <>
        <rect width="20" height="14" fill="#FFCE00" />
        <rect width="20" height="4.7" fill="#000000" />
        <rect y="4.7" width="20" height="4.7" fill="#DD0000" />
      </>
    ),
    fr: (
      <>
        <rect width="6.7" height="14" fill="#0055A4" />
        <rect x="6.7" width="6.6" height="14" fill="#FFFFFF" />
        <rect x="13.3" width="6.7" height="14" fill="#EF4135" />
      </>
    ),
    es: (
      <>
        <rect width="20" height="14" fill="#F1BF00" />
        <rect width="20" height="3.5" fill="#AA151B" />
        <rect y="10.5" width="20" height="3.5" fill="#AA151B" />
        <g transform="translate(4.2 5.2) scale(.62)">
          <path d="M0 0h7v6.5c0 2.1-1.5 3.7-3.5 4.4C1.5 10.2 0 8.6 0 6.5z" fill="#F1BF00" stroke="#AA151B" strokeWidth="1" />
          <path d="M1 1h5v5.4c0 1.4-1 2.5-2.5 3-1.5-.5-2.5-1.6-2.5-3z" fill="#AA151B" opacity=".92" />
          <circle cx="3.5" cy="4.1" r="1.05" fill="#F1BF00" />
          <path d="M3.5 1.4l.7 1h-1.4z" fill="#F1BF00" />
        </g>
      </>
    ),
    nl: (
      <>
        <rect width="20" height="14" fill="#21468B" />
        <rect width="20" height="4.7" fill="#AE1C28" />
        <rect y="4.7" width="20" height="4.6" fill="#FFFFFF" />
      </>
    ),
    pl: (
      <>
        <rect width="20" height="7" fill="#FFFFFF" />
        <rect y="7" width="20" height="7" fill="#DC143C" />
      </>
    ),
    sv: (
      <>
        <rect width="20" height="14" fill="#006AA7" />
        <rect x="6" width="3" height="14" fill="#FECC02" />
        <rect y="5.5" width="20" height="3" fill="#FECC02" />
      </>
    ),
    no: (
      <>
        <rect width="20" height="14" fill="#BA0C2F" />
        <rect x="5" width="4" height="14" fill="#FFFFFF" />
        <rect y="5" width="20" height="4" fill="#FFFFFF" />
        <rect x="6" width="2" height="14" fill="#00205B" />
        <rect y="6" width="20" height="2" fill="#00205B" />
      </>
    ),
    da: (
      <>
        <rect width="20" height="14" fill="#C8102E" />
        <rect x="6" width="3" height="14" fill="#FFFFFF" />
        <rect y="5.5" width="20" height="3" fill="#FFFFFF" />
      </>
    ),
  }[code];

  return (
    <span className="lang-flag" aria-hidden="true">
      <svg width="20" height="14" viewBox="0 0 20 14" focusable="false">{content}</svg>
    </span>
  );
}
