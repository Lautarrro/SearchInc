import React, { useState, useMemo } from "react";

// ──────────────────────────────────────────────────────────────────────────
//  VIDRIERA — Prototipo
//  La vidriera digital de todas las inmobiliarias de la zona, en una búsqueda.
//  Datos de ejemplo (mock). En producción cada propiedad entra normalizada
//  desde su fuente (carga directa de la inmobiliaria, API tipo Tokko/Xintel,
//  o parseo del posteo de Instagram).
// ──────────────────────────────────────────────────────────────────────────

const NOW = new Date("2026-06-30T12:00:00");

const INMOBILIARIAS = [
  "Schwab Propiedades",
  "Ditz Propiedades",
  "Cerro Largo Inmobiliaria",
  "Del Centro Negocios",
  "Sierra Chica Propiedades",
  "Loma Negra Inmobiliaria",
];

const ESTADOS = ["A estrenar", "Excelente", "Muy bueno", "Bueno", "A refaccionar"];

// daysAgo = hace cuántos días se publicó (para el filtro de fecha)
const DATA = [
  { id: 1,  inmo: 0, tipo: "Departamento", op: "Venta", amb: 1, m2: 38,  barrio: "Microcentro",  estado: "Excelente",    precio: 46000,  moneda: "USD", daysAgo: 0,  fuente: "Web" },
  { id: 2,  inmo: 1, tipo: "Departamento", op: "Venta", amb: 2, m2: 58,  barrio: "Centro",       estado: "Muy bueno",    precio: 68000,  moneda: "USD", daysAgo: 1,  fuente: "Instagram" },
  { id: 3,  inmo: 2, tipo: "Casa",         op: "Venta", amb: 3, m2: 110, barrio: "Pueblo Nuevo", estado: "Bueno",        precio: 124000, moneda: "USD", daysAgo: 2,  fuente: "Web" },
  { id: 4,  inmo: 0, tipo: "Departamento", op: "Venta", amb: 3, m2: 84,  barrio: "Centro",       estado: "A estrenar",   precio: 105000, moneda: "USD", daysAgo: 3,  fuente: "Web" },
  { id: 5,  inmo: 3, tipo: "PH",           op: "Venta", amb: 2, m2: 70,  barrio: "San Vicente",  estado: "Muy bueno",    precio: 79000,  moneda: "USD", daysAgo: 4,  fuente: "Instagram" },
  { id: 6,  inmo: 4, tipo: "Casa",         op: "Venta", amb: 4, m2: 175, barrio: "Sierra Chica", estado: "Excelente",    precio: 198000, moneda: "USD", daysAgo: 5,  fuente: "Web" },
  { id: 7,  inmo: 1, tipo: "Departamento", op: "Venta", amb: 1, m2: 35,  barrio: "Microcentro",  estado: "Bueno",        precio: 41000,  moneda: "USD", daysAgo: 6,  fuente: "Instagram" },
  { id: 8,  inmo: 5, tipo: "Casa",         op: "Venta", amb: 5, m2: 240, barrio: "Belgrano",     estado: "Muy bueno",    precio: 255000, moneda: "USD", daysAgo: 8,  fuente: "Web" },
  { id: 9,  inmo: 2, tipo: "Departamento", op: "Venta", amb: 2, m2: 62,  barrio: "Centro",       estado: "A refaccionar",precio: 52000,  moneda: "USD", daysAgo: 9,  fuente: "Instagram" },
  { id: 10, inmo: 3, tipo: "Casa",         op: "Venta", amb: 3, m2: 130, barrio: "Lourdes",      estado: "Bueno",        precio: 142000, moneda: "USD", daysAgo: 11, fuente: "Web" },
  { id: 11, inmo: 0, tipo: "PH",           op: "Venta", amb: 3, m2: 95,  barrio: "Pueblo Nuevo", estado: "Excelente",    precio: 118000, moneda: "USD", daysAgo: 13, fuente: "Web" },
  { id: 12, inmo: 4, tipo: "Departamento", op: "Venta", amb: 2, m2: 55,  barrio: "Microcentro",  estado: "Muy bueno",    precio: 64000,  moneda: "USD", daysAgo: 15, fuente: "Instagram" },
  { id: 13, inmo: 5, tipo: "Lote",         op: "Venta", amb: 0, m2: 400, barrio: "Sierra Chica", estado: "A estrenar",   precio: 38000,  moneda: "USD", daysAgo: 18, fuente: "Web" },
  { id: 14, inmo: 1, tipo: "Casa",         op: "Venta", amb: 4, m2: 160, barrio: "Belgrano",     estado: "A refaccionar",precio: 109000, moneda: "USD", daysAgo: 21, fuente: "Instagram" },
  { id: 15, inmo: 2, tipo: "Departamento", op: "Venta", amb: 3, m2: 88,  barrio: "Centro",       estado: "Excelente",    precio: 98000,  moneda: "USD", daysAgo: 25, fuente: "Web" },
  { id: 16, inmo: 3, tipo: "Casa",         op: "Venta", amb: 3, m2: 120, barrio: "Villa Mailín", estado: "Muy bueno",    precio: 136000, moneda: "USD", daysAgo: 29, fuente: "Web" },
  { id: 17, inmo: 0, tipo: "Departamento", op: "Alquiler", amb: 2, m2: 56, barrio: "Centro",     estado: "Muy bueno",    precio: 420000, moneda: "ARS", daysAgo: 2,  fuente: "Instagram" },
  { id: 18, inmo: 4, tipo: "Departamento", op: "Alquiler", amb: 1, m2: 34, barrio: "Microcentro",estado: "Bueno",        precio: 290000, moneda: "ARS", daysAgo: 5,  fuente: "Web" },
  { id: 19, inmo: 5, tipo: "Casa",         op: "Alquiler", amb: 3, m2: 115, barrio: "Lourdes",   estado: "Muy bueno",    precio: 680000, moneda: "ARS", daysAgo: 7,  fuente: "Web" },
  { id: 20, inmo: 2, tipo: "Departamento", op: "Alquiler", amb: 3, m2: 80, barrio: "Pueblo Nuevo",estado: "Excelente",   precio: 590000, moneda: "ARS", daysAgo: 12, fuente: "Instagram" },
  { id: 21, inmo: 1, tipo: "PH",           op: "Venta", amb: 2, m2: 66,  barrio: "San Vicente",  estado: "Bueno",        precio: 71000,  moneda: "USD", daysAgo: 33, fuente: "Instagram" },
  { id: 22, inmo: 5, tipo: "Departamento", op: "Venta", amb: 4, m2: 105, barrio: "Centro",       estado: "Excelente",    precio: 132000, moneda: "USD", daysAgo: 41, fuente: "Web" },
];

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap');

