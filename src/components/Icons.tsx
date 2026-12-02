import React from "react";
import { colors } from "../theme";

/** Generic line icons drawn in SVG. No third-party logos. */
type P = { size?: number; color?: string; stroke?: number };

const Svg: React.FC<P & { children: React.ReactNode }> = ({ size = 48, color = colors.text, stroke = 2, children }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);

export const MailIcon: React.FC<P> = (p) => (
  <Svg {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2.5" />
    <path d="M3.5 6.5 L12 13 L20.5 6.5" />
  </Svg>
);
export const CalendarIcon: React.FC<P> = (p) => (
  <Svg {...p}>
    <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
    <path d="M3.5 10 H20.5 M8 3 V7 M16 3 V7" />
    <circle cx="9" cy="14.5" r="0.6" fill={p.color ?? colors.text} />
    <circle cx="13" cy="14.5" r="0.6" fill={p.color ?? colors.text} />
  </Svg>
);
export const FolderIcon: React.FC<P> = (p) => (
  <Svg {...p}>
    <path d="M3 7.5 A2 2 0 0 1 5 5.5 H9.5 L11.5 7.5 H19 A2 2 0 0 1 21 9.5 V17.5 A2 2 0 0 1 19 19.5 H5 A2 2 0 0 1 3 17.5 Z" />
  </Svg>
);
export const DocIcon: React.FC<P> = (p) => (
  <Svg {...p}>
    <path d="M6 3 H14 L19 8 V21 H6 Z" />
    <path d="M14 3 V8 H19 M9 12.5 H16 M9 16 H14" />
  </Svg>
);
export const BrowserIcon: React.FC<P> = (p) => (
  <Svg {...p}>
    <rect x="3" y="4.5" width="18" height="15" rx="2.5" />
    <path d="M3 9 H21" />
  </Svg>
);
export const SearchIcon: React.FC<P> = (p) => (
  <Svg {...p}>
    <circle cx="11" cy="11" r="6" />
    <path d="M16 16 L20 20" />
  </Svg>
);
export const GlobeIcon: React.FC<P> = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M3.5 12 H20.5 M12 3.5 C9 7 9 17 12 20.5 C15 17 15 7 12 3.5" />
  </Svg>
);
export const MicIcon: React.FC<P> = (p) => (
  <Svg {...p}>
    <rect x="9" y="3" width="6" height="11" rx="3" />
    <path d="M5.5 11 A6.5 6.5 0 0 0 18.5 11 M12 17.5 V21" />
  </Svg>
);
export const ArrowUpIcon: React.FC<P> = (p) => (
  <Svg {...p}>
    <path d="M12 19 V5 M6 11 L12 5 L18 11" />
  </Svg>
);
export const PlusIcon: React.FC<P> = (p) => (
  <Svg {...p}>
    <path d="M12 5 V19 M5 12 H19" />
  </Svg>
);
export const CheckIcon: React.FC<P & { progress?: number }> = ({ progress = 1, ...p }) => (
  <Svg {...p}>
    <path d="M5 12.5 L10 17.5 L19 7" strokeDasharray={22} strokeDashoffset={22 * (1 - progress)} />
  </Svg>
);
export const CodeIcon: React.FC<P> = (p) => (
  <Svg {...p}>
    <path d="M8.5 7 L3.5 12 L8.5 17 M15.5 7 L20.5 12 L15.5 17" />
  </Svg>
);
