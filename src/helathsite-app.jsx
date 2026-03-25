import { useState } from "react";

// ─── DESIGN TOKENS ────────────────────────────────────────────────────────────
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #0d0d0f;
    --bg2: #141416;
    --card: #1a1a1f;
    --card2: #202028;
    --border: rgba(255,255,255,0.07);
    --blue: #2563eb;
    --blue-bright: #3b82f6;
    --blue-glow: rgba(37,99,235,0.25);
    --text: #f0f0f5;
    --muted: #6b7280;
    --muted2: #9ca3af;
    --green: #22c55e;
    --yellow: #eab308;
    --red: #ef4444;
    --font: 'Sora', sans-serif;
    --mono: 'JetBrains Mono', monospace;
    --radius: 14px;
    --radius-sm: 8px;
    --shadow: 0 4px 24px rgba(0,0,0,0.4);
  }

  body { background: var(--bg); color: var(--text); font-family: var(--font); }

  /* Scrollbar */
  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: var(--bg2); }
  ::-webkit-scrollbar-thumb { background: var(--card2); border-radius: 2px; }

  /* Layout */
  .app { display: flex; flex-direction: column; min-height: 100vh; }
  .topnav {
    display: flex; align-items: center; gap: 12px;
    padding: 0 28px; height: 64px;
    background: var(--bg2); border-bottom: 1px solid var(--border);
    position: sticky; top: 0; z-index: 100;
  }
  .logo { display: flex; align-items: center; gap: 10px; font-size: 18px; font-weight: 700; margin-right: 16px; }
  .logo-icon { width: 32px; height: 32px; background: var(--blue); border-radius: 8px;
    display: grid; place-items: center; font-size: 16px; }
  .nav-pill {
    padding: 6px 16px; border-radius: 20px; font-size: 13px; font-weight: 500; cursor: pointer;
    border: none; background: transparent; color: var(--muted2); transition: all .2s;
  }
  .nav-pill:hover { color: var(--text); }
  .nav-pill.active { background: var(--blue); color: #fff; }
  .nav-right { margin-left: auto; display: flex; align-items: center; gap: 12px; }
  .search-box {
    display: flex; align-items: center; gap: 8px;
    background: var(--card); border: 1px solid var(--border);
    border-radius: 20px; padding: 6px 14px; width: 200px;
  }
  .search-box input { background: none; border: none; outline: none; color: var(--text); font-size: 13px; width: 100%; }
  .avatar { width: 36px; height: 36px; border-radius: 50%; background: var(--card2); border: 2px solid var(--border); overflow: hidden; display: grid; place-items: center; font-size: 14px; font-weight: 600; }
  .badge-btn { width: 36px; height: 36px; border-radius: 50%; background: var(--card); border: 1px solid var(--border); display: grid; place-items: center; cursor: pointer; font-size: 15px; position: relative; }
  .badge-dot { position: absolute; top: 6px; right: 6px; width: 7px; height: 7px; background: var(--blue-bright); border-radius: 50%; border: 1px solid var(--bg2); }

  .page { flex: 1; padding: 28px; max-width: 1400px; margin: 0 auto; width: 100%; }
  .page-title { font-size: 26px; font-weight: 700; margin-bottom: 6px; }
  .page-sub { color: var(--muted2); font-size: 13px; margin-bottom: 24px; }

  /* Cards */
  .card { background: var(--card); border: 1px solid var(--border); border-radius: var(--radius); padding: 20px; }
  .card-sm { background: var(--card); border: 1px solid var(--border); border-radius: var(--radius); padding: 16px; }

  /* Stat Cards */
  .stat-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 14px; margin-bottom: 22px; }
  .stat-card { background: var(--card); border: 1px solid var(--border); border-radius: var(--radius); padding: 18px 20px; }
  .stat-label { font-size: 11px; color: var(--muted); text-transform: uppercase; letter-spacing: .08em; margin-bottom: 10px; display: flex; align-items: center; gap: 6px; }
  .stat-value { font-size: 32px; font-weight: 700; color: var(--blue-bright); font-family: var(--mono); }
  .stat-unit { font-size: 13px; color: var(--muted2); margin-left: 4px; }

  /* Sparkline placeholder */
  .sparkline { margin-top: 10px; height: 36px; }
  .spark-svg { width: 100%; height: 36px; }

  /* Hospital Cards */
  .hospital-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 18px; }
  .hospital-card {
    background: var(--card); border: 1px solid var(--border); border-radius: var(--radius);
    padding: 20px; cursor: pointer; transition: border-color .2s, transform .2s;
  }
  .hospital-card:hover { border-color: var(--blue); transform: translateY(-2px); }
  .hcard-header { display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 14px; }
  .hcard-name { font-size: 16px; font-weight: 600; margin-bottom: 3px; }
  .hcard-loc { font-size: 12px; color: var(--muted2); display: flex; align-items: center; gap: 4px; }
  .status-dot { width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0; }
  .status-green { background: var(--green); box-shadow: 0 0 8px var(--green); }
  .status-yellow { background: var(--yellow); box-shadow: 0 0 8px var(--yellow); }
  .status-red { background: var(--red); box-shadow: 0 0 8px var(--red); }
  .bed-mini-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 14px; }
  .bed-mini { background: var(--card2); border-radius: var(--radius-sm); padding: 10px 12px; }
  .bed-mini-label { font-size: 10px; color: var(--muted); margin-bottom: 4px; text-transform: uppercase; letter-spacing: .06em; }
  .bed-mini-val { font-size: 20px; font-weight: 700; font-family: var(--mono); }
  .btn-row { display: flex; gap: 8px; margin-top: 4px; }
  .btn { padding: 8px 16px; border-radius: 8px; font-size: 13px; font-weight: 500; cursor: pointer; border: none; transition: all .15s; font-family: var(--font); }
  .btn-primary { background: var(--blue); color: #fff; }
  .btn-primary:hover { background: var(--blue-bright); }
  .btn-outline { background: transparent; color: var(--muted2); border: 1px solid var(--border); }
  .btn-outline:hover { border-color: var(--blue); color: var(--text); }
  .btn-danger { background: rgba(239,68,68,.15); color: var(--red); border: 1px solid rgba(239,68,68,.25); }
  .btn-danger:hover { background: rgba(239,68,68,.25); }
  .btn-sm { padding: 5px 12px; font-size: 12px; }
  .btn-full { width: 100%; }

  /* Filter bar */
  .filter-bar { display: flex; gap: 10px; flex-wrap: wrap; margin-bottom: 22px; align-items: center; }
  .filter-btn { padding: 7px 16px; border-radius: 20px; font-size: 13px; border: 1px solid var(--border); background: var(--card); color: var(--muted2); cursor: pointer; transition: all .15s; font-family: var(--font); }
  .filter-btn:hover, .filter-btn.active { border-color: var(--blue); color: var(--blue-bright); background: var(--blue-glow); }
  .search-big { display: flex; align-items: center; gap: 10px; background: var(--card); border: 1px solid var(--border); border-radius: 10px; padding: 10px 16px; width: 100%; max-width: 420px; }
  .search-big input { background: none; border: none; outline: none; color: var(--text); font-size: 14px; width: 100%; font-family: var(--font); }

  /* Details page */
  .detail-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
  .info-row { display: flex; justify-content: space-between; align-items: center; padding: 12px 0; border-bottom: 1px solid var(--border); }
  .info-row:last-child { border-bottom: none; }
  .info-label { font-size: 13px; color: var(--muted2); }
  .info-val { font-size: 15px; font-weight: 600; font-family: var(--mono); }
  .progress-bar-bg { background: var(--card2); border-radius: 4px; height: 6px; margin-top: 6px; overflow: hidden; }
  .progress-bar-fill { height: 100%; border-radius: 4px; transition: width .4s; }

  /* Map placeholder */
  .map-placeholder { background: var(--card); border: 1px solid var(--border); border-radius: var(--radius); height: 200px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; color: var(--muted); position: relative; overflow: hidden; }
  .map-grid { position: absolute; inset: 0; background-image: linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px); background-size: 32px 32px; }
  .map-pin { font-size: 28px; position: relative; z-index: 1; }

  /* Login */
  .login-wrap { min-height: 100vh; display: flex; align-items: center; justify-content: center; background: var(--bg); }
  .login-card { background: var(--card); border: 1px solid var(--border); border-radius: 18px; padding: 40px; width: 380px; }
  .login-logo { display: flex; align-items: center; gap: 10px; font-size: 20px; font-weight: 700; margin-bottom: 28px; justify-content: center; }
  .form-group { margin-bottom: 16px; }
  .form-label { font-size: 12px; color: var(--muted2); margin-bottom: 6px; display: block; text-transform: uppercase; letter-spacing: .07em; }
  .form-input { width: 100%; background: var(--card2); border: 1px solid var(--border); border-radius: 8px; padding: 10px 14px; color: var(--text); font-size: 14px; outline: none; font-family: var(--font); transition: border-color .2s; }
  .form-input:focus { border-color: var(--blue); }
  .form-input[type="number"] { -moz-appearance: textfield; }

  /* Table */
  table { width: 100%; border-collapse: collapse; }
  th { font-size: 11px; color: var(--muted); text-transform: uppercase; letter-spacing: .07em; padding: 10px 14px; text-align: left; border-bottom: 1px solid var(--border); font-weight: 500; }
  td { padding: 14px; font-size: 13px; border-bottom: 1px solid var(--border); }
  tr:last-child td { border-bottom: none; }
  tr:hover td { background: var(--card2); }

  /* Timeline */
  .timeline { display: flex; flex-direction: column; gap: 0; }
  .tl-item { display: flex; gap: 16px; padding: 16px 0; border-bottom: 1px solid var(--border); }
  .tl-item:last-child { border-bottom: none; }
  .tl-dot { width: 34px; height: 34px; border-radius: 50%; display: grid; place-items: center; font-size: 14px; flex-shrink: 0; }
  .tl-content { flex: 1; }
  .tl-title { font-size: 14px; font-weight: 500; margin-bottom: 3px; }
  .tl-meta { font-size: 12px; color: var(--muted2); }

  /* Medication Schedule bar */
  .med-bar { display: flex; align-items: center; gap: 10px; padding: 10px 0; border-bottom: 1px solid var(--border); }
  .med-name { min-width: 110px; font-size: 13px; font-weight: 500; }
  .med-dose { font-size: 11px; color: var(--muted); }
  .med-track { flex: 1; display: flex; align-items: center; gap: 4px; }
  .med-seg { height: 4px; border-radius: 2px; }

  /* Sidebar nav for hospital */
  .hosp-layout { display: flex; min-height: calc(100vh - 64px); }
  .sidebar { width: 220px; background: var(--bg2); border-right: 1px solid var(--border); padding: 20px 12px; flex-shrink: 0; display: flex; flex-direction: column; gap: 4px; }
  .sidebar-item { display: flex; align-items: center; gap: 10px; padding: 9px 12px; border-radius: 8px; font-size: 13px; cursor: pointer; color: var(--muted2); transition: all .15s; }
  .sidebar-item:hover { background: var(--card); color: var(--text); }
  .sidebar-item.active { background: var(--blue-glow); color: var(--blue-bright); border: 1px solid rgba(59,130,246,.2); }
  .sidebar-section { font-size: 10px; text-transform: uppercase; letter-spacing: .1em; color: var(--muted); padding: 12px 12px 4px; }
  .main-content { flex: 1; padding: 28px; overflow: auto; }

  /* Tags */
  .tag { display: inline-flex; align-items: center; padding: 3px 10px; border-radius: 20px; font-size: 11px; font-weight: 500; }
  .tag-green { background: rgba(34,197,94,.15); color: var(--green); }
  .tag-yellow { background: rgba(234,179,8,.15); color: var(--yellow); }
  .tag-red { background: rgba(239,68,68,.15); color: var(--red); }
  .tag-blue { background: rgba(59,130,246,.15); color: var(--blue-bright); }

  /* Charts (CSS-based) */
  .bar-chart { display: flex; align-items: flex-end; gap: 6px; height: 100px; padding-top: 10px; }
  .bar-col { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 4px; }
  .bar { width: 100%; border-radius: 4px 4px 0 0; transition: height .3s; }
  .bar-label { font-size: 10px; color: var(--muted); }

  /* Donut */
  .donut-wrap { display: flex; align-items: center; gap: 20px; }
  .donut-legend { display: flex; flex-direction: column; gap: 8px; }
  .legend-item { display: flex; align-items: center; gap: 8px; font-size: 12px; }
  .legend-dot { width: 8px; height: 8px; border-radius: 50%; }

  /* Last updated */
  .last-updated { display: flex; align-items: center; gap: 6px; font-size: 11px; color: var(--muted); }
  .pulse { width: 6px; height: 6px; border-radius: 50%; background: var(--green); animation: pulse 2s infinite; }
  @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.5;transform:scale(1.3)} }

  /* Section header */
  .sec-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; }
  .sec-title { font-size: 15px; font-weight: 600; display: flex; align-items: center; gap: 8px; }

  /* Responsive tweaks */
  @media (max-width: 768px) {
    .detail-grid { grid-template-columns: 1fr; }
    .sidebar { display: none; }
    .page { padding: 16px; }
  }

  /* Fade in */
  @keyframes fadeUp { from { opacity:0; transform:translateY(14px); } to { opacity:1; transform:translateY(0); } }
  .fade-up { animation: fadeUp .35s ease forwards; }