.vd-root { --ink:#23241f; --paper:#ECEAE3; --surface:#ffffff; --green:#14564A; --green-soft:#e4ede9;
  --amber:#C0712B; --muted:#75726a; --line:#ddd9cf; --line-soft:#eceae3;
  font-family:'Inter',system-ui,sans-serif; color:var(--ink); background:var(--paper);
  min-height:100vh; -webkit-font-smoothing:antialiased; box-sizing:border-box; }
.vd-root *, .vd-root *::before, .vd-root *::after { box-sizing:border-box; }
.vd-num { font-family:'Space Grotesk',sans-serif; font-variant-numeric:tabular-nums; }

/* Header */
.vd-header { position:sticky; top:0; z-index:30; background:rgba(236,234,227,.92);
  backdrop-filter:blur(8px); border-bottom:1px solid var(--line); }
.vd-header-in { max-width:1180px; margin:0 auto; padding:14px 20px; display:flex; align-items:center;
  gap:18px; flex-wrap:wrap; }
.vd-brand { display:flex; align-items:baseline; gap:9px; }
.vd-mark { width:22px; height:22px; flex:none; align-self:center; }
.vd-logo { font-family:'Space Grotesk',sans-serif; font-weight:700; font-size:22px; letter-spacing:-.02em; }
.vd-tag { font-size:12.5px; color:var(--muted); margin-left:2px; }
.vd-search { flex:1; min-width:200px; display:flex; align-items:center; gap:8px; background:var(--surface);
  border:1px solid var(--line); border-radius:10px; padding:9px 13px; }
