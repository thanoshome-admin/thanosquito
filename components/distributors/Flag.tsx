import type { Language } from "./site-data";

export function Flag({ language }: { language: Language }) {
  const common = { width: 20, height: 14, viewBox: "0 0 20 14", focusable: false as const };

  switch (language) {
    case "en":
      return <svg {...common}><rect width="20" height="14" fill="#012169"/><path d="M0 0L20 14ZM20 0L0 14Z" stroke="#fff" strokeWidth="2.8"/><path d="M0 0L20 14ZM20 0L0 14Z" stroke="#C8102E" strokeWidth="1.15"/><path d="M10 0V14M0 7H20" stroke="#fff" strokeWidth="4.4"/><path d="M10 0V14M0 7H20" stroke="#C8102E" strokeWidth="2.2"/></svg>;
    case "de":
      return <svg {...common}><rect width="20" height="14" fill="#FFCE00"/><rect width="20" height="4.7" fill="#000"/><rect y="4.7" width="20" height="4.7" fill="#DD0000"/></svg>;
    case "fr":
      return <svg {...common}><rect width="6.7" height="14" fill="#0055A4"/><rect x="6.7" width="6.6" height="14" fill="#fff"/><rect x="13.3" width="6.7" height="14" fill="#EF4135"/></svg>;
    case "es":
      return <svg {...common}><rect width="20" height="14" fill="#F1BF00"/><rect width="20" height="3.5" fill="#AA151B"/><rect y="10.5" width="20" height="3.5" fill="#AA151B"/><path d="M4.2 5.2h4.4v4c0 1.4-1 2.6-2.2 3.1-1.3-.5-2.2-1.7-2.2-3.1z" fill="#AA151B" stroke="#F1BF00" strokeWidth=".6"/></svg>;
    case "nl":
      return <svg {...common}><rect width="20" height="14" fill="#21468B"/><rect width="20" height="4.7" fill="#AE1C28"/><rect y="4.7" width="20" height="4.6" fill="#fff"/></svg>;
    case "pl":
      return <svg {...common}><rect width="20" height="7" fill="#fff"/><rect y="7" width="20" height="7" fill="#DC143C"/></svg>;
    case "sv":
      return <svg {...common}><rect width="20" height="14" fill="#006AA7"/><rect x="6" width="3" height="14" fill="#FECC02"/><rect y="5.5" width="20" height="3" fill="#FECC02"/></svg>;
    case "no":
      return <svg {...common}><rect width="20" height="14" fill="#BA0C2F"/><rect x="5" width="4" height="14" fill="#fff"/><rect y="5" width="20" height="4" fill="#fff"/><rect x="6" width="2" height="14" fill="#00205B"/><rect y="6" width="20" height="2" fill="#00205B"/></svg>;
    case "da":
      return <svg {...common}><rect width="20" height="14" fill="#C8102E"/><rect x="6" width="3" height="14" fill="#fff"/><rect y="5.5" width="20" height="3" fill="#fff"/></svg>;
  }
}