`;

// ─── MOCK DATA ─────────────────────────────────────────────────────────────────
const HOSPITALS = [
  { id: 1, name: "Apollo Hospitals", city: "Ahmedabad", status: "green", total: 500, available: 180, icu: 42, oxygen: 95, ventilator: 18, phone: "+91 79 6670 0000", address: "Plot No 1A, GIDC Estate, Bhat, Gandhinagar", updated: "2 mins ago" },
  { id: 2, name: "Sterling Hospital", city: "Rajkot", status: "yellow", total: 300, available: 45, icu: 8, oxygen: 22, ventilator: 4, phone: "+91 281 2468 123", address: "Off 150 Ft Ring Road, Rajkot", updated: "5 mins ago" },
  { id: 3, name: "AIIMS Gandhinagar", city: "Gandhinagar", status: "green", total: 850, available: 320, icu: 88, oxygen: 160, ventilator: 34, phone: "+91 79 2326 8700", address: "Sector 6, Gandhinagar", updated: "1 min ago" },
  { id: 4, name: "Civil Hospital", city: "Surat", status: "red", total: 1200, available: 12, icu: 2, oxygen: 8, ventilator: 1, phone: "+91 261 2571 234", address: "Ring Road, Surat", updated: "8 mins ago" },
  { id: 5, name: "Kiran Hospital", city: "Surat", status: "green", total: 400, available: 210, icu: 55, oxygen: 110, ventilator: 22, phone: "+91 261 3999 900", address: "Majura Gate, Surat", updated: "3 mins ago" },
  { id: 6, name: "Zydus Hospital", city: "Ahmedabad", status: "yellow", total: 600, available: 60, icu: 14, oxygen: 38, ventilator: 7, phone: "+91 79 6619 0200", address: "SG Highway, Ahmedabad", updated: "11 mins ago" },
];

const LOG_DATA = [
  { id: 1, action: "Bed count updated", hospital: "Apollo Hospitals", time: "Today, 10:32 AM", icon: "🛏️", color: "var(--blue-glow)" },
  { id: 2, action: "ICU beds updated", hospital: "Sterling Hospital", time: "Today, 09:15 AM", icon: "🏥", color: "rgba(234,179,8,.15)" },
  { id: 3, action: "Oxygen beds updated", hospital: "AIIMS Gandhinagar", time: "Today, 08:00 AM", icon: "💊", color: "rgba(34,197,94,.15)" },
  { id: 4, action: "Ventilator updated", hospital: "Civil Hospital", time: "Yesterday, 11:45 PM", icon: "⚡", color: "rgba(239,68,68,.15)" },
  { id: 5, action: "Bed count updated", hospital: "Kiran Hospital", time: "Yesterday, 08:30 PM", icon: "🛏️", color: "var(--blue-glow)" },
];

// ─── COMPONENTS ────────────────────────────────────────────────────────────────

function Sparkline({ color = "#3b82f6" }) {
  const pts = [30,18,24,12,28,8,22,15,26,10,20,5].map((y, i) => `${i * 18},${32 - y}`).join(" ");
  return (
    <svg className="spark-svg" viewBox="0 0 198 36" fill="none">
      <polyline points={pts} stroke={color} strokeWidth="2" fill="none" strokeLinejoin="round" />
    </svg>
  );
}

function BarChart({ data }) {
  const max = Math.max(...data.map(d => d.val));
  return (
    <div className="bar-chart">
      {data.map((d, i) => (
        <div key={i} className="bar-col">
          <div className="bar" style={{ height: `${(d.val / max) * 80}px`, background: d.color || "var(--blue)" }} />
          <span className="bar-label">{d.label}</span>
        </div>
      ))}
    </div>
  );
}

function StatusBadge({ status }) {
  const map = { green: ["Available", "tag-green"], yellow: ["Limited", "tag-yellow"], red: ["Full", "tag-red"] };
  const [label, cls] = map[status] || ["Unknown", "tag-blue"];
  return <span className={`tag ${cls}`}>{label}</span>;
}

function StatusDot({ status }) {
  return <span className={`status-dot status-${status}`} />;
}

function ProgressBar({ val, total, color }) {
  const pct = Math.min(100, Math.round((val / total) * 100));
  const c = pct > 80 ? "var(--red)" : pct > 50 ? "var(--yellow)" : "var(--green)";
  return (
    <div className="progress-bar-bg">
      <div className="progress-bar-fill" style={{ width: `${pct}%`, background: color || c }} />
    </div>
  );
}

// ─── USER SIDE PAGES ───────────────────────────────────────────────────────────

function UserDashboard({ onNavigate }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const filters = ["All", "General Beds", "ICU Beds", "Oxygen Beds", "Ventilator Beds"];

  const filtered = HOSPITALS.filter(h =>
    (search === "" || h.city.toLowerCase().includes(search.toLowerCase()) || h.name.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="page fade-up">
      <div className="page-title">Your Health Update 🏥</div>
      <div className="page-sub">Here's what we've found in the latest check-up. Real-time bed availability across Gujarat.</div>

      {/* Vitals row */}
      <div className="stat-grid" style={{ marginBottom: 24 }}>
        {[
          { label: "🫀 Blood Pressure", val: "120/80", unit: "Bpm" },
          { label: "💧 Oxygen Saturation", val: "98%", unit: "SpO₂" },
          { label: "🌡️ Body Temperature", val: "36.8", unit: "°C" },
          { label: "🏥 Total Hospitals", val: HOSPITALS.length.toString(), unit: "tracked" },
        ].map((s, i) => (
          <div key={i} className="stat-card">
            <div className="stat-label">{s.label}</div>
            <div><span className="stat-value">{s.val}</span><span className="stat-unit">{s.unit}</span></div>
            {i < 3 && <div className="sparkline"><Sparkline color={i === 2 ? "#22c55e" : "#3b82f6"} /></div>}
          </div>
        ))}
      </div>

      {/* Search + Filter */}
      <div className="filter-bar">
        <div className="search-big">
          <span>🔍</span>
          <input placeholder="Search hospital or city..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        {filters.map(f => (
          <button key={f} className={`filter-btn ${filter === f ? "active" : ""}`} onClick={() => setFilter(f)}>{f}</button>
        ))}
      </div>

      {/* Hospital grid */}
      <div className="hospital-grid">
        {filtered.map(h => (
          <HospitalCard key={h.id} h={h} onNavigate={onNavigate} />
        ))}
      </div>
    </div>
  );
}

function HospitalCard({ h, onNavigate }) {
  return (
    <div className="hospital-card fade-up" onClick={() => onNavigate("user-detail", h)}>
      <div className="hcard-header">
        <div>
          <div className="hcard-name">{h.name}</div>
          <div className="hcard-loc">📍 {h.city}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
          <StatusBadge status={h.status} />
          <div className="last-updated"><div className="pulse" />{h.updated}</div>
        </div>
      </div>
      <div className="bed-mini-grid">
        {[
          { label: "General", val: h.available, color: "var(--text)" },
          { label: "ICU", val: h.icu, color: "var(--yellow)" },
          { label: "Oxygen", val: h.oxygen, color: "var(--blue-bright)" },
          { label: "Ventilator", val: h.ventilator, color: "var(--red)" },
        ].map((b, i) => (
          <div key={i} className="bed-mini">
            <div className="bed-mini-label">{b.label}</div>
            <div className="bed-mini-val" style={{ color: b.color }}>{b.val}</div>
          </div>
        ))}
      </div>
      <div className="btn-row" onClick={e => e.stopPropagation()}>
        <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => onNavigate("user-detail", h)}>View Details</button>
        <button className="btn btn-danger">🚨 Emergency</button>
      </div>
    </div>
  );
}

function HospitalList({ onNavigate }) {
  return (
    <div className="page fade-up">
      <div className="page-title">Hospital List</div>
      <div className="page-sub">Browse all registered hospitals and their real-time bed availability.</div>
      <div className="hospital-grid">
        {HOSPITALS.map(h => <HospitalCard key={h.id} h={h} onNavigate={onNavigate} />)}
      </div>
    </div>
  );
}

function HospitalDetail({ hospital, onBack }) {
  const h = hospital;
  const occ = h.total - h.available;
  return (
    <div className="page fade-up">
      <button className="btn btn-outline btn-sm" style={{ marginBottom: 16 }} onClick={onBack}>← Back</button>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
        <div className="page-title" style={{ margin: 0 }}>{h.name}</div>
        <StatusBadge status={h.status} />
      </div>
      <div className="page-sub">📍 {h.address} &nbsp;·&nbsp; Last updated {h.updated}</div>

      <div className="detail-grid">
        {/* Bed Info */}
        <div className="card">
          <div className="sec-header"><div className="sec-title">🛏️ Bed Availability</div></div>
          {[
            { label: "Total Beds", val: h.total, color: "var(--muted2)" },
            { label: "Available Beds", val: h.available, color: "var(--green)" },
            { label: "Occupied Beds", val: occ, color: "var(--red)" },
            { label: "ICU Beds", val: h.icu, color: "var(--yellow)" },
            { label: "Oxygen Beds", val: h.oxygen, color: "var(--blue-bright)" },
            { label: "Ventilator Beds", val: h.ventilator, color: "var(--red)" },
          ].map((r, i) => (
            <div key={i} className="info-row">
              <span className="info-label">{r.label}</span>
              <span className="info-val" style={{ color: r.color }}>{r.val}</span>
            </div>
          ))}
          <div style={{ marginTop: 16 }}>
            <div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 6 }}>Occupancy Rate</div>
            <ProgressBar val={occ} total={h.total} />
            <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 4, textAlign: "right" }}>{Math.round((occ/h.total)*100)}% occupied</div>
          </div>
        </div>

        {/* Contact + Actions */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div className="card">
            <div className="sec-header"><div className="sec-title">📞 Contact</div></div>
            <div className="info-row">
              <span className="info-label">Phone</span>
              <span className="info-val" style={{ fontFamily: "var(--mono)", fontSize: 13 }}>{h.phone}</span>
            </div>
            <div className="info-row">
              <span className="info-label">City</span>
              <span className="info-val">{h.city}</span>
            </div>
            <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 8 }}>
              <button className="btn btn-primary btn-full">📋 Request Admission</button>
              <button className="btn btn-danger btn-full">🚨 Emergency Call</button>
            </div>
          </div>

          {/* Map placeholder */}
          <div className="map-placeholder">
            <div className="map-grid" />
            <div className="map-pin">📍</div>
            <span style={{ fontSize: 13, fontWeight: 500 }}>{h.name}</span>
            <span style={{ fontSize: 11 }}>{h.city}, Gujarat</span>
          </div>
        </div>
      </div>

      {/* Bed visual bars */}
      <div className="card" style={{ marginTop: 20 }}>
        <div className="sec-header"><div className="sec-title">📊 Bed Distribution</div></div>
        <BarChart data={[
          { label: "General", val: h.available, color: "var(--green)" },
          { label: "ICU", val: h.icu, color: "var(--yellow)" },
          { label: "Oxygen", val: h.oxygen, color: "var(--blue-bright)" },
          { label: "Ventilator", val: h.ventilator, color: "var(--red)" },
          { label: "Occupied", val: occ, color: "var(--card2)" },
        ]} />
      </div>
    </div>
  );
}

// ─── HOSPITAL SIDE PAGES ───────────────────────────────────────────────────────

function HospitalLogin({ onLogin }) {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  return (
    <div className="login-wrap">
      <div className="login-card fade-up">
        <div className="login-logo">
          <div className="logo-icon">🏥</div>
          <span>Helathsite</span>
        </div>
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 6 }}>Hospital Portal</div>
          <div style={{ fontSize: 13, color: "var(--muted2)" }}>Sign in to manage your beds</div>
        </div>
        <div className="form-group">
          <label className="form-label">Hospital Email</label>
          <input className="form-input" type="email" placeholder="admin@hospital.com" value={email} onChange={e => setEmail(e.target.value)} />
        </div>
        <div className="form-group">
          <label className="form-label">Password</label>
          <input className="form-input" type="password" placeholder="••••••••" value={pass} onChange={e => setPass(e.target.value)} />
        </div>
        <button className="btn btn-primary btn-full" style={{ marginTop: 8, padding: "11px" }} onClick={onLogin}>Sign In →</button>
        <div style={{ textAlign: "center", marginTop: 16, fontSize: 12, color: "var(--muted)" }}>Demo: any credentials work</div>
      </div>
    </div>
  );
}

function HospitalDashboardPage() {
  const h = HOSPITALS[0];
  return (
    <div className="main-content fade-up">
      <div className="page-title">Dashboard</div>
      <div className="page-sub">Overview of your hospital's bed availability and recent activity.</div>

      <div className="stat-grid">
        {[
          { label: "🛏️ Total Beds", val: h.total, color: "var(--text)" },
          { label: "✅ Available", val: h.available, color: "var(--green)" },
          { label: "🏥 ICU Beds", val: h.icu, color: "var(--yellow)" },
          { label: "💨 Oxygen", val: h.oxygen, color: "var(--blue-bright)" },
          { label: "⚡ Ventilator", val: h.ventilator, color: "var(--red)" },
        ].map((s, i) => (
          <div key={i} className="stat-card">
            <div className="stat-label">{s.label}</div>
            <div className="stat-value" style={{ color: s.color }}>{s.val}</div>
            <div className="sparkline"><Sparkline color={s.color === "var(--text)" ? "#6b7280" : s.color} /></div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        <div className="card">
          <div className="sec-header"><div className="sec-title">📊 Weekly Bed Usage</div></div>
          <BarChart data={[
            { label: "Mon", val: 320 }, { label: "Tue", val: 280 }, { label: "Wed", val: 410 },
            { label: "Thu", val: 360 }, { label: "Fri", val: 290 }, { label: "Sat", val: 180 }, { label: "Sun", val: 210 },
          ]} />
        </div>
        <div className="card">
          <div className="sec-header"><div className="sec-title">🏥 Bed Types</div></div>
          <div className="donut-wrap" style={{ marginTop: 10 }}>
            <svg width="100" height="100" viewBox="0 0 36 36">
              <circle cx="18" cy="18" r="14" fill="none" stroke="var(--card2)" strokeWidth="4" />
              <circle cx="18" cy="18" r="14" fill="none" stroke="var(--green)" strokeWidth="4" strokeDasharray="44 44" strokeDashoffset="0" transform="rotate(-90 18 18)" />
              <circle cx="18" cy="18" r="14" fill="none" stroke="var(--yellow)" strokeWidth="4" strokeDasharray="20 68" strokeDashoffset="-44" transform="rotate(-90 18 18)" />
              <circle cx="18" cy="18" r="14" fill="none" stroke="var(--blue-bright)" strokeWidth="4" strokeDasharray="22 66" strokeDashoffset="-64" transform="rotate(-90 18 18)" />
            </svg>
            <div className="donut-legend">
              {[["var(--green)","General",h.available],["var(--yellow)","ICU",h.icu],["var(--blue-bright)","Oxygen",h.oxygen],["var(--red)","Ventilator",h.ventilator]].map(([c,l,v]) => (
                <div key={l} className="legend-item"><div className="legend-dot" style={{ background: c }} />{l}: <strong>{v}</strong></div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="card" style={{ marginTop: 20 }}>
        <div className="sec-header"><div className="sec-title">🕒 Recent Activity</div></div>
        <div className="timeline">
          {LOG_DATA.slice(0,3).map(t => (
            <div key={t.id} className="tl-item">
              <div className="tl-dot" style={{ background: t.color }}>{t.icon}</div>
              <div className="tl-content">
                <div className="tl-title">{t.action}</div>
                <div className="tl-meta">{t.hospital} · {t.time}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function UpdateBedsPage() {
  const [beds, setBeds] = useState({ general: 180, icu: 42, oxygen: 95, ventilator: 18 });
  const [saved, setSaved] = useState(false);

  const handle = (k, v) => setBeds(p => ({ ...p, [k]: Number(v) }));
  const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };

  return (
    <div className="main-content fade-up">
      <div className="page-title">Update Bed Availability</div>
      <div className="page-sub">Update your hospital's current bed numbers. Changes reflect immediately on the patient portal.</div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, maxWidth: 700 }}>
        {[
          { key: "general", label: "🛏️ General Beds Available", color: "var(--green)" },
          { key: "icu", label: "🏥 ICU Beds Available", color: "var(--yellow)" },
          { key: "oxygen", label: "💨 Oxygen Beds Available", color: "var(--blue-bright)" },
          { key: "ventilator", label: "⚡ Ventilator Beds Available", color: "var(--red)" },
        ].map(f => (
          <div key={f.key} className="card">
            <div className="form-label" style={{ marginBottom: 8, color: f.color }}>{f.label}</div>
            <input
              type="number" className="form-input"
              value={beds[f.key]}
              onChange={e => handle(f.key, e.target.value)}
              style={{ fontSize: 28, fontFamily: "var(--mono)", color: f.color, background: "var(--card2)", textAlign: "center" }}
            />
          </div>
        ))}
      </div>

      <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
        <button className="btn btn-primary" style={{ padding: "10px 32px" }} onClick={handleSave}>
          {saved ? "✅ Saved!" : "Update Availability"}
        </button>
        <button className="btn btn-outline">Cancel</button>
      </div>
    </div>
  );
}

function BedStatusPage() {
  const [editing, setEditing] = useState(null);
  return (
    <div className="main-content fade-up">
      <div className="page-title">Bed Status Management</div>
      <div className="page-sub">View and manage current bed availability across all departments.</div>
      <div className="card">
        <table>
          <thead>
            <tr>
              <th>Department</th><th>Total</th><th>Available</th><th>Occupied</th><th>Status</th><th>Action</th>
            </tr>
          </thead>
          <tbody>
            {[
              { dept: "General Ward", total: 200, avail: 80 },
              { dept: "ICU", total: 60, avail: 42 },
              { dept: "Oxygen Ward", total: 120, avail: 95 },
              { dept: "Ventilator Unit", total: 25, avail: 18 },
              { dept: "Emergency", total: 40, avail: 15 },
            ].map((r, i) => {
              const pct = r.avail / r.total;
              const status = pct > 0.4 ? "green" : pct > 0.15 ? "yellow" : "red";
              return (
                <tr key={i}>
                  <td style={{ fontWeight: 500 }}>{r.dept}</td>
                  <td style={{ fontFamily: "var(--mono)" }}>{r.total}</td>
                  <td style={{ fontFamily: "var(--mono)", color: "var(--green)" }}>{r.avail}</td>
                  <td style={{ fontFamily: "var(--mono)", color: "var(--red)" }}>{r.total - r.avail}</td>
                  <td><StatusBadge status={status} /></td>
                  <td>
                    <button className="btn btn-outline btn-sm" onClick={() => setEditing(i)}>
                      {editing === i ? "✏️ Editing..." : "✏️ Edit"}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ActivityLogPage() {
  return (
    <div className="main-content fade-up">
      <div className="page-title">Activity Log</div>
      <div className="page-sub">Timeline of all bed availability updates made through the portal.</div>
      <div className="card">
        <div className="timeline">
          {LOG_DATA.map(t => (
            <div key={t.id} className="tl-item">
              <div className="tl-dot" style={{ background: t.color }}>{t.icon}</div>
              <div className="tl-content">
                <div className="tl-title">{t.action}</div>
                <div className="tl-meta">{t.hospital} · {t.time}</div>
              </div>
              <span className="tag tag-blue" style={{ alignSelf: "flex-start" }}>Logged</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── HOSPITAL SIDEBAR LAYOUT ───────────────────────────────────────────────────
const HOSPITAL_NAV = [
  { id: "h-dashboard", label: "Dashboard", icon: "📊" },
  { id: "h-update", label: "Update Beds", icon: "✏️" },
  { id: "h-status", label: "Bed Status", icon: "🛏️" },
  { id: "h-log", label: "Activity Log", icon: "📋" },
];

function HospitalSide({ onLogout }) {
  const [page, setPage] = useState("h-dashboard");
  return (
    <div className="hosp-layout">
      <div className="sidebar">
        <div style={{ padding: "4px 12px 16px", borderBottom: "1px solid var(--border)", marginBottom: 8 }}>
          <div style={{ fontSize: 13, fontWeight: 600 }}>Apollo Hospitals</div>
          <div style={{ fontSize: 11, color: "var(--muted)" }}>Ahmedabad</div>
        </div>
        <div className="sidebar-section">Main</div>
        {HOSPITAL_NAV.map(n => (
          <div key={n.id} className={`sidebar-item ${page === n.id ? "active" : ""}`} onClick={() => setPage(n.id)}>
            <span>{n.icon}</span> {n.label}
          </div>
        ))}
        <div style={{ marginTop: "auto" }}>
          <div className="sidebar-item" onClick={onLogout}><span>🚪</span> Logout</div>
        </div>
      </div>
      {page === "h-dashboard" && <HospitalDashboardPage />}
      {page === "h-update" && <UpdateBedsPage />}
      {page === "h-status" && <BedStatusPage />}
      {page === "h-log" && <ActivityLogPage />}
    </div>
  );
}

// ─── TOP NAV ───────────────────────────────────────────────────────────────────
const USER_NAV = [
  { id: "user-home", label: "Dashboard" },
  { id: "user-hospitals", label: "Hospitals" },
  { id: "user-alerts", label: "Alerts" },
];

function TopNav({ mode, activePage, onNav, onSwitchMode, isLoggedIn }) {
  return (
    <nav className="topnav">
      <div className="logo">
        <div className="logo-icon">🏥</div>
        <span>Helathsite</span>
      </div>
      {mode === "user" ? (
        USER_NAV.map(n => (
          <button key={n.id} className={`nav-pill ${activePage === n.id ? "active" : ""}`} onClick={() => onNav(n.id)}>{n.label}</button>
        ))
      ) : (
        <span style={{ fontSize: 13, color: "var(--blue-bright)", fontWeight: 600 }}>🏥 Hospital Portal</span>
      )}
      <div className="nav-right">
        <div className="search-box">
          <span style={{ fontSize: 13 }}>🔍</span>
          <input placeholder="Search..." />
        </div>
        <div className="badge-btn"><span>🔔</span><div className="badge-dot" /></div>
        {mode === "user" ? (
          <button className="btn btn-outline btn-sm" onClick={() => onSwitchMode("hospital")}>Hospital Login →</button>
        ) : (
          <button className="btn btn-outline btn-sm" onClick={() => onSwitchMode("user")}>← User View</button>
        )}
        <div className="avatar">👤</div>
      </div>
    </nav>
  );
}

// ─── APP ROOT ──────────────────────────────────────────────────────────────────
export default function App() {
  const [mode, setMode] = useState("user"); // "user" | "hospital"
  const [page, setPage] = useState("user-home");
  const [selectedHospital, setSelectedHospital] = useState(null);
  const [hospitalLoggedIn, setHospitalLoggedIn] = useState(false);

  const navigate = (p, data) => {
    setPage(p);
    if (data) setSelectedHospital(data);
  };

  const switchMode = (m) => {
    setMode(m);
    if (m === "user") { setPage("user-home"); setHospitalLoggedIn(false); }
  };

  const showNav = !(mode === "hospital" && !hospitalLoggedIn);

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        {showNav && (
          <TopNav
            mode={mode}
            activePage={page}
            onNav={navigate}
            onSwitchMode={switchMode}
            isLoggedIn={hospitalLoggedIn}
          />
        )}

        {mode === "user" && (
          <>
            {page === "user-home" && <UserDashboard onNavigate={navigate} />}
            {page === "user-hospitals" && <HospitalList onNavigate={navigate} />}
            {page === "user-detail" && selectedHospital && (
              <HospitalDetail hospital={selectedHospital} onBack={() => setPage("user-hospitals")} />
            )}
            {page === "user-alerts" && (
              <div className="page fade-up">
                <div className="page-title">Alerts</div>
                <div className="page-sub">Critical bed availability notifications.</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {HOSPITALS.filter(h => h.status !== "green").map(h => (
                    <div key={h.id} className="card" style={{ display: "flex", alignItems: "center", gap: 14 }}>
                      <StatusDot status={h.status} />
                      <div>
                        <div style={{ fontWeight: 600 }}>{h.name}</div>
                        <div style={{ fontSize: 12, color: "var(--muted2)" }}>{h.city} · {h.status === "red" ? "Beds Full" : "Limited Beds"} · {h.available} available</div>
                      </div>
                      <button className="btn btn-outline btn-sm" style={{ marginLeft: "auto" }} onClick={() => navigate("user-detail", h)}>View →</button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}

        {mode === "hospital" && (
          hospitalLoggedIn
            ? <HospitalSide onLogout={() => { setHospitalLoggedIn(false); }} />
            : <HospitalLogin onLogin={() => setHospitalLoggedIn(true)} />
        )}
      </div>
    </>
  );
}