.vd-search input { border:none; outline:none; width:100%; font-size:14.5px; background:transparent; color:var(--ink); font-family:inherit; }
.vd-count { font-family:'Space Grotesk',sans-serif; font-weight:600; font-size:14px; white-space:nowrap; }
.vd-count b { color:var(--green); }

/* Layout */
.vd-body { max-width:1180px; margin:0 auto; padding:22px 20px 60px; display:grid;
  grid-template-columns:268px 1fr; gap:26px; align-items:start; }
.vd-aside { position:sticky; top:84px; }
@media (max-width:860px){ .vd-body{ grid-template-columns:1fr; } .vd-aside{ position:static; } }

/* Filters panel */
.vd-panel { background:var(--surface); border:1px solid var(--line); border-radius:14px; overflow:hidden; }
.vd-panel-head { display:flex; align-items:center; justify-content:space-between; padding:14px 16px;
  border-bottom:1px solid var(--line-soft); }
.vd-panel-head h2 { font-family:'Space Grotesk',sans-serif; font-size:14px; font-weight:600; margin:0; letter-spacing:.01em; }
.vd-clear { border:none; background:none; color:var(--green); font-size:12.5px; cursor:pointer; font-family:inherit;
  font-weight:500; padding:0; }
.vd-clear:disabled { color:var(--muted); opacity:.5; cursor:default; }
.vd-fset { padding:15px 16px; border-bottom:1px solid var(--line-soft); }
.vd-fset:last-child { border-bottom:none; }
.vd-flabel { display:block; font-size:11px; text-transform:uppercase; letter-spacing:.07em; color:var(--muted);
  margin-bottom:10px; font-weight:600; }

/* segmented (operación) */
.vd-seg { display:flex; background:var(--paper); border-radius:9px; padding:3px; gap:3px; }
.vd-seg button { flex:1; border:none; background:none; padding:7px 4px; border-radius:7px; cursor:pointer;
  font-size:13px; font-family:inherit; color:var(--muted); font-weight:500; }
.vd-seg button.on { background:var(--surface); color:var(--ink); box-shadow:0 1px 2px rgba(0,0,0,.08); font-weight:600; }

/* chips */
.vd-chips { display:flex; flex-wrap:wrap; gap:7px; }
.vd-chip { border:1px solid var(--line); background:var(--surface); color:var(--ink); border-radius:8px;
  padding:6px 11px; font-size:13px; cursor:pointer; font-family:inherit; line-height:1; transition:all .12s; }
