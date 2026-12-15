export function OpportunityIcon({ type }: { type: "design" | "premium" | "global" }) {
  const props = {
    "aria-hidden": true,
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.6,
    viewBox: "0 0 40 40",
  };

  if (type === "design") {
    return <svg {...props}><path d="M20 5a10 10 0 0 0-5.6 18.3c1 .7 1.6 1.7 1.6 2.9v1.8h8v-1.8c0-1.2.6-2.2 1.6-2.9A10 10 0 0 0 20 5Z"/><path d="M16.5 31.5h7M17.5 35h5"/><path d="M20 1.5v1.6M31 5l-1.2 1.2M36.5 15h-1.6M9 5l1.2 1.2M3.5 15h1.6"/></svg>;
  }
  if (type === "premium") {
    return <svg {...props}><path d="M12 7h16l7 9-15 17L5 16l7-9Z"/><path d="M5 16h30M12 7l4 9 4-9M20 33l-4-17M20 33l4-17"/></svg>;
  }
  return <svg {...props}><circle cx="20" cy="20" r="14.5"/><ellipse cx="20" cy="20" rx="6.5" ry="14.5"/><path d="M6 20h28M7.5 13.5h25M7.5 26.5h25"/></svg>;
}
