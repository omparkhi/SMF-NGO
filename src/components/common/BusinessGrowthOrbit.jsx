import {
  Globe,
  Search,
  Share2,
  CalendarCheck,
  BarChart3,
  Megaphone,
  Zap,
  Headphones,
} from "lucide-react";

const CENTER = 210;
const OUTER_R = 210;
const INNER_R = 135;

const growthItems = [
  // Outer orbit — 0°, 90°, 180°, 270°
  { title: "Website\nDesign", icon: Globe, orbit: "outer", angle: 0 },
  { title: "Social\nMedia", icon: Share2, orbit: "outer", angle: 90 },
  { title: "SEO", icon: Search, orbit: "outer", angle: 180 },
  { title: "Online\nBooking", icon: CalendarCheck, orbit: "outer", angle: 270 },

  // Inner orbit — 45°, 135°, 225°, 315° (offset by 45°)
  { title: "Analytics", icon: BarChart3, orbit: "inner", angle: 45 },
  { title: "Fast\nHosting", icon: Zap, orbit: "inner", angle: 135 },
  { title: "Google\nAds", icon: Megaphone, orbit: "inner", angle: 225 },
  { title: "Support", icon: Headphones, orbit: "inner", angle: 315 },
];

// Add this above your component
const styles = `
  @keyframes spinCW  { from { transform: rotate(0deg);   } to { transform: rotate(360deg);  } }
  @keyframes spinCCW { from { transform: rotate(0deg);   } to { transform: rotate(-360deg); } }
`;

function getPosition(angle, orbit) {
  const r = orbit === "outer" ? OUTER_R : INNER_R;
  const rad = ((angle - 90) * Math.PI) / 180;
  const x = CENTER + r * Math.cos(rad + Math.PI / 2);
  const y = CENTER + r * Math.sin(rad + Math.PI / 2);
  return { x, y };
}

export default function BusinessGrowthOrbit() {
  return (
    <div className="flex items-center justify-center padding">
      <style>{styles}</style>
      <div
        className="relative flex items-center justify-center"
        style={{ width: 420, height: 420 }}
      >
        {/* Outer ring — clockwise SVG */}
        <svg
          className="absolute"
          style={{
            width: 420,
            height: 420,
            animation: "spinCW 18s linear infinite",
          }}
          viewBox="0 0 420 420"
        >
          <circle
            cx="210"
            cy="210"
            r="208"
            fill="none"
            stroke="#1e3a8a"
            strokeOpacity="0.5"
            strokeWidth="1.5"
            strokeDasharray="6 10"
          />
        </svg>

        {/* Inner ring — counter-clockwise SVG */}
        <svg
          className="absolute"
          style={{
            width: 270,
            height: 270,
            animation: "spinCCW 12s linear infinite",
          }}
          viewBox="0 0 270 270"
        >
          <circle
            cx="135"
            cy="135"
            r="133"
            fill="none"
            stroke="#1e3a8a"
            strokeOpacity="0.5"
            strokeWidth="1.5"
            strokeDasharray="6 10"
          />
        </svg>

        {/* Center circle */}
        <div className="relative z-10 flex h-[110px] w-[110px] items-center justify-center rounded-full text-center bg-white/80 backdrop-blur-md shadow-[0_4px_20px_rgba(15,23,42,0.08)]">
          <span className="text-[16px] font-bold leading-snug text-blue-500">
            Business
            <br />
            Growth
          </span>
        </div>

        {/* Cards */}
        {growthItems.map((item, index) => {
          const Icon = item.icon;
          const { x, y } = getPosition(item.angle, item.orbit);
          const lines = item.title.split("\n");

          return (
            <div
              key={index}
              className="absolute flex h-[76px] w-[88px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center gap-1.5 rounded-2xl border border-slate-200/60 bg-white/80 backdrop-blur-md shadow-[0_4px_20px_rgba(15,23,42,0.08)]"
              style={{ left: x, top: y }}
            >
              <div className="flex h-[34px] w-[34px] items-center justify-center rounded-full  text-blue-600">
                <Icon size={17} strokeWidth={2.2} />
              </div>
              <p className="text-center text-[10px] font-bold uppercase leading-tight tracking-wide text-slate-800">
                {lines.map((line, i) => (
                  <span key={i}>
                    {line}
                    {i < lines.length - 1 && <br />}
                  </span>
                ))}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