.vd-chip.on { background:var(--green); border-color:var(--green); color:#fff; font-weight:500; }
.vd-chip-amb { min-width:38px; text-align:center; font-family:'Space Grotesk',sans-serif; font-weight:600; }

/* checkboxes */
.vd-check { display:flex; align-items:center; gap:9px; padding:5px 0; cursor:pointer; font-size:13.5px; }
.vd-check input { appearance:none; -webkit-appearance:none; width:17px; height:17px; border:1.5px solid var(--line);
  border-radius:5px; cursor:pointer; flex:none; position:relative; background:var(--surface); margin:0; }
.vd-check input:checked { background:var(--green); border-color:var(--green); }
.vd-check input:checked::after { content:''; position:absolute; left:5px; top:2px; width:4px; height:8px;
  border:solid #fff; border-width:0 2px 2px 0; transform:rotate(45deg); }

/* price */
.vd-price { display:flex; align-items:center; gap:9px; }
.vd-price-in { flex:1; display:flex; align-items:center; border:1px solid var(--line); border-radius:9px;
  padding:7px 9px; background:var(--surface); }
.vd-price-in span { font-size:12px; color:var(--muted); margin-right:5px; font-weight:600; }
.vd-price-in input { border:none; outline:none; width:100%; font-size:13.5px; font-family:'Space Grotesk',sans-serif;
  font-variant-numeric:tabular-nums; background:transparent; color:var(--ink); }
.vd-price-sep { color:var(--muted); }

/* radios (fecha) */
.vd-radio { display:flex; align-items:center; gap:9px; padding:5px 0; cursor:pointer; font-size:13.5px; }
.vd-radio input { appearance:none; -webkit-appearance:none; width:17px; height:17px; border:1.5px solid var(--line);
  border-radius:50%; cursor:pointer; flex:none; position:relative; background:var(--surface); margin:0; }
.vd-radio input:checked { border-color:var(--green); }
.vd-radio input:checked::after { content:''; position:absolute; inset:3px; border-radius:50%; background:var(--green); }

/* mobile filter toggle */
.vd-ftoggle { display:none; }
@media (max-width:860px){
  .vd-ftoggle { display:flex; align-items:center; justify-content:space-between; width:100%; background:var(--surface);
    border:1px solid var(--line); border-radius:11px; padding:12px 15px; font-family:inherit; font-size:14px;
    font-weight:600; cursor:pointer; color:var(--ink); margin-bottom:14px; }
  .vd-panel.collapsed { display:none; }
}

/* Results */
.vd-toolbar { display:flex; align-items:center; justify-content:space-between; margin-bottom:16px; gap:12px; flex-wrap:wrap; }
.vd-toolbar .vd-legend { font-size:12.5px; color:var(--muted); display:flex; align-items:center; gap:14px; flex-wrap:wrap; }
.vd-dot { display:inline-flex; align-items:center; gap:5px; }
.vd-dot i { width:9px; height:9px; border-radius:3px; display:inline-block; }
.vd-sort { display:flex; align-items:center; gap:7px; font-size:13px; color:var(--muted); }
.vd-sort select { font-family:inherit; font-size:13px; border:1px solid var(--line); border-radius:8px; padding:7px 9px;
  background:var(--surface); color:var(--ink); cursor:pointer; }

.vd-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(248px,1fr)); gap:18px; }
.vd-card { background:var(--surface); border:1px solid var(--line); border-radius:14px; overflow:hidden;
  display:flex; flex-direction:column; transition:transform .14s, box-shadow .14s; }
.vd-card:hover { transform:translateY(-3px); box-shadow:0 10px 26px -12px rgba(20,86,74,.35); }
.vd-photo { position:relative; height:148px; display:flex; align-items:center; justify-content:center; }
.vd-photo svg { width:54px; height:54px; opacity:.5; }
.vd-badge { position:absolute; top:10px; font-size:11px; font-weight:600; padding:4px 9px; border-radius:7px;
  display:flex; align-items:center; gap:5px; line-height:1; }
