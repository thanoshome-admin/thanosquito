import type { SVGProps } from "react";
import type { LanguageCode } from "../../data/navigation";

type IconProps = SVGProps<SVGSVGElement>;

const baseProps: IconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  focusable: "false",
};

export function ArrowRightIcon(props: IconProps) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export function ArrowUpRightIcon(props: IconProps) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M7 17 17 7" />
      <path d="M9 7h8v8" />
    </svg>
  );
}

export function HandshakeIcon(props: IconProps) {
  return (
    <svg {...baseProps} strokeWidth={1.6} {...props}>
      <path d="M11 17l2 2a1.5 1.5 0 0 0 2.5-1.5L13 15" />
      <path d="M14 14l2.5 2.5a1.5 1.5 0 0 0 2-2.24L15 10.6a3 3 0 0 0-4.2-.24l-.7.66a1.5 1.5 0 0 1-2-2.24L10.8 6.2a4.5 4.5 0 0 1 6.3-.36l.5.4a1.5 1.5 0 0 0 1.8.16L21 4" />
      <path d="m21 3 1 11h-2" />
      <path d="M3 3 2 14h6.5" />
      <path d="M3 4h7" />
      <path d="M7.5 8.5l2 2" />
    </svg>
  );
}

export function MessageIcon(props: IconProps) {
  return (
    <svg {...baseProps} strokeWidth={1.6} {...props}>
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      <path d="M8 9h8" />
      <path d="M8 13h5" />
    </svg>
  );
}

export function GlobeIcon(props: IconProps) {
  return (
    <svg {...baseProps} strokeWidth={1.6} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3a13.5 13.5 0 0 1 0 18" />
      <path d="M12 3a13.5 13.5 0 0 0 0 18" />
    </svg>
  );
}

const flagProps: IconProps = {
  width: 20,
  height: 14,
  viewBox: "0 0 20 14",
  "aria-hidden": true,
  focusable: "false",
};

export function FlagIcon({ code }: { code: LanguageCode }) {
  switch (code) {
    case "en":
      return (
        <svg {...flagProps}>
          <rect width="20" height="14" fill="#012169" />
          <path d="M0 0L20 14ZM20 0L0 14Z" stroke="#FFFFFF" strokeWidth="2.8" />
          <path d="M0 0L20 14ZM20 0L0 14Z" stroke="#C8102E" strokeWidth="1.15" />
          <path d="M10 0V14M0 7H20" stroke="#FFFFFF" strokeWidth="4.4" />
          <path d="M10 0V14M0 7H20" stroke="#C8102E" strokeWidth="2.2" />
        </svg>
      );
    case "de":
      return (
        <svg {...flagProps}>
          <rect width="20" height="14" fill="#FFCE00" />
          <rect width="20" height="4.7" fill="#000000" />
          <rect y="4.7" width="20" height="4.7" fill="#DD0000" />
        </svg>
      );
    case "fr":
      return (
        <svg {...flagProps}>
          <rect width="6.7" height="14" fill="#0055A4" />
          <rect x="6.7" width="6.6" height="14" fill="#FFFFFF" />
          <rect x="13.3" width="6.7" height="14" fill="#EF4135" />
        </svg>
      );
    case "es":
      return (
        <svg {...flagProps}>
          <rect width="20" height="14" fill="#F1BF00" />
          <rect width="20" height="3.5" fill="#AA151B" />
          <rect y="10.5" width="20" height="3.5" fill="#AA151B" />
          <g transform="translate(4.2 5.2) scale(.62)">
            <path d="M0 0h7v6.5c0 2.1-1.5 3.7-3.5 4.4C1.5 10.2 0 8.6 0 6.5z" fill="#F1BF00" stroke="#AA151B" strokeWidth="1" />
            <path d="M1 1h5v5.4c0 1.4-1 2.5-2.5 3-1.5-.5-2.5-1.6-2.5-3z" fill="#AA151B" opacity=".92" />
            <circle cx="3.5" cy="4.1" r="1.05" fill="#F1BF00" />
            <path d="M3.5 1.4l.7 1h-1.4z" fill="#AA151B" />
          </g>
        </svg>
      );
    case "nl":
      return (
        <svg {...flagProps}>
          <rect width="20" height="14" fill="#21468B" />
          <rect width="20" height="4.7" fill="#AE1C28" />
          <rect y="4.7" width="20" height="4.6" fill="#FFFFFF" />
        </svg>
      );
    case "pl":
      return (
        <svg {...flagProps}>
          <rect width="20" height="7" fill="#FFFFFF" />
          <rect y="7" width="20" height="7" fill="#DC143C" />
        </svg>
      );
    case "sv":
      return (
        <svg {...flagProps}>
          <rect width="20" height="14" fill="#006AA7" />
          <rect x="6" width="3" height="14" fill="#FECC02" />
          <rect y="5.5" width="20" height="3" fill="#FECC02" />
        </svg>
      );
    case "no":
      return (
        <svg {...flagProps}>
          <rect width="20" height="14" fill="#BA0C2F" />
          <rect x="5" width="4" height="14" fill="#FFFFFF" />
          <rect y="5" width="20" height="4" fill="#FFFFFF" />
          <rect x="6" width="2" height="14" fill="#00205B" />
          <rect y="6" width="20" height="2" fill="#00205B" />
        </svg>
      );
    case "da":
      return (
        <svg {...flagProps}>
          <rect width="20" height="14" fill="#C8102E" />
          <rect x="6" width="3" height="14" fill="#FFFFFF" />
          <rect y="5.5" width="20" height="3" fill="#FFFFFF" />
        </svg>
      );
  }
}
