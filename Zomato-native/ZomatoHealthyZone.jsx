import { useState, useEffect, useRef } from "react";

// ─── Color tokens (exact Zomato brand) ───────────────────────────────────────
const Z = {
  red: "#E23744",
  darkGreen: "#2D5A27",
  limeGreen: "#8DC63F",
  lightGreen: "#C5E8A0",
  bgGreen: "#F1F7EC",
  white: "#FFFFFF",
  gray50: "#F8F8F8",
  gray100: "#F0F0F0",
  gray300: "#C4C4C4",
  gray500: "#8A8A8A",
  gray800: "#3D3D3D",
  gold: "#F5A623",
  orange: "#FF6D00",
};

// ─── SVG Icons ────────────────────────────────────────────────────────────────
const FlameIcon = ({ size = 20, color = "#FF6D00" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M12 2C12 2 6 8 6 13a6 6 0 0012 0c0-2-1-4-2-5.5C15.5 9 15 10.5 14 11.5c0-3-2-9.5-2-9.5z" />
    <path d="M10 16c0 1.1.9 2 2 2s2-.9 2-2-1-2.5-2-3c-1 .5-2 1.9-2 3z" fill="#FFD700" />
  </svg>
);

const CheckBadge = ({ size = 16, color = Z.gold }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M9 12l2 2 4-4" stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const InstagramIcon = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const HeartIcon = ({ size = 14, filled = false, color = Z.red }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? color : "none"} stroke={color} strokeWidth="2">
    <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
  </svg>
);

const StarIcon = ({ size = 12, color = "#48c479" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
  </svg>
);

const ThunderIcon = ({ size = 12, color = Z.limeGreen }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <polygon points="13,2 3,14 12,14 11,22 21,10 12,10" />
  </svg>
);

const ShareIcon = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" />
    <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" /><line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
  </svg>
);

const HomeIcon = ({ size = 22, active = false }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={active ? Z.red : "none"} stroke={active ? Z.red : Z.gray500} strokeWidth="2">
    <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" /><polyline points="9,22 9,12 15,12 15,22" />
  </svg>
);

const SearchIcon2 = ({ size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={Z.gray500} strokeWidth="2">
    <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const DiningIcon = ({ size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={Z.gray500} strokeWidth="2">
    <path d="M3 11l19-9-9 19-2-8-8-2z" />
  </svg>
);

// ─── Circular Progress Ring ───────────────────────────────────────────────────
function CalorieRing({ current = 1240, total = 2000, size = 60 }) {
  const r = 22;
  const circ = 2 * Math.PI * r;
  const pct = current / total;
  const offset = circ - pct * circ;
  return (
    <div style={{ position: "relative", width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="5" />
        <circle
          cx={size / 2} cy={size / 2} r={r} fill="none"
          stroke={Z.limeGreen} strokeWidth="5"
          strokeDasharray={circ} strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: "stroke-dashoffset 1s ease" }}
        />
      </svg>
      <div style={{
        position: "absolute", inset: 0, display: "flex",
        flexDirection: "column", alignItems: "center", justifyContent: "center",
        lineHeight: 1,
      }}>
        <span style={{ fontSize: 10, fontWeight: 700, color: Z.white }}>
          {(current / 1000).toFixed(1)}k
        </span>
        <span style={{ fontSize: 7, color: Z.lightGreen }}>kcal</span>
      </div>
    </div>
  );
}

// ─── Countdown Timer ─────────────────────────────────────────────────────────
function useCountdown(hours = 4) {
  const [secs, setSecs] = useState(hours * 3600);
  useEffect(() => {
    const t = setInterval(() => setSecs(s => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, []);
  const h = Math.floor(secs / 3600);
  const m = Math.floor((secs % 3600) / 60);
  const s = secs % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

// ─── Share Story Overlay ──────────────────────────────────────────────────────
function ShareOverlay({ user, onClose }) {
  if (!user) return null;
  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 100,
      background: "rgba(0,0,0,0.85)", display: "flex",
      alignItems: "center", justifyContent: "center",
      backdropFilter: "blur(6px)",
    }} onClick={onClose}>
      <div style={{
        width: 300, borderRadius: 24, overflow: "hidden",
        background: `linear-gradient(135deg, ${Z.darkGreen} 0%, #1a3a14 60%, #0f2209 100%)`,
        boxShadow: "0 32px 80px rgba(0,0,0,0.6)",
        border: "1px solid rgba(141,198,63,0.3)",
      }} onClick={e => e.stopPropagation()}>
        {/* Story header */}
        <div style={{ padding: "20px 20px 0", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ fontSize: 22, fontWeight: 900, color: Z.red, letterSpacing: -1 }}>zomato</div>
          <div style={{ marginLeft: "auto", fontSize: 11, color: Z.lightGreen, opacity: 0.7 }}>Healthy Zone</div>
        </div>
        {/* Story card content */}
        <div style={{ padding: "16px 20px 24px", textAlign: "center" }}>
          <div style={{
            width: 72, height: 72, borderRadius: "50%",
            background: `linear-gradient(135deg, ${Z.limeGreen}, ${Z.gold})`,
            margin: "0 auto 12px",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 30, border: "3px solid rgba(255,255,255,0.3)",
          }}>
            {user.avatar}
          </div>
          <div style={{ color: Z.white, fontWeight: 800, fontSize: 16 }}>{user.handle}</div>
          <div style={{ color: Z.lightGreen, fontSize: 12, marginTop: 4, marginBottom: 16 }}>
            Rank #{user.rank} · Healthy Eater · Lucknow
          </div>
          <div style={{
            background: "rgba(141,198,63,0.15)", borderRadius: 16,
            padding: "14px 16px", marginBottom: 16,
            border: "1px solid rgba(141,198,63,0.25)",
          }}>
            <div style={{ color: Z.limeGreen, fontSize: 28, fontWeight: 900 }}>{user.orders}</div>
            <div style={{ color: Z.lightGreen, fontSize: 11, marginTop: 2 }}>Consecutive Healthy Orders 🥗</div>
          </div>
          <div style={{
            fontSize: 10, color: "rgba(255,255,255,0.4)",
            marginBottom: 16, lineHeight: 1.5,
          }}>
            Eating healthy on Zomato · #HealthyHighFive
          </div>
          <button style={{
            width: "100%", padding: "12px 0", borderRadius: 50,
            background: `linear-gradient(135deg, #E1306C, #833AB4)`,
            border: "none", color: Z.white, fontWeight: 700, fontSize: 14,
            cursor: "pointer", display: "flex", alignItems: "center",
            justifyContent: "center", gap: 8,
          }}>
            <InstagramIcon size={16} /> Share to Instagram Story
          </button>
          <button onClick={onClose} style={{
            marginTop: 10, background: "none", border: "none",
            color: "rgba(255,255,255,0.4)", fontSize: 12, cursor: "pointer",
          }}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── DATA ─────────────────────────────────────────────────────────────────────
const leaderboard = [
  { rank: 1, avatar: "🧑‍💻", handle: "@Amitanshu_K", name: "Amitanshu", orders: 47, verified: true, city: "Lucknow" },
  { rank: 2, avatar: "👩‍🎨", handle: "@Priya_Eats", name: "Priya S.", orders: 39, verified: false, city: "Lucknow" },
  { rank: 3, avatar: "🧑‍🍳", handle: "@Rahul_Fit", name: "Rahul M.", orders: 31, verified: false, city: "Lucknow" },
  { rank: 4, avatar: "👨‍💼", handle: "@Vikram_LKO", name: "Vikram A.", orders: 28, verified: false, city: "Lucknow" },
  { rank: 5, avatar: "👩‍💻", handle: "@Sneha_Health", name: "Sneha R.", orders: 22, verified: false, city: "Lucknow" },
];

const menuItems = [
  {
    id: 1, name: "Bhatti Murgh Tikka (Boneless).", restaurant: "The Bier Library",
    price: 399, rating: 4.3, time: "20-25 mins", kcal: 435, protein: 40,
    badge: "+12% Daily Budget",
    image: "🍗", vegType: "non-veg", label: "High",
  },
  {
    id: 2, name: "Protein Chef Club Sandwich", restaurant: "Protein Chef",
    price: 349, rating: 4.5, time: "15-20 mins", kcal: 380, protein: 35,
    badge: "+9% Daily Budget",
    image: "🥪", vegType: "veg", label: "High",
  },
  {
    id: 3, name: "Grilled Chicken Bowl", restaurant: "Healthy Bites",
    price: 299, rating: 4.2, time: "25-30 mins", kcal: 310, protein: 42,
    badge: "+15% Daily Budget",
    image: "🥗", vegType: "non-veg", label: "High",
  },
];

// ─── Main Component ───────────────────────────────────────────────────────────
export default function ZomatoHealthyZone() {
  const [activeNav, setActiveNav] = useState("home");
  const [shareUser, setShareUser] = useState(null);
  const [addedItems, setAddedItems] = useState({});
  const [missionDone, setMissionDone] = useState(false);
  const countdown = useCountdown(4);

  const toggleAdd = (id) => {
    setAddedItems(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div style={{
      fontFamily: "'Metropolis', 'Nunito', 'Segoe UI', sans-serif",
      maxWidth: 390,
      margin: "0 auto",
      minHeight: "100vh",
      background: Z.gray50,
      position: "relative",
      overflow: "hidden",
    }}>
      {/* ── STICKY CALORIE WALLET HEADER ── */}
      <div style={{
        position: "sticky", top: 0, zIndex: 50,
        background: `linear-gradient(135deg, ${Z.darkGreen} 0%, #1e4a18 50%, #2D5A27 100%)`,
        padding: "10px 16px 12px",
        boxShadow: "0 4px 24px rgba(45,90,39,0.45)",
        backdropFilter: "blur(12px)",
      }}>
        {/* Status bar mock */}
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, opacity: 0.7 }}>
          <span style={{ color: Z.white, fontSize: 11, fontWeight: 600 }}>3:13</span>
          <span style={{ color: Z.white, fontSize: 11 }}>5G+ 🔋13%</span>
        </div>

        {/* Main header row */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {/* Calorie Ring */}
          <div>
            <CalorieRing current={1240} total={2000} size={58} />
          </div>

          {/* Center info */}
          <div style={{ flex: 1 }}>
            <div style={{ color: Z.lightGreen, fontSize: 10, fontWeight: 600, letterSpacing: 0.5, textTransform: "uppercase" }}>
              Calorie Wallet
            </div>
            <div style={{ color: Z.white, fontSize: 16, fontWeight: 800, lineHeight: 1.1, marginTop: 2 }}>
              1,240 / 2,000 kcal
            </div>
            <div style={{
              marginTop: 4, height: 4, borderRadius: 99,
              background: "rgba(255,255,255,0.15)", overflow: "hidden", width: "100%",
            }}>
              <div style={{
                height: "100%", borderRadius: 99,
                background: `linear-gradient(90deg, ${Z.limeGreen}, #b5e04a)`,
                width: "62%", transition: "width 1s ease",
              }} />
            </div>
            <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 9, marginTop: 3 }}>760 kcal remaining today</div>
          </div>

          {/* Streak badge */}
          <div style={{
            background: "rgba(255,255,255,0.1)",
            borderRadius: 14, padding: "8px 10px",
            border: "1px solid rgba(141,198,63,0.3)",
            textAlign: "center", minWidth: 64,
          }}>
            <div style={{ display: "flex", justifyContent: "center" }}>
              <FlameIcon size={18} color="#FF6D00" />
            </div>
            <div style={{ color: Z.white, fontSize: 13, fontWeight: 900, lineHeight: 1, marginTop: 2 }}>6-Day</div>
            <div style={{ color: Z.limeGreen, fontSize: 8, fontWeight: 600, lineHeight: 1.2, marginTop: 1 }}>Healthy<br />Streak 🔥</div>
          </div>
        </div>

        {/* Sub-nav pills */}
        <div style={{ display: "flex", gap: 8, marginTop: 10, overflowX: "auto", paddingBottom: 2 }}>
          {["All", "High Protein", "Low Carb", "Keto", "Salads"].map((tag, i) => (
            <div key={tag} style={{
              padding: "5px 12px", borderRadius: 99, whiteSpace: "nowrap",
              background: i === 1 ? Z.limeGreen : "rgba(255,255,255,0.12)",
              color: i === 1 ? Z.darkGreen : Z.white,
              fontSize: 11, fontWeight: 700, cursor: "pointer", flexShrink: 0,
            }}>
              {tag}
            </div>
          ))}
        </div>
      </div>

      {/* ── HEALTHY HIGH-FIVE BANNER ── */}
      <div style={{
        margin: "0 0 0 0",
        background: `linear-gradient(135deg, ${Z.darkGreen} 0%, #3a7a2a 40%, #2D5A27 100%)`,
        padding: "20px 20px 24px",
        position: "relative", overflow: "hidden",
      }}>
        {/* Decorative hex bubbles */}
        {[
          { top: 10, left: 8, size: 40, opacity: 0.18 },
          { top: 30, right: 8, size: 36, opacity: 0.15 },
          { bottom: 8, left: 60, size: 32, opacity: 0.12 },
          { bottom: 4, right: 40, size: 44, opacity: 0.14 },
        ].map((b, i) => (
          <div key={i} style={{
            position: "absolute", top: b.top, bottom: b.bottom, left: b.left, right: b.right,
            width: b.size, height: b.size,
            background: Z.limeGreen, opacity: b.opacity,
            borderRadius: 8, transform: "rotate(30deg)",
          }} />
        ))}
        <div style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
          <div style={{
            display: "inline-block", background: "rgba(0,0,0,0.25)",
            borderRadius: 4, padding: "2px 10px", marginBottom: 6,
          }}>
            <span style={{ color: Z.limeGreen, fontSize: 10, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase" }}>
              March Challenge
            </span>
          </div>
          <div style={{ color: Z.white, fontSize: 13, fontWeight: 600, letterSpacing: 0.5 }}>HEALTHY</div>
          <div style={{
            color: Z.limeGreen, fontSize: 36, fontWeight: 900,
            letterSpacing: -1, lineHeight: 1, textShadow: `0 0 30px rgba(141,198,63,0.5)`,
          }}>
            HIGH-FIVE
          </div>
          <button style={{
            marginTop: 14, padding: "10px 24px", borderRadius: 99,
            background: Z.white, border: "none",
            color: Z.darkGreen, fontSize: 13, fontWeight: 700,
            cursor: "pointer", boxShadow: "0 4px 16px rgba(0,0,0,0.2)",
          }}>
            Know more →
          </button>
        </div>
      </div>

      {/* ── STREAK PROTECT MISSION CARD ── */}
      {!missionDone && (
        <div style={{
          margin: "12px 12px 0",
          borderRadius: 20,
          background: `linear-gradient(135deg, #fff8f0 0%, #fff3e8 100%)`,
          border: `2px solid ${Z.orange}33`,
          boxShadow: "0 6px 24px rgba(255,109,0,0.12)",
          padding: "16px 16px 18px",
          position: "relative", overflow: "hidden",
        }}>
          {/* Urgency top bar */}
          <div style={{
            position: "absolute", top: 0, left: 0, right: 0, height: 3,
            background: `linear-gradient(90deg, ${Z.orange}, ${Z.red})`,
            borderRadius: "20px 20px 0 0",
          }} />

          <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
            {/* Icon */}
            <div style={{
              width: 44, height: 44, borderRadius: 14, flexShrink: 0,
              background: `linear-gradient(135deg, #FF6D00, ${Z.red})`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 22, boxShadow: "0 4px 12px rgba(255,109,0,0.35)",
            }}>
              🍕
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 800, color: Z.gray800, lineHeight: 1.2 }}>
                Don't let your streak die! 🍕
              </div>
              <div style={{ fontSize: 11, color: Z.gray500, marginTop: 4, lineHeight: 1.5 }}>
                Order <strong>anything</strong> on Zomato in the next{" "}
                <span style={{ color: Z.red, fontWeight: 700 }}>{countdown}</span>{" "}
                to protect your <strong>6-Day Healthy Streak</strong>.
              </div>
            </div>
          </div>

          {/* Progress bar */}
          <div style={{ margin: "12px 0 14px" }}>
            <div style={{ height: 5, borderRadius: 99, background: Z.gray100, overflow: "hidden" }}>
              <div style={{
                height: "100%", borderRadius: 99, width: "85%",
                background: `linear-gradient(90deg, ${Z.orange}, ${Z.red})`,
              }} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
              <span style={{ fontSize: 9, color: Z.gray500 }}>Streak at risk</span>
              <span style={{ fontSize: 9, color: Z.orange, fontWeight: 700 }}>85% streak progress</span>
            </div>
          </div>

          <button
            onClick={() => setMissionDone(true)}
            style={{
              width: "100%", padding: "12px 0", borderRadius: 50,
              background: `linear-gradient(90deg, ${Z.orange}, ${Z.red})`,
              border: "none", color: Z.white, fontWeight: 800, fontSize: 14,
              cursor: "pointer", letterSpacing: 0.3,
              boxShadow: "0 4px 16px rgba(226,55,68,0.4)",
              transition: "transform 0.1s, box-shadow 0.1s",
            }}
            onMouseDown={e => (e.currentTarget.style.transform = "scale(0.97)")}
            onMouseUp={e => (e.currentTarget.style.transform = "scale(1)")}
          >
            Complete Mission →
          </button>
        </div>
      )}

      {missionDone && (
        <div style={{
          margin: "12px 12px 0", borderRadius: 20, padding: "14px 16px",
          background: `linear-gradient(135deg, #f0fce8, #e2f5d4)`,
          border: `2px solid ${Z.limeGreen}55`,
          display: "flex", alignItems: "center", gap: 12,
        }}>
          <span style={{ fontSize: 28 }}>✅</span>
          <div>
            <div style={{ fontWeight: 800, color: Z.darkGreen, fontSize: 13 }}>Mission Complete!</div>
            <div style={{ fontSize: 11, color: Z.gray500 }}>Your 6-day streak is safe 🔥</div>
          </div>
        </div>
      )}

      {/* ── SOCIAL LEADERBOARD ── */}
      <div style={{ marginTop: 20, paddingBottom: 4 }}>
        <div style={{ padding: "0 16px", display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 12 }}>
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: Z.red, textTransform: "uppercase", letterSpacing: 1 }}>🏆 Social</div>
            <div style={{ fontSize: 17, fontWeight: 900, color: Z.gray800, lineHeight: 1.1, marginTop: 1 }}>
              Top Healthy Eaters
            </div>
            <div style={{ fontSize: 11, color: Z.gray500 }}>Lucknow · This Month</div>
          </div>
          <span style={{ fontSize: 12, color: Z.red, fontWeight: 600 }}>View all →</span>
        </div>

        <div style={{ display: "flex", gap: 10, overflowX: "auto", padding: "0 16px 12px", scrollbarWidth: "none" }}>
          {leaderboard.map((user) => (
            <div key={user.rank} style={{
              flexShrink: 0, width: 130,
              background: user.rank === 1
                ? `linear-gradient(160deg, #fffbee 0%, #fff8d6 100%)`
                : Z.white,
              borderRadius: 18,
              border: user.rank === 1 ? `2px solid ${Z.gold}` : `1px solid ${Z.gray100}`,
              padding: "14px 12px 12px",
              boxShadow: user.rank === 1
                ? `0 6px 24px rgba(245,166,35,0.2)`
                : "0 2px 8px rgba(0,0,0,0.06)",
              position: "relative",
            }}>
              {/* Rank badge */}
              <div style={{
                position: "absolute", top: -8, right: 10,
                background: user.rank === 1 ? Z.gold : Z.gray300,
                color: user.rank === 1 ? "#fff" : Z.white,
                borderRadius: 99, padding: "2px 7px",
                fontSize: 10, fontWeight: 800,
                boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
              }}>
                #{user.rank}
              </div>

              {/* Avatar */}
              <div style={{
                width: 46, height: 46, borderRadius: "50%",
                background: user.rank === 1
                  ? `linear-gradient(135deg, ${Z.gold}, #f5c842)`
                  : `linear-gradient(135deg, ${Z.lightGreen}, ${Z.limeGreen})`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 22, margin: "0 auto 8px",
                border: `2px solid ${user.rank === 1 ? Z.gold : Z.limeGreen}`,
              }}>
                {user.avatar}
              </div>

              {/* Verified badge */}
              {user.verified && (
                <div style={{
                  display: "flex", alignItems: "center", justifyContent: "center",
                  gap: 3, marginBottom: 3,
                }}>
                  <CheckBadge size={12} color={Z.gold} />
                  <span style={{ fontSize: 8, fontWeight: 700, color: Z.gold }}>VERIFIED HEALTHY</span>
                </div>
              )}

              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: 11, fontWeight: 800, color: Z.gray800, lineHeight: 1.1 }}>
                  {user.name}
                </div>
                <div style={{ fontSize: 9, color: Z.gray500, marginTop: 1 }}>{user.handle}</div>
                <div style={{
                  marginTop: 8,
                  background: user.rank === 1 ? "rgba(245,166,35,0.12)" : Z.bgGreen,
                  borderRadius: 8, padding: "6px 4px",
                }}>
                  <div style={{ fontSize: 18, fontWeight: 900, color: user.rank === 1 ? Z.gold : Z.darkGreen }}>
                    {user.orders}
                  </div>
                  <div style={{ fontSize: 8, color: Z.gray500, lineHeight: 1.3 }}>Healthy<br />Orders</div>
                </div>

                <button
                  onClick={() => setShareUser(user)}
                  style={{
                    marginTop: 8, width: "100%", padding: "7px 0",
                    borderRadius: 99, fontSize: 9, fontWeight: 700,
                    background: "transparent",
                    border: `1.5px solid ${user.rank === 1 ? Z.gold : Z.limeGreen}`,
                    color: user.rank === 1 ? Z.gold : Z.darkGreen,
                    cursor: "pointer", display: "flex",
                    alignItems: "center", justifyContent: "center", gap: 4,
                  }}
                >
                  <ShareIcon size={10} /> Share Rank
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── HIGH PROTEIN SNACK OPTIONS ── */}
      <div style={{ marginTop: 8, paddingBottom: 4 }}>
        <div style={{ padding: "0 16px", marginBottom: 12, display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <div>
            <div style={{
              display: "inline-block",
              background: Z.darkGreen, color: Z.white,
              fontSize: 10, fontWeight: 700, borderRadius: 4,
              padding: "2px 8px", letterSpacing: 0.5, marginBottom: 4,
            }}>
              High Protein
            </div>
            <div style={{ fontSize: 17, fontWeight: 900, color: Z.gray800 }}>Snacks options</div>
          </div>
          <span style={{ fontSize: 12, color: Z.red, fontWeight: 600 }}>View all →</span>
        </div>

        {/* Cards */}
        <div style={{ display: "flex", gap: 12, overflowX: "auto", padding: "0 16px 12px", scrollbarWidth: "none" }}>
          {menuItems.map(item => (
            <div key={item.id} style={{
              flexShrink: 0, width: 200,
              background: Z.white, borderRadius: 18,
              overflow: "hidden",
              boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
              border: `1px solid ${Z.gray100}`,
            }}>
              {/* Food image area */}
              <div style={{
                height: 110, background: Z.gray100,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 52, position: "relative",
              }}>
                {item.image}
                {/* Veg/Non-veg indicator */}
                <div style={{
                  position: "absolute", top: 8, left: 8,
                  width: 16, height: 16, border: `2px solid ${item.vegType === "veg" ? Z.limeGreen : Z.red}`,
                  borderRadius: 3, display: "flex", alignItems: "center", justifyContent: "center",
                  background: Z.white,
                }}>
                  <div style={{
                    width: 8, height: 8, borderRadius: "50%",
                    background: item.vegType === "veg" ? Z.limeGreen : Z.red,
                  }} />
                </div>
              </div>

              <div style={{ padding: "10px 12px 12px" }}>
                <div style={{ fontSize: 12, fontWeight: 800, color: Z.gray800, lineHeight: 1.2, marginBottom: 2 }}>
                  {item.name}
                </div>
                <div style={{ fontSize: 10, color: Z.gray500, marginBottom: 8 }}>{item.restaurant}</div>

                {/* Rating + time */}
                <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 10 }}>
                  <div style={{
                    display: "flex", alignItems: "center", gap: 3,
                    background: "#48c479", borderRadius: 4, padding: "2px 6px",
                  }}>
                    <StarIcon size={9} color={Z.white} />
                    <span style={{ color: Z.white, fontSize: 10, fontWeight: 700 }}>{item.rating}</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <ThunderIcon size={10} />
                    <span style={{ fontSize: 10, color: Z.gray500 }}>{item.time}</span>
                  </div>
                </div>

                {/* Price + ADD with budget badge */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontSize: 14, fontWeight: 800, color: Z.gray800 }}>₹{item.price}</span>
                  <div style={{ position: "relative" }}>
                    {/* Budget pill badge */}
                    <div style={{
                      position: "absolute", top: -14, right: 0,
                      background: `linear-gradient(90deg, ${Z.darkGreen}, #3a7a2a)`,
                      color: Z.white, fontSize: 7.5, fontWeight: 700,
                      borderRadius: 99, padding: "2px 7px", whiteSpace: "nowrap",
                      boxShadow: "0 2px 6px rgba(45,90,39,0.3)",
                    }}>
                      {item.badge}
                    </div>
                    <button
                      onClick={() => toggleAdd(item.id)}
                      style={{
                        padding: "7px 16px", borderRadius: 8,
                        background: addedItems[item.id] ? Z.red : Z.white,
                        border: `1.5px solid ${Z.red}`,
                        color: addedItems[item.id] ? Z.white : Z.red,
                        fontWeight: 800, fontSize: 13, cursor: "pointer",
                        transition: "all 0.2s",
                      }}
                    >
                      {addedItems[item.id] ? "ADDED ✓" : "ADD +"}
                    </button>
                  </div>
                </div>

                {/* Calorie bar */}
                <div style={{
                  marginTop: 10, paddingTop: 10,
                  borderTop: `1px solid ${Z.gray100}`,
                  display: "flex", justifyContent: "space-between", alignItems: "center",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                    <HeartIcon size={11} filled color={Z.red} />
                    <span style={{ fontSize: 10, fontWeight: 700, color: Z.darkGreen }}>High</span>
                  </div>
                  <span style={{ fontSize: 10, color: Z.gray500 }}>
                    {item.kcal} kcal · {item.protein}g protein
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── RECOMMENDED RESTAURANTS (from original screenshot) ── */}
      <div style={{ marginTop: 4, padding: "0 0 120px" }}>
        <div style={{ padding: "4px 16px 12px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontSize: 14, fontWeight: 900, color: Z.gray800, textTransform: "uppercase", letterSpacing: 0.5 }}>
            Recommended for you
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, padding: "0 12px" }}>
          {[
            { name: "Rowdy Reddy Bir…", rating: 3.5, tag: "Near & Fast", offer: "60% OFF up to ₹120", emoji: "🍱" },
            { name: "Wendy's Burgers", rating: 3.8, tag: "Near & Fast", offer: "Items starting ₹59", emoji: "🍔" },
            { name: "JK Eden Huts R…", rating: 4.1, tag: "25-30 mins", offer: "₹40 OFF above ₹149", emoji: "🍛" },
            { name: "Healthy Bites", rating: 4.4, tag: "20-25 mins", offer: "50% OFF select items", emoji: "🥗" },
          ].map((r, i) => (
            <div key={i} style={{
              background: Z.white, borderRadius: 14, overflow: "hidden",
              boxShadow: "0 2px 8px rgba(0,0,0,0.07)", border: `1px solid ${Z.gray100}`,
            }}>
              <div style={{
                height: 90, background: Z.gray100,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 38, position: "relative",
              }}>
                {r.emoji}
                <div style={{
                  position: "absolute", bottom: 0, left: 0, right: 0,
                  background: "rgba(0,0,0,0.55)", padding: "3px 8px",
                }}>
                  <span style={{ color: Z.white, fontSize: 9, fontWeight: 700 }}>{r.offer}</span>
                </div>
              </div>
              <div style={{ padding: "8px 10px" }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: Z.gray800 }}>{r.name}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 4 }}>
                  <div style={{
                    display: "flex", alignItems: "center", gap: 2,
                    background: "#48c479", borderRadius: 3, padding: "1px 4px",
                  }}>
                    <StarIcon size={8} color={Z.white} />
                    <span style={{ color: Z.white, fontSize: 9, fontWeight: 700 }}>{r.rating}</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <ThunderIcon size={9} />
                    <span style={{ fontSize: 9, color: Z.gray500 }}>{r.tag}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── BOTTOM NAVIGATION ── */}
      <div style={{
        position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)",
        width: 390, background: Z.white,
        borderTop: `1px solid ${Z.gray100}`,
        display: "flex", justifyContent: "space-around", alignItems: "center",
        padding: "10px 0 16px",
        zIndex: 50, boxShadow: "0 -4px 20px rgba(0,0,0,0.08)",
      }}>
        {[
          { id: "home", icon: <HomeIcon size={22} active />, label: "Home" },
          { id: "budget", icon: <SearchIcon2 size={22} />, label: "Under ₹250" },
          { id: "dining", icon: <DiningIcon size={22} />, label: "Dining" },
          {
            id: "healthy", label: "Healthy Mode",
            icon: (
              <div style={{
                width: 24, height: 24, borderRadius: "50%",
                background: Z.bgGreen, display: "flex", alignItems: "center",
                justifyContent: "center",
              }}>
                <HeartIcon size={14} filled color={Z.darkGreen} />
              </div>
            ),
          },
        ].map(nav => (
          <button
            key={nav.id}
            onClick={() => setActiveNav(nav.id)}
            style={{
              background: "none", border: "none", cursor: "pointer",
              display: "flex", flexDirection: "column", alignItems: "center", gap: 3,
              padding: "0 10px",
            }}
          >
            {nav.icon}
            <span style={{
              fontSize: 10, fontWeight: nav.id === "home" ? 700 : 500,
              color: nav.id === "home" ? Z.red : Z.gray500,
            }}>
              {nav.label}
            </span>
          </button>
        ))}
      </div>

      {/* ── SHARE STORY OVERLAY ── */}
      <ShareOverlay user={shareUser} onClose={() => setShareUser(null)} />
    </div>
  );
}
