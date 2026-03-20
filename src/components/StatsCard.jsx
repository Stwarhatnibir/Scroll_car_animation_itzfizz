// ─── StatsCard.jsx ────────────────────────────────────────────────────────────
// FIX #6: Created the missing StatsCard component.
// Uses React.forwardRef so GSAP can receive a real DOM ref via cardRef prop.

import { forwardRef } from "react";

export const StatsCard = forwardRef(function StatsCard(
  { stat, label, bg, color, labelColor, style },
  ref,
) {
  return (
    <div
      ref={ref}
      className="stats-card"
      style={{ backgroundColor: bg, color, ...style }}
    >
      <div className="stat-number">{stat}</div>
      <div className="stat-label" style={{ color: labelColor }}>
        {label}
      </div>
    </div>
  );
});

export default StatsCard;
