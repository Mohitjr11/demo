import { useEffect, useState } from "react";

interface Props { value: number; size?: number; }

const RiskGauge = ({ value, size = 200 }: Props) => {
  const [display, setDisplay] = useState(value);
  useEffect(() => {
    const start = display;
    const diff = value - start;
    const startTime = Date.now();
    const dur = 800;
    const tick = () => {
      const t = Math.min((Date.now() - startTime) / dur, 1);
      setDisplay(start + diff * (1 - Math.pow(1 - t, 3)));
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  const radius = size / 2 - 14;
  const circ = Math.PI * radius;
  const pct = Math.min(display, 100) / 100;
  const color = display >= 81 ? "hsl(var(--destructive))"
    : display >= 61 ? "hsl(25 95% 55%)"
    : display >= 31 ? "hsl(var(--warning))"
    : "hsl(var(--success))";
  const label = display >= 81 ? "Critical" : display >= 61 ? "High" : display >= 31 ? "Moderate" : "Low";

  return (
    <div className="flex flex-col items-center" style={{ width: size }}>
      <svg width={size} height={size / 2 + 20} viewBox={`0 0 ${size} ${size / 2 + 20}`}>
        <path
          d={`M 14 ${size / 2} A ${radius} ${radius} 0 0 1 ${size - 14} ${size / 2}`}
          stroke="hsl(var(--muted))" strokeWidth="14" fill="none" strokeLinecap="round"
        />
        <path
          d={`M 14 ${size / 2} A ${radius} ${radius} 0 0 1 ${size - 14} ${size / 2}`}
          stroke={color} strokeWidth="14" fill="none" strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={circ * (1 - pct)}
          style={{ transition: "stroke 0.6s, stroke-dashoffset 0.4s" }}
        />
      </svg>
      <div className="-mt-12 text-center">
        <div className="text-4xl font-bold tabular-nums" style={{ color }}>{Math.round(display)}</div>
        <div className="text-sm font-medium mt-1" style={{ color }}>{label} Risk</div>
      </div>
    </div>
  );
};

export default RiskGauge;