.vd-badge-src { right:10px; background:rgba(255,255,255,.94); color:var(--ink); }
.vd-badge-src i { width:7px; height:7px; border-radius:50%; }
.vd-badge-est { left:10px; background:rgba(35,36,31,.82); color:#fff; }
.vd-cbody { padding:14px 15px 15px; display:flex; flex-direction:column; gap:8px; flex:1; }
.vd-price-tag { font-family:'Space Grotesk',sans-serif; font-weight:700; font-size:21px; letter-spacing:-.01em; }
.vd-price-tag small { font-size:12px; font-weight:500; color:var(--muted); margin-left:3px; }
.vd-cmeta { font-size:13.5px; color:var(--ink); font-weight:500; }
.vd-cmeta span { color:var(--muted); font-weight:400; }
.vd-csub { font-size:12.5px; color:var(--muted); display:flex; gap:6px; align-items:center; }
.vd-cfoot { margin-top:auto; padding-top:10px; border-top:1px solid var(--line-soft); display:flex;
  align-items:center; justify-content:space-between; }
.vd-inmo { font-size:12px; color:var(--muted); }
.vd-inmo b { color:var(--ink); font-weight:600; display:block; font-size:12.5px; }
.vd-link { font-size:12.5px; color:var(--green); font-weight:600; text-decoration:none; white-space:nowrap; }

/* empty */
.vd-empty { grid-column:1/-1; text-align:center; padding:64px 20px; color:var(--muted); }
.vd-empty h3 { font-family:'Space Grotesk',sans-serif; color:var(--ink); font-size:17px; margin:0 0 8px; }
.vd-empty p { font-size:14px; margin:0; }
`;

const houseSvg = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M3 11.5 12 4l9 7.5" /><path d="M5 10v10h14V10" /><path d="M9.5 20v-6h5v6" /></svg>
);
const flatSvg = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="3" width="14" height="18" rx="1" /><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2" /></svg>
);
const lotSvg = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 20h16" /><path d="M4 20 8 8h8l4 12" /><path d="M9 14h6" /></svg>
);

const PHOTO_TINTS = [
  ["#dfeae6", "#bcd3cb"], ["#e9e3d6", "#d4c6a8"], ["#e1e6ec", "#bcc8d6"],
  ["#ecdfdf", "#d6bcbc"], ["#e6e9d9", "#c8d1a8"], ["#e8e1ea", "#cbbcd6"],
];

function tipoIcon(t) { if (t === "Casa") return houseSvg; if (t === "Lote") return lotSvg; return flatSvg; }

function fechaLabel(d) {
  if (d === 0) return "Publicado hoy";
  if (d === 1) return "hace 1 día";
  if (d < 7) return `hace ${d} días`;
  if (d < 14) return "hace 1 semana";
  if (d < 30) return `hace ${Math.round(d / 7)} semanas`;
  return "hace más de 1 mes";
}

function fmtPrecio(p, moneda) {
  const n = p.toLocaleString("es-AR");
  return moneda === "USD" ? { val: `US$ ${n}`, suf: "" } : { val: `$ ${n}`, suf: "/mes" };
}

const FECHA_OPCIONES = [
  { k: "all", label: "Cualquier fecha", max: Infinity },
  { k: "1", label: "Últimas 24 horas", max: 1 },
  { k: "7", label: "Última semana", max: 7 },
  { k: "15", label: "Últimos 15 días", max: 15 },
  { k: "30", label: "Último mes", max: 30 },
];

const TIPOS = ["Departamento", "Casa", "PH", "Lote"];

export default function App() {
  const [op, setOp] = useState("Venta");
  const [tipos, setTipos] = useState([]);
  const [amb, setAmb] = useState([]);
  const [pmin, setPmin] = useState("");
  const [pmax, setPmax] = useState("");
  const [estados, setEstados] = useState([]);
  const [inmos, setInmos] = useState([]);
  const [fecha, setFecha] = useState("all");
  const [fuente, setFuente] = useState("Todas");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("recientes");
  const [openFilters, setOpenFilters] = useState(false);

  const toggle = (arr, set, v) =>
    set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

  const moneda = op === "Venta" ? "USD" : "ARS";

  const activeCount =
    tipos.length + amb.length + estados.length + inmos.length +
    (pmin ? 1 : 0) + (pmax ? 1 : 0) + (fecha !== "all" ? 1 : 0) +
    (fuente !== "Todas" ? 1 : 0) + (q ? 1 : 0);

  const clearAll = () => {
    setTipos([]); setAmb([]); setPmin(""); setPmax(""); setEstados([]);
    setInmos([]); setFecha("all"); setFuente("Todas"); setQ("");
  };

  const results = useMemo(() => {
    const fMax = FECHA_OPCIONES.find((f) => f.k === fecha)?.max ?? Infinity;
    let r = DATA.filter((d) => {
      if (d.op !== op) return false;
      if (tipos.length && !tipos.includes(d.tipo)) return false;
      if (amb.length) {
        const match = amb.some((a) => (a === 5 ? d.amb >= 5 : d.amb === a));
        if (!match) return false;
      }
      if (pmin && d.precio < Number(pmin)) return false;
      if (pmax && d.precio > Number(pmax)) return false;
      if (estados.length && !estados.includes(d.estado)) return false;
      if (inmos.length && !inmos.includes(d.inmo)) return false;
      if (d.daysAgo > fMax) return false;
      if (fuente !== "Todas" && d.fuente !== fuente) return false;
      if (q) {
        const hay = `${d.barrio} ${d.tipo} ${INMOBILIARIAS[d.inmo]}`.toLowerCase();
        if (!hay.includes(q.toLowerCase())) return false;
      }
      return true;
    });
    r = [...r].sort((a, b) => {
      if (sort === "recientes") return a.daysAgo - b.daysAgo;
      if (sort === "precio-asc") return a.precio - b.precio;
      if (sort === "precio-desc") return b.precio - a.precio;
      if (sort === "amb") return b.amb - a.amb;
      return 0;
    });
    return r;
  }, [op, tipos, amb, pmin, pmax, estados, inmos, fecha, fuente, q, sort]);

  return (
    <div className="vd-root">
      <style>{CSS}</style>

      <header className="vd-header">
        <div className="vd-header-in">
          <div className="vd-brand">
            <svg className="vd-mark" viewBox="0 0 24 24" fill="none" stroke="#14564A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <path d="M3 9h18M9 9v12" />
            </svg>
            <span className="vd-logo">Vidriera</span>
            <span className="vd-tag">· toda la zona, una búsqueda</span>
          </div>
          <label className="vd-search">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#75726a" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></svg>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Buscar por barrio, tipo o inmobiliaria…"
            />
          </label>
          <div className="vd-count">
            <b className="vd-num">{results.length}</b> {results.length === 1 ? "propiedad" : "propiedades"}
          </div>
        </div>
      </header>

      <div className="vd-body">
        {/* ───── Filtros ───── */}
        <aside className="vd-aside">
          <button className="vd-ftoggle" onClick={() => setOpenFilters((v) => !v)}>
            <span>Filtros{activeCount ? ` · ${activeCount} activos` : ""}</span>
            <span>{openFilters ? "▲" : "▼"}</span>
          </button>

          <div className={`vd-panel${!openFilters ? " collapsed" : ""}`}>
            <div className="vd-panel-head">
              <h2>Filtros</h2>
              <button className="vd-clear" onClick={clearAll} disabled={!activeCount}>
                Limpiar todo
              </button>
            </div>

            <div className="vd-fset">
              <label className="vd-flabel">Operación</label>
              <div className="vd-seg">
                {["Venta", "Alquiler"].map((o) => (
                  <button key={o} className={op === o ? "on" : ""} onClick={() => setOp(o)}>{o}</button>
                ))}
              </div>
            </div>

            <div className="vd-fset">
              <label className="vd-flabel">Tipo</label>
              <div className="vd-chips">
                {TIPOS.map((t) => (
                  <button key={t} className={`vd-chip${tipos.includes(t) ? " on" : ""}`} onClick={() => toggle(tipos, setTipos, t)}>{t}</button>
                ))}
              </div>
            </div>

            <div className="vd-fset">
              <label className="vd-flabel">Ambientes</label>
              <div className="vd-chips">
                {[1, 2, 3, 4, 5].map((a) => (
                  <button key={a} className={`vd-chip vd-chip-amb${amb.includes(a) ? " on" : ""}`} onClick={() => toggle(amb, setAmb, a)}>
                    {a === 5 ? "5+" : a}
                  </button>
                ))}
              </div>
            </div>

            <div className="vd-fset">
              <label className="vd-flabel">Precio ({moneda})</label>
              <div className="vd-price">
                <div className="vd-price-in">
                  <span>{moneda === "USD" ? "US$" : "$"}</span>
                  <input className="vd-num" inputMode="numeric" placeholder="mín" value={pmin} onChange={(e) => setPmin(e.target.value.replace(/\D/g, ""))} />
                </div>
                <span className="vd-price-sep">–</span>
                <div className="vd-price-in">
                  <span>{moneda === "USD" ? "US$" : "$"}</span>
                  <input className="vd-num" inputMode="numeric" placeholder="máx" value={pmax} onChange={(e) => setPmax(e.target.value.replace(/\D/g, ""))} />
                </div>
              </div>
            </div>

            <div className="vd-fset">
              <label className="vd-flabel">Estado de la vivienda</label>
              {ESTADOS.map((e) => (
                <label key={e} className="vd-check">
                  <input type="checkbox" checked={estados.includes(e)} onChange={() => toggle(estados, setEstados, e)} />
                  {e}
                </label>
              ))}
            </div>

            <div className="vd-fset">
              <label className="vd-flabel">Inmobiliaria</label>
              {INMOBILIARIAS.map((name, i) => (
                <label key={i} className="vd-check">
                  <input type="checkbox" checked={inmos.includes(i)} onChange={() => toggle(inmos, setInmos, i)} />
                  {name}
                </label>
              ))}
            </div>

            <div className="vd-fset">
              <label className="vd-flabel">Publicado</label>
              {FECHA_OPCIONES.map((f) => (
                <label key={f.k} className="vd-radio">
                  <input type="radio" name="fecha" checked={fecha === f.k} onChange={() => setFecha(f.k)} />
                  {f.label}
                </label>
              ))}
            </div>

            <div className="vd-fset">
              <label className="vd-flabel">Fuente</label>
              <div className="vd-seg">
                {["Todas", "Web", "Instagram"].map((s) => (
                  <button key={s} className={fuente === s ? "on" : ""} onClick={() => setFuente(s)}>{s}</button>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* ───── Resultados ───── */}
        <main>
          <div className="vd-toolbar">
            <div className="vd-legend">
              <span className="vd-dot"><i style={{ background: "#14564A" }} />Web de la inmobiliaria</span>
              <span className="vd-dot"><i style={{ background: "#C0712B" }} />Instagram</span>
            </div>
            <div className="vd-sort">
              <span>Ordenar:</span>
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="recientes">Más recientes</option>
                <option value="precio-asc">Precio: menor a mayor</option>
                <option value="precio-desc">Precio: mayor a menor</option>
                <option value="amb">Más ambientes</option>
              </select>
            </div>
          </div>

          <div className="vd-grid">
            {results.length === 0 && (
              <div className="vd-empty">
                <h3>No hay propiedades que coincidan</h3>
                <p>Probá ampliar el rango de precio o quitar algún filtro.</p>
              </div>
            )}

            {results.map((d) => {
              const tint = PHOTO_TINTS[d.inmo % PHOTO_TINTS.length];
              const precio = fmtPrecio(d.precio, d.moneda);
              const srcColor = d.fuente === "Instagram" ? "#C0712B" : "#14564A";
              return (
                <article key={d.id} className="vd-card">
                  <div className="vd-photo" style={{ background: `linear-gradient(135deg, ${tint[0]}, ${tint[1]})`, color: "#3a3d36" }}>
                    {tipoIcon(d.tipo)}
                    <span className="vd-badge vd-badge-est">{d.estado}</span>
                    <span className="vd-badge vd-badge-src"><i style={{ background: srcColor }} />{d.fuente}</span>
                  </div>
                  <div className="vd-cbody">
                    <div className="vd-price-tag vd-num">{precio.val}<small>{precio.suf}</small></div>
                    <div className="vd-cmeta">
                      {d.tipo} {d.amb > 0 && <span>· {d.amb} amb</span>} <span>· {d.m2} m²</span>
                    </div>
                    <div className="vd-csub">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#75726a" strokeWidth="2"><path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11Z" /><circle cx="12" cy="10" r="2.5" /></svg>
                      {d.barrio} · {fechaLabel(d.daysAgo)}
                    </div>
                    <div className="vd-cfoot">
                      <span className="vd-inmo"><b>{INMOBILIARIAS[d.inmo]}</b></span>
                      <a className="vd-link" href="#" onClick={(e) => e.preventDefault()}>Ver aviso →</a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </main>
      </div>
    </div>
  );
}
