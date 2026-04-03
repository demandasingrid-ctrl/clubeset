import { useState, useRef, useEffect } from "react";

const INITIAL_DATA = {
  admin: { email: "admin@clubeset.com", password: "admin123", name: "Ingrid Cantagesso" },
  brands: [
    { id: 1, email: "marca@bloom.com", password: "marca123", name: "Bloom Cosméticos", letter: "B", category: "Beleza", city: "São Paulo", status: "ativo" },
    { id: 2, email: "marca@tivoli.com", password: "marca456", name: "Tivoli Café", letter: "T", category: "Gastronomia", city: "São Paulo", status: "ativo" },
    { id: 3, email: "marca@urban.com", password: "marca789", name: "Urban Clothes", letter: "U", category: "Moda", city: "Rio de Janeiro", status: "ativo" },
  ],
  influencers: [
    { id: 1, name: "Ana Lima", instagram: "@analima", followers: 8500, niche: "Beleza", city: "São Paulo", engagement: 4.2, score: 92, participations: 7, absences: 0, status: "ativo", plano: "Anual", av: "AL", avgRating: 4.8 },
    { id: 2, name: "Pedro Costa", instagram: "@pedrocosta", followers: 12000, niche: "Gastronomia", city: "São Paulo", engagement: 5.1, score: 88, participations: 5, absences: 1, status: "ativo", plano: "Mensal", av: "PC", avgRating: 4.5 },
    { id: 3, name: "Julia Ramos", instagram: "@juliaramos", followers: 6200, niche: "Moda", city: "Rio de Janeiro", engagement: 6.3, score: 95, participations: 9, absences: 0, status: "ativo", plano: "Único", av: "JR", avgRating: 5.0 },
    { id: 4, name: "Carlos Melo", instagram: "@carlosmelo", followers: 4800, niche: "Fitness", city: "São Paulo", engagement: 3.8, score: 71, participations: 3, absences: 2, status: "inadimplente", plano: "Mensal", av: "CM", avgRating: 3.9 },
    { id: 5, name: "Mariana Souza", instagram: "@marinasouza", followers: 9100, niche: "Lifestyle", city: "Curitiba", engagement: 4.7, score: 83, participations: 4, absences: 1, status: "ativo", plano: "Anual", av: "MS", avgRating: 4.2 },
    { id: 6, name: "Lucas Ferreira", instagram: "@lucasf", followers: 7300, niche: "Tecnologia", city: "Belo Horizonte", engagement: 5.5, score: 79, participations: 2, absences: 0, status: "inativo", plano: "Mensal", av: "LF", avgRating: 4.0 },
  ],
  vagas: [
    { id: 1, brandId: 1, campaign: "Lançamento Linha Glow", description: "Queremos influenciadoras para testar nossa nova linha de skincare.", niche: "Beleza", city: "São Paulo", date: "2025-08-15", benefit: "Kit completo Glow (R$450) + comissão 10%", minFollowers: 5000, status: "ativa", candidates: [1, 2], approved: [1] },
    { id: 2, brandId: 2, campaign: "Brunch de Agosto", description: "Divulgação do nosso brunch especial de verão.", niche: "Gastronomia", city: "São Paulo", date: "2025-08-20", benefit: "Brunch completo para 2 pessoas (R$200)", minFollowers: 3000, status: "ativa", candidates: [2, 5], approved: [] },
    { id: 3, brandId: 3, campaign: "Coleção Outono", description: "Look da nova coleção outono/inverno.", niche: "Moda", city: "Rio de Janeiro", date: "2025-09-01", benefit: "3 peças da coleção (até R$600)", minFollowers: 5000, status: "encerrada", candidates: [3], approved: [3] },
  ],
  payments: [
    { id: 1, influencerId: 1, amount: 300, plan: "Anual", date: "2025-01-15", status: "pago" },
    { id: 2, influencerId: 2, amount: 289, plan: "Mensal", date: "2025-07-01", status: "pago" },
    { id: 3, influencerId: 3, amount: 500, plan: "Único", date: "2025-03-10", status: "pago" },
    { id: 4, influencerId: 4, amount: 289, plan: "Mensal", date: "2025-07-01", status: "pendente" },
    { id: 5, influencerId: 5, amount: 300, plan: "Anual", date: "2025-02-20", status: "pago" },
  ],
  ratings: [
    { id: 1, vagaId: 1, influencerId: 1, brandScore: 5, influencerScore: 4, brandComment: "Conteúdo incrível!", influencerComment: "Experiência ótima." },
    { id: 2, vagaId: 3, influencerId: 3, brandScore: 5, influencerScore: 5, brandComment: "Perfeita!", influencerComment: "Adorei a marca!" },
  ],
};

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&display=swap');
  *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
  :root{
    --or:#f26522;--or2:#f5864a;--pk:#e8286e;--pk2:#f04590;
    --grad:linear-gradient(135deg,#f26522,#e8286e);
    --grad2:linear-gradient(135deg,#f5864a,#f04590);
    --gsoft:linear-gradient(135deg,rgba(242,101,34,.1),rgba(232,40,110,.1));
    --bg:#fdf6f0;--bg2:#fef0ea;--bg3:#fde8de;
    --white:#fff;--card:#fff;
    --border:#f0e0d8;--border2:#e8d0c4;
    --text:#1a0a00;--t2:#6b4a38;--t3:#b08070;--t4:#d4b0a0;
    --green:#22c97a;--gs:rgba(34,201,122,.12);
    --red:#f04848;--rs:rgba(240,72,72,.1);
    --blue:#4870f0;--bs:rgba(72,112,240,.1);
    --font:'Nunito',sans-serif;
    --r:14px;--rl:20px;--rxl:28px;
    --sh:0 2px 16px rgba(242,101,34,.07);
    --shm:0 4px 28px rgba(242,101,34,.13);
  }
  body{font-family:var(--font);background:var(--bg);color:var(--text);font-size:14px}
  ::-webkit-scrollbar{width:4px;height:4px}
  ::-webkit-scrollbar-thumb{background:var(--border2);border-radius:10px}

  .app{display:flex;min-height:100vh}

  /* sidebar */
  .sb{width:218px;min-height:100vh;background:var(--white);border-right:1.5px solid var(--border);display:flex;flex-direction:column;position:fixed;left:0;top:0;bottom:0;z-index:100}
  .sb-logo{padding:22px 18px 16px;border-bottom:1.5px solid var(--border)}
  .sb-lockup{display:flex;align-items:center;gap:10px}
  .sb-box{width:36px;height:36px;border-radius:10px;background:var(--grad);display:flex;align-items:center;justify-content:center;flex-shrink:0}
  .sb-name{font-size:15px;font-weight:900;color:var(--text);letter-spacing:-.3px;line-height:1}
  .sb-name span{background:var(--grad);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
  .sb-tag{font-size:9px;font-weight:700;color:var(--t3);letter-spacing:1.5px;text-transform:uppercase;margin-top:2px}
  .sb-nav{flex:1;padding:12px 10px;display:flex;flex-direction:column;gap:1px;overflow-y:auto}
  .nl{font-size:9px;font-weight:800;color:var(--t4);letter-spacing:2px;text-transform:uppercase;padding:10px 8px 4px}
  .ni{display:flex;align-items:center;gap:9px;padding:8px 10px;border-radius:10px;cursor:pointer;color:var(--t2);font-size:13px;font-weight:700;transition:all .15s;position:relative}
  .ni:hover{background:var(--bg2);color:var(--or)}
  .ni.active{background:var(--gsoft);color:var(--pk)}
  .ni.active::before{content:'';position:absolute;left:0;top:50%;transform:translateY(-50%);width:3px;height:55%;border-radius:0 3px 3px 0;background:var(--grad)}
  .ni-dot{width:4px;height:4px;border-radius:50%;background:var(--grad);flex-shrink:0;margin-left:auto;opacity:0}
  .ni.active .ni-dot{opacity:1;background:var(--pk)}
  .sb-foot{padding:10px;border-top:1.5px solid var(--border)}
  .uc{display:flex;align-items:center;gap:9px;padding:10px 12px;background:var(--bg2);border-radius:12px;border:1.5px solid var(--border)}
  .ua{width:30px;height:30px;border-radius:50%;background:var(--grad);display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:900;color:#fff;flex-shrink:0}
  .un{font-size:12px;font-weight:800;color:var(--text)}
  .ur{font-size:10px;color:var(--t3);font-weight:600}
  .lo{display:flex;align-items:center;gap:8px;padding:7px 12px;border-radius:10px;cursor:pointer;color:var(--t3);font-size:12.5px;font-weight:700;margin-top:4px;transition:all .15s}
  .lo:hover{background:var(--rs);color:var(--red)}

  /* main */
  .main{margin-left:218px;flex:1;min-height:100vh}
  .tb{height:54px;background:var(--white);border-bottom:1.5px solid var(--border);display:flex;align-items:center;justify-content:space-between;padding:0 26px;position:sticky;top:0;z-index:50}
  .tb-badge{display:flex;align-items:center;gap:7px;font-size:14px;font-weight:900}
  .tb-dot{width:6px;height:6px;border-radius:50%;background:var(--grad);flex-shrink:0}
  .tb-r{display:flex;align-items:center;gap:7px}
  .tb-btn{width:32px;height:32px;border-radius:10px;background:var(--bg2);border:1.5px solid var(--border);display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:14px;position:relative;transition:all .15s}
  .tb-btn:hover{border-color:var(--or)}
  .ndot{width:7px;height:7px;border-radius:50%;background:var(--pk);position:absolute;top:-2px;right:-2px;border:1.5px solid #fff}

  /* page */
  .pg{padding:22px 26px;max-width:1280px}
  .ph{margin-bottom:22px;display:flex;justify-content:space-between;align-items:flex-end}
  .pt{font-size:27px;font-weight:900;color:var(--text);line-height:1;letter-spacing:-.5px}
  .pt span{background:var(--grad);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
  .ps{font-size:13px;color:var(--t3);font-weight:600;margin-top:4px}

  /* card */
  .card{background:var(--card);border:1.5px solid var(--border);border-radius:var(--rl);padding:18px;box-shadow:var(--sh)}
  .ct{font-size:14px;font-weight:800;color:var(--text);margin-bottom:14px}

  /* stats */
  .sr{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:18px}
  .sc{background:var(--white);border:1.5px solid var(--border);border-radius:var(--rl);padding:16px 18px;position:relative;overflow:hidden;box-shadow:var(--sh)}
  .sc::after{content:'';position:absolute;bottom:-18px;right:-18px;width:70px;height:70px;border-radius:50%;background:var(--grad);opacity:.05}
  .si{width:38px;height:38px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:17px;margin-bottom:10px}
  .si.o{background:linear-gradient(135deg,rgba(242,101,34,.14),rgba(232,40,110,.14))}
  .si.g{background:var(--gs)}
  .si.b{background:var(--bs)}
  .si.p{background:linear-gradient(135deg,rgba(232,40,110,.12),rgba(240,69,144,.12))}
  .sv{font-size:28px;font-weight:900;color:var(--text);line-height:1;letter-spacing:-1px}
  .sv.gr{background:var(--grad);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
  .sl{font-size:11px;font-weight:800;color:var(--t3);margin-top:3px;text-transform:uppercase;letter-spacing:.5px}
  .sch{font-size:11.5px;font-weight:700;margin-top:7px}
  .sch.up{color:var(--green)}

  /* grid */
  .g2{display:grid;grid-template-columns:1fr 1fr;gap:14px}
  .g3{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}

  /* buttons */
  .btn{display:inline-flex;align-items:center;gap:6px;padding:8px 20px;border-radius:50px;font-size:13px;font-weight:800;cursor:pointer;border:none;transition:all .17s;font-family:var(--font);white-space:nowrap}
  .bp{background:var(--grad);color:#fff;box-shadow:0 4px 16px rgba(232,40,110,.28)}
  .bp:hover{transform:translateY(-1px);box-shadow:0 6px 22px rgba(232,40,110,.38);filter:brightness(1.05)}
  .bo{background:#fff;border:2px solid var(--border2);color:var(--t2)}
  .bo:hover{border-color:var(--or);color:var(--or)}
  .bg{background:var(--bg2);color:var(--t2);border:1.5px solid var(--border)}
  .bg:hover{background:var(--bg3)}
  .bgs{background:var(--gs);color:var(--green);border:1.5px solid rgba(34,201,122,.25)}
  .bsm{padding:5px 13px;font-size:11.5px}
  .blg{padding:12px 28px;font-size:15px}

  /* badge */
  .bdg{display:inline-flex;align-items:center;padding:3px 10px;border-radius:50px;font-size:11px;font-weight:800}
  .b-ativo{background:var(--gs);color:var(--green)}
  .b-inativo{background:var(--bg3);color:var(--t3)}
  .b-inadimplente{background:var(--rs);color:var(--red)}
  .b-pago{background:var(--gs);color:var(--green)}
  .b-pendente{background:rgba(242,101,34,.12);color:var(--or)}
  .b-ativa{background:linear-gradient(135deg,rgba(242,101,34,.1),rgba(232,40,110,.1));color:var(--pk)}
  .b-encerrada{background:var(--bg3);color:var(--t3)}
  .b-anual{background:linear-gradient(135deg,rgba(242,101,34,.1),rgba(232,40,110,.1));color:var(--or)}
  .b-mensal{background:var(--bs);color:var(--blue)}
  .b-unico{background:var(--gs);color:var(--green)}

  /* tag */
  .tag{display:inline-flex;align-items:center;padding:3px 10px;background:var(--bg2);border:1.5px solid var(--border);border-radius:50px;font-size:11.5px;font-weight:700;color:var(--t2);margin-right:4px}

  /* form */
  .fg{display:flex;flex-direction:column;gap:5px}
  .fg.full{grid-column:1/-1}
  .fgrid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
  label{font-size:10.5px;font-weight:800;color:var(--t3);text-transform:uppercase;letter-spacing:1px}
  input,select,textarea{background:var(--bg2);border:1.5px solid var(--border);color:var(--text);padding:9px 13px;border-radius:12px;font-size:13px;font-family:var(--font);font-weight:600;outline:none;transition:border-color .15s;width:100%}
  input:focus,select:focus,textarea:focus{border-color:var(--pk)}
  textarea{resize:vertical;min-height:72px}

  /* table */
  .tw{overflow-x:auto}
  table{width:100%;border-collapse:collapse}
  thead th{text-align:left;padding:8px 13px;font-size:10px;font-weight:800;color:var(--t3);text-transform:uppercase;letter-spacing:1px;border-bottom:1.5px solid var(--border)}
  tbody tr{border-bottom:1.5px solid var(--border);transition:background .1s}
  tbody tr:hover{background:var(--bg2)}
  tbody tr:last-child{border-bottom:none}
  tbody td{padding:11px 13px;font-size:13px;font-weight:600;color:var(--text)}

  /* score bar */
  .sbar{height:5px;background:var(--border);border-radius:3px;overflow:hidden}
  .sf{height:100%;border-radius:3px;background:var(--grad)}

  /* avatar */
  .av{width:36px;height:36px;border-radius:50%;background:var(--grad);display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:900;color:#fff;flex-shrink:0;border:2px solid #fff;box-shadow:0 2px 8px rgba(232,40,110,.22)}

  /* insta ring */
  .ir{border-radius:50%;padding:2.5px;background:linear-gradient(45deg,#f26522,#e8286e,#b052e0);display:inline-flex;flex-shrink:0}
  .iri{border-radius:50%;background:var(--bg2);border:2px solid #fff;display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:900;color:var(--or)}

  /* modal */
  .ov{position:fixed;inset:0;background:rgba(26,10,0,.45);display:flex;align-items:center;justify-content:center;z-index:999;backdrop-filter:blur(4px);animation:fi .15s}
  .mo{background:#fff;border-radius:var(--rxl);padding:26px;width:560px;max-width:94vw;max-height:90vh;overflow-y:auto;box-shadow:0 8px 40px rgba(242,101,34,.18);animation:su .2s}
  .mt{font-size:21px;font-weight:900;color:var(--text);margin-bottom:18px;letter-spacing:-.4px}
  .mt span{background:var(--grad);-webkit-background-clip:text;-webkit-text-fill-color:transparent}

  /* activity */
  .ai{display:flex;gap:11px;align-items:flex-start;padding:9px 0;border-bottom:1.5px solid var(--border)}
  .ai:last-child{border-bottom:none}
  .aico{width:32px;height:32px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:15px;flex-shrink:0;background:var(--bg2)}
  .at{font-size:13px;font-weight:600;color:var(--text);flex:1;line-height:1.4}
  .atm{font-size:11px;font-weight:700;color:var(--t4)}

  /* chat */
  .cb{display:flex;flex-direction:column;gap:9px;height:290px;overflow-y:auto;padding-right:3px}
  .cm{max-width:76%;padding:10px 14px;border-radius:16px;font-size:13px;font-weight:600;line-height:1.45;white-space:pre-line}
  .cm.bot{background:var(--bg2);border:1.5px solid var(--border);border-radius:5px 16px 16px 16px;color:var(--text)}
  .cm.user{background:var(--grad);color:#fff;border-radius:16px 16px 5px 16px;margin-left:auto}
  .cr{display:flex;gap:7px;margin-top:9px}
  .ci{flex:1;background:var(--bg2);border:1.5px solid var(--border2);color:var(--text);padding:9px 15px;border-radius:50px;font-size:13px;font-weight:600;font-family:var(--font);outline:none;transition:border-color .15s}
  .ci:focus{border-color:var(--pk)}
  .cs{width:38px;height:38px;border-radius:50%;background:var(--grad);border:none;cursor:pointer;font-size:15px;display:flex;align-items:center;justify-content:center;color:#fff;box-shadow:0 3px 12px rgba(232,40,110,.32);transition:transform .15s}
  .cs:hover{transform:scale(1.08)}

  /* vaga card */
  .vc{background:#fff;border:1.5px solid var(--border);border-radius:var(--rxl);padding:18px;cursor:pointer;box-shadow:var(--sh);transition:all .18s}
  .vc:hover{border-color:var(--pk2);box-shadow:var(--shm);transform:translateY(-1px)}

  /* row */
  .row{display:flex;align-items:center;gap:11px;padding:11px;background:var(--bg2);border:1.5px solid var(--border);border-radius:var(--r);transition:all .15s;cursor:pointer}
  .row:hover{border-color:var(--pk2);background:linear-gradient(135deg,rgba(242,101,34,.05),rgba(232,40,110,.05))}

  /* opp */
  .opp{display:flex;gap:13px;align-items:center;padding:13px 15px;background:var(--bg2);border:1.5px solid var(--border);border-radius:var(--rl);transition:all .15s}
  .opp:hover{border-color:var(--or)}

  /* insight */
  .ins{background:var(--bg2);border:1.5px solid var(--border);border-radius:var(--rl);padding:15px;display:flex;gap:11px}

  /* wa */
  .wa{background:linear-gradient(135deg,rgba(37,211,102,.1),rgba(37,211,102,.05));border:1.5px solid rgba(37,211,102,.3);border-radius:var(--rl);padding:13px 16px;display:flex;gap:13px;align-items:center;margin-bottom:18px;animation:su .3s}

  /* login */
  .lp{min-height:100vh;display:flex;align-items:center;justify-content:center;background:var(--bg);background-image:radial-gradient(circle at 0% 0%,rgba(242,101,34,.08) 0%,transparent 50%),radial-gradient(circle at 100% 100%,rgba(232,40,110,.08) 0%,transparent 50%)}
  .lc{width:416px;padding:38px;background:#fff;border:1.5px solid var(--border);border-radius:var(--rxl);box-shadow:0 8px 40px rgba(242,101,34,.15)}
  .ll{text-align:center;margin-bottom:26px}
  .lm{font-size:30px;font-weight:900;letter-spacing:-1px}
  .lm span{background:var(--grad);-webkit-background-clip:text;-webkit-text-fill-color:transparent}
  .ls{font-size:10.5px;font-weight:700;color:var(--t3);letter-spacing:2px;text-transform:uppercase;margin-top:3px}
  .tabs{display:flex;background:var(--bg2);border-radius:50px;padding:3px;margin-bottom:18px;gap:3px}
  .tb2{flex:1;padding:7px;text-align:center;border-radius:50px;font-size:13px;font-weight:700;cursor:pointer;color:var(--t3);transition:all .15s}
  .tb2.on{background:#fff;color:var(--pk);box-shadow:0 2px 10px rgba(0,0,0,.08)}
  .er{background:var(--rs);border:1.5px solid rgba(240,72,72,.25);border-radius:10px;padding:8px 13px;font-size:12px;font-weight:700;color:var(--red)}
  .dh{font-size:11px;color:var(--t4);text-align:center;font-weight:600}

  /* bar chart */
  .bc{display:flex;align-items:flex-end;gap:5px;height:76px}
  .bc-b{flex:1;border-radius:5px 5px 0 0;transition:opacity .15s}
  .bc-b:hover{opacity:.8}
  .bc-l{display:flex;margin-top:5px}
  .bc-l span{flex:1;text-align:center;font-size:9.5px;font-weight:700;color:var(--t3)}

  /* plan bar */
  .pb{height:7px;background:var(--border);border-radius:4px;overflow:hidden;margin-top:5px}
  .pf{height:100%;border-radius:4px;background:var(--grad)}

  /* pills */
  .pts{display:flex;gap:7px;margin-bottom:16px;flex-wrap:wrap}
  .pt2{padding:6px 15px;border-radius:50px;cursor:pointer;font-size:12.5px;font-weight:700;color:var(--t3);background:var(--bg2);border:1.5px solid var(--border);transition:all .15s}
  .pt2.on{background:var(--grad);color:#fff;border-color:transparent;box-shadow:0 3px 12px rgba(232,40,110,.25)}

  .sw{position:relative;flex:1}
  .sw input{padding-left:36px}
  .si2{position:absolute;left:11px;top:50%;transform:translateY(-50%);font-size:14px;pointer-events:none}

  .empty{text-align:center;padding:36px 16px}
  .ee{font-size:40px;margin-bottom:10px}

  @keyframes fi{from{opacity:0}to{opacity:1}}
  @keyframes su{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
  @keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}
  .loading{animation:pulse 1.1s infinite}
`;

/* ── helpers ── */
const Av = ({ s, size = 36 }) => (
  <div className="av" style={{ width: size, height: size, fontSize: size * 0.3 }}>{s}</div>
);
const Ir = ({ letter, size = 60 }) => (
  <div className="ir">
    <div className="iri" style={{ width: size, height: size, fontSize: size * 0.35 }}>{letter}</div>
  </div>
);
const Badge = ({ s }) => {
  const k = s.toLowerCase().replace("ú", "u").replace("é", "e");
  return <span className={`bdg b-${k}`}>{s}</span>;
};
const Sbar = ({ v, w = 60 }) => (
  <div className="sbar" style={{ width: w }}><div className="sf" style={{ width: v + "%" }} /></div>
);

/* ── LOGIN ── */
function Login({ onLogin }) {
  const [tab, setT] = useState("admin");
  const [em, setE]  = useState("");
  const [pw, setP]  = useState("");
  const [err, setR] = useState("");
  const go = () => {
    setR("");
    if (tab === "admin") {
      if (em === INITIAL_DATA.admin.email && pw === INITIAL_DATA.admin.password)
        return onLogin({ role: "admin", ...INITIAL_DATA.admin });
    } else {
      const b = INITIAL_DATA.brands.find(b => b.email === em && b.password === pw);
      if (b) return onLogin({ role: "brand", ...b });
    }
    setR("E-mail ou senha incorretos.");
  };
  return (
    <div className="lp">
      <style>{CSS}</style>
      <div className="lc">
        <div className="ll">
          <div className="lm">CLUBE <span>SET</span></div>
          <div className="ls">Plataforma de Permutas</div>
        </div>
        <div className="tabs">
          <div className={`tb2 ${tab === "admin" ? "on" : ""}`} onClick={() => setT("admin")}>Admin</div>
          <div className={`tb2 ${tab === "brand" ? "on" : ""}`} onClick={() => setT("brand")}>Marca</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
          <div className="fg"><label>E-mail</label>
            <input type="email" value={em} onChange={e => setE(e.target.value)}
              placeholder={tab === "admin" ? "admin@clubeset.com" : "marca@empresa.com"} />
          </div>
          <div className="fg"><label>Senha</label>
            <input type="password" value={pw} onChange={e => setP(e.target.value)}
              onKeyDown={e => e.key === "Enter" && go()} placeholder="••••••••" />
          </div>
          {err && <div className="er">{err}</div>}
          <button className="btn bp blg" style={{ width: "100%", justifyContent: "center", marginTop: 4 }} onClick={go}>
            Entrar no Clube →
          </button>
          <div className="dh">{tab === "admin" ? "Demo: admin@clubeset.com / admin123" : "Demo: marca@bloom.com / marca123"}</div>
        </div>
      </div>
    </div>
  );
}

/* ── SHELL ── */
function Shell({ user, page, setPage, logout, children }) {
  const nav = user.role === "brand"
    ? [{ id: "vagas", e: "💼", l: "Minhas Vagas" }, { id: "insights", e: "✨", l: "Insights" }]
    : [
        { id: "dashboard",   e: "📊", l: "Dashboard",        sec: "Principal" },
        { id: "influencers", e: "🌟", l: "Influenciadores",  sec: null },
        { id: "vagas",       e: "💼", l: "Vagas",            sec: null },
        { id: "match",       e: "💘", l: "Match Automático", sec: "Operações" },
        { id: "automacao",   e: "🤖", l: "Automações & Bot", sec: null },
        { id: "avaliacoes",  e: "⭐", l: "Avaliações",       sec: null },
        { id: "financeiro",  e: "💰", l: "Financeiro",       sec: "Gestão" },
        { id: "brands",      e: "🏢", l: "Marcas",           sec: null },
        { id: "insights",    e: "✨", l: "Insights",         sec: null },
      ];
  const cur = nav.find(n => n.id === page);
  return (
    <div className="app">
      <style>{CSS}</style>
      <aside className="sb">
        <div className="sb-logo">
          <div className="sb-lockup">
            <div className="sb-box">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
              </svg>
            </div>
            <div>
              <div className="sb-name">CLUBE <span>SET</span></div>
              <div className="sb-tag">Gestão de Permutas</div>
            </div>
          </div>
        </div>
        <nav className="sb-nav">
          {nav.map(item => (
            <div key={item.id}>
              {item.sec && <div className="nl">{item.sec}</div>}
              <div className={`ni ${page === item.id ? "active" : ""}`} onClick={() => setPage(item.id)}>
                <span style={{ fontSize: 15 }}>{item.e}</span>
                {item.l}
                <span className="ni-dot" />
              </div>
            </div>
          ))}
        </nav>
        <div className="sb-foot">
          <div className="uc">
            <div className="ua">{user.name[0]}</div>
            <div>
              <div className="un">{user.name}</div>
              <div className="ur">{user.role === "admin" ? "Administradora" : "Marca"}</div>
            </div>
          </div>
          <div className="lo" onClick={logout}>🚪 Sair</div>
        </div>
      </aside>
      <div className="main">
        <header className="tb">
          <div className="tb-badge"><span className="tb-dot" />{cur?.e} {cur?.l}</div>
          <div className="tb-r">
            <div className="tb-btn" style={{ position: "relative" }}>🔔<span className="ndot" /></div>
            <div className="tb-btn">⚙️</div>
            <Av s={user.name[0]} size={30} />
          </div>
        </header>
        {children}
      </div>
    </div>
  );
}

/* ── DASHBOARD ── */
function Dashboard({ data }) {
  const rev   = data.payments.filter(p => p.status === "pago").reduce((s, p) => s + p.amount, 0);
  const activ = data.influencers.filter(i => i.status === "ativo").length;
  const aVag  = data.vagas.filter(v => v.status === "ativa").length;
  const tot   = data.influencers.reduce((s, i) => s + i.participations + i.absences, 0);
  const att   = Math.round((data.influencers.reduce((s, i) => s + i.participations, 0) / Math.max(1, tot)) * 100);
  const bars  = [35, 52, 48, 70, 60, 82, 75];
  return (
    <div className="pg">
      <div className="ph">
        <div>
          <div className="pt">Olá, <span>Ingrid</span> 👋</div>
          <div className="ps">Resumo do clube · {new Date().toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" })}</div>
        </div>
        <button className="btn bp">+ Nova Vaga</button>
      </div>
      <div className="sr">
        {[
          { e: "💼", c: "o", v: aVag,              lbl: "Vagas Ativas",      ch: "↑ 2 novas essa semana" },
          { e: "🌟", c: "p", v: activ,             lbl: "Membros Ativos",    ch: "↑ +3 esse mês",   gr: true },
          { e: "📈", c: "g", v: att + "%",          lbl: "Comparecimento",   ch: "Excelente! 🎉" },
          { e: "💰", c: "b", v: "R$" + rev.toLocaleString(), lbl: "Receita Total", ch: "↑ MRR saudável" },
        ].map((s, i) => (
          <div key={i} className="sc">
            <div className={`si ${s.c}`}>{s.e}</div>
            <div className={`sv ${s.gr ? "gr" : ""}`}>{s.v}</div>
            <div className="sl">{s.lbl}</div>
            <div className="sch up">{s.ch}</div>
          </div>
        ))}
      </div>
      <div className="g2" style={{ marginBottom: 14 }}>
        <div className="card">
          <div className="ct">💹 Receita Mensal (MRR)</div>
          <div className="bc">
            {bars.map((h, i) => (
              <div key={i} className="bc-b" style={{ height: h + "%", background: i === 6 ? "var(--grad)" : "var(--border)" }} />
            ))}
          </div>
          <div className="bc-l">{["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul"].map(m => <span key={m}>{m}</span>)}</div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 14, paddingTop: 13, borderTop: "1.5px solid var(--border)" }}>
            {[["MRR Atual", "R$1.678", "var(--or)"], ["Churn", "0%", "var(--green)"], ["⭐ Média", "4.7", "var(--pk)"]].map(([l, v, c]) => (
              <div key={l} style={{ textAlign: "center" }}>
                <div style={{ fontSize: 9.5, fontWeight: 800, color: "var(--t3)", textTransform: "uppercase", letterSpacing: 1 }}>{l}</div>
                <div style={{ fontSize: 21, fontWeight: 900, color: c, marginTop: 3 }}>{v}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="card">
          <div className="ct">🕐 Atividade Recente</div>
          {[
            { e: "✅", t: "Ana Lima confirmou presença no evento Bloom", tm: "2h" },
            { e: "💼", t: "Nova vaga criada: Brunch de Agosto — Tivoli Café", tm: "4h" },
            { e: "⭐", t: "Julia Ramos avaliada com 5.0 pela Urban Clothes", tm: "1d" },
            { e: "💰", t: "Pagamento recebido: Pedro Costa — Plano Mensal", tm: "2d" },
            { e: "🤖", t: "Match automático: 3 sugeridas para campanha Bloom", tm: "2d" },
          ].map((a, i) => (
            <div key={i} className="ai">
              <div className="aico">{a.e}</div>
              <div className="at">{a.t}</div>
              <div className="atm">{a.tm}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="g3">
        <div className="card">
          <div className="ct">🎯 Planos</div>
          {[{ p: "Anual", n: 2, pct: 33 }, { p: "Mensal", n: 3, pct: 50 }, { p: "Único", n: 1, pct: 17 }].map(x => (
            <div key={x.p} style={{ marginBottom: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                <span style={{ fontSize: 13, fontWeight: 700 }}>{x.p}</span>
                <span style={{ fontSize: 12, fontWeight: 600, color: "var(--t3)" }}>{x.n} membros</span>
              </div>
              <div className="pb"><div className="pf" style={{ width: x.pct + "%" }} /></div>
            </div>
          ))}
        </div>
        <div className="card">
          <div className="ct">🌟 Top Influenciadoras</div>
          {data.influencers.sort((a, b) => b.score - a.score).slice(0, 4).map(inf => (
            <div key={inf.id} style={{ display: "flex", gap: 9, alignItems: "center", marginBottom: 10 }}>
              <Av s={inf.av} size={30} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 800 }}>{inf.name}</div>
                <div style={{ fontSize: 11, color: "var(--t3)", fontWeight: 600 }}>{inf.niche} · {inf.city}</div>
              </div>
              <div style={{ fontSize: 13, fontWeight: 900, color: "var(--or)" }}>⭐{inf.avgRating}</div>
            </div>
          ))}
        </div>
        <div className="card">
          <div className="ct">📊 Visão Geral</div>
          {[
            { l: "Vagas Ativas", v: data.vagas.filter(v => v.status === "ativa").length, c: "var(--green)" },
            { l: "Encerradas", v: data.vagas.filter(v => v.status === "encerrada").length, c: "var(--t3)" },
            { l: "Marcas Parceiras", v: data.brands.length, c: "var(--or)" },
          ].map(s => (
            <div key={s.l} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "9px 0", borderBottom: "1.5px solid var(--border)" }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: "var(--t2)" }}>{s.l}</span>
              <span style={{ fontSize: 21, fontWeight: 900, color: s.c }}>{s.v}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── INFLUENCERS ── */
function Influencers({ data, setData }) {
  const [srch, setSrch] = useState("");
  const [fil, setFil]   = useState("todos");
  const [modal, setM]   = useState(false);
  const [sel, setSel]   = useState(null);
  const [f, setF]       = useState({ name: "", instagram: "", followers: "", niche: "", city: "", plano: "Mensal", engagement: "" });

  const list = data.influencers.filter(i =>
    (i.name.toLowerCase().includes(srch.toLowerCase()) || i.instagram.toLowerCase().includes(srch.toLowerCase())) &&
    (fil === "todos" || i.status === fil)
  );
  const save = () => {
    setData(d => ({ ...d, influencers: [...d.influencers, { id: Date.now(), ...f, followers: +f.followers, engagement: +f.engagement, score: 70, participations: 0, absences: 0, status: "ativo", av: f.name.split(" ").map(x => x[0]).join("").slice(0, 2).toUpperCase(), avgRating: 0 }] }));
    setM(false);
    setF({ name: "", instagram: "", followers: "", niche: "", city: "", plano: "Mensal", engagement: "" });
  };
  const sc = s => s >= 90 ? "var(--green)" : s >= 70 ? "var(--or)" : "var(--red)";
  return (
    <div className="pg">
      <div className="ph">
        <div>
          <div className="pt"><span>Influenciadores</span></div>
          <div className="ps">CRM completo · {data.influencers.length} membros</div>
        </div>
        <button className="btn bp" onClick={() => setM(true)}>+ Novo Membro</button>
      </div>
      <div style={{ display: "flex", gap: 9, marginBottom: 16, flexWrap: "wrap" }}>
        <div className="sw"><span className="si2">🔍</span><input placeholder="Buscar nome ou @instagram..." value={srch} onChange={e => setSrch(e.target.value)} /></div>
        <div className="pts" style={{ margin: 0 }}>
          {["todos", "ativo", "inativo", "inadimplente"].map(s => <div key={s} className={`pt2 ${fil === s ? "on" : ""}`} onClick={() => setFil(s)} style={{ textTransform: "capitalize" }}>{s}</div>)}
        </div>
      </div>
      <div className="card">
        <div className="tw">
          <table>
            <thead><tr><th>Membro</th><th>Nicho</th><th>Cidade</th><th>Seguidores</th><th>Score</th><th>Participações</th><th>Plano</th><th>Status</th><th /></tr></thead>
            <tbody>
              {list.map(inf => (
                <tr key={inf.id}>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                      <Av s={inf.av} />
                      <div>
                        <div style={{ fontWeight: 800 }}>{inf.name}</div>
                        <div style={{ fontSize: 11, color: "var(--t3)", fontWeight: 600 }}>{inf.instagram}</div>
                      </div>
                    </div>
                  </td>
                  <td><span className="tag">{inf.niche}</span></td>
                  <td style={{ color: "var(--t2)" }}>{inf.city}</td>
                  <td style={{ fontWeight: 800 }}>{inf.followers.toLocaleString()}</td>
                  <td>
                    <div style={{ fontWeight: 900, color: sc(inf.score), fontSize: 14 }}>{inf.score}</div>
                    <Sbar v={inf.score} w={52} />
                  </td>
                  <td>
                    <span style={{ color: "var(--green)", fontWeight: 800 }}>{inf.participations}</span>
                    <span style={{ color: "var(--t3)" }}> / </span>
                    <span style={{ color: inf.absences > 0 ? "var(--red)" : "var(--t3)", fontWeight: 700 }}>{inf.absences}f</span>
                  </td>
                  <td><Badge s={inf.plano} /></td>
                  <td><Badge s={inf.status} /></td>
                  <td><button className="btn bg bsm" onClick={() => setSel(inf)}>Ver</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {modal && (
        <div className="ov" onClick={e => e.target === e.currentTarget && setM(false)}>
          <div className="mo">
            <div className="mt">Cadastrar <span>Membro</span></div>
            <div className="fgrid">
              <div className="fg"><label>Nome</label><input value={f.name} onChange={e => setF({ ...f, name: e.target.value })} placeholder="Ana Lima" /></div>
              <div className="fg"><label>Instagram</label><input value={f.instagram} onChange={e => setF({ ...f, instagram: e.target.value })} placeholder="@analima" /></div>
              <div className="fg"><label>Seguidores</label><input type="number" value={f.followers} onChange={e => setF({ ...f, followers: e.target.value })} placeholder="8500" /></div>
              <div className="fg"><label>Engajamento (%)</label><input type="number" value={f.engagement} onChange={e => setF({ ...f, engagement: e.target.value })} placeholder="4.2" /></div>
              <div className="fg"><label>Nicho</label>
                <select value={f.niche} onChange={e => setF({ ...f, niche: e.target.value })}>
                  <option value="">Selecionar...</option>
                  {["Beleza", "Moda", "Gastronomia", "Fitness", "Lifestyle", "Tecnologia", "Viagem"].map(n => <option key={n}>{n}</option>)}
                </select>
              </div>
              <div className="fg"><label>Cidade</label><input value={f.city} onChange={e => setF({ ...f, city: e.target.value })} placeholder="São Paulo" /></div>
              <div className="fg full"><label>Plano</label>
                <select value={f.plano} onChange={e => setF({ ...f, plano: e.target.value })}>
                  <option>Mensal</option><option>Anual</option><option>Único</option>
                </select>
              </div>
            </div>
            <div style={{ display: "flex", gap: 9, marginTop: 16 }}>
              <button className="btn bp" onClick={save}>Cadastrar ✓</button>
              <button className="btn bg" onClick={() => setM(false)}>Cancelar</button>
            </div>
          </div>
        </div>
      )}

      {sel && (
        <div className="ov" onClick={e => e.target === e.currentTarget && setSel(null)}>
          <div className="mo">
            <div style={{ display: "flex", gap: 14, alignItems: "center", marginBottom: 22 }}>
              <Ir letter={sel.av} size={56} />
              <div>
                <div style={{ fontSize: 21, fontWeight: 900 }}>{sel.name}</div>
                <div style={{ color: "var(--t3)", fontSize: 13, fontWeight: 700 }}>{sel.instagram} · {sel.city}</div>
              </div>
              <Badge s={sel.status} />
            </div>
            <div className="g3" style={{ marginBottom: 16 }}>
              {[["Seguidores", sel.followers.toLocaleString(), "var(--blue)"], ["Engajamento", sel.engagement + "%", "var(--green)"], ["Score", sel.score, "var(--or)"]].map(([l, v, c]) => (
                <div key={l} style={{ background: "var(--bg2)", border: "1.5px solid var(--border)", borderRadius: 14, padding: 13, textAlign: "center" }}>
                  <div style={{ fontSize: 23, fontWeight: 900, color: c }}>{v}</div>
                  <div style={{ fontSize: 10, fontWeight: 800, color: "var(--t3)", textTransform: "uppercase", letterSpacing: 1, marginTop: 2 }}>{l}</div>
                </div>
              ))}
            </div>
            <div style={{ background: "var(--bg2)", border: "1.5px solid var(--border)", borderRadius: 14, padding: 14, marginBottom: 14 }}>
              {[["Nicho", sel.niche], ["Plano", sel.plano], ["Avaliação", "⭐ " + sel.avgRating], ["Participações", sel.participations], ["Faltas", sel.absences]].map(([k, v]) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", borderBottom: "1.5px solid var(--border)" }}>
                  <span style={{ fontSize: 13, fontWeight: 700, color: "var(--t2)" }}>{k}</span>
                  <span style={{ fontSize: 13, fontWeight: 900 }}>{v}</span>
                </div>
              ))}
            </div>
            <button className="btn bg" style={{ width: "100%", justifyContent: "center" }} onClick={() => setSel(null)}>Fechar</button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ── VAGAS ── */
function Vagas({ data, setData, userRole, brandId }) {
  const [modal, setM] = useState(false);
  const [sel, setSel] = useState(null);
  const [wa, setWa]   = useState(false);
  const [f, setF]     = useState({ campaign: "", description: "", niche: "", city: "", date: "", benefit: "", minFollowers: 5000 });
  const list = userRole === "brand" ? data.vagas.filter(v => v.brandId === brandId) : data.vagas;
  const getB = id => data.brands.find(b => b.id === id);
  const getI = id => data.influencers.find(i => i.id === id);
  const create = () => {
    const bId = brandId || data.brands[0].id;
    setData(d => ({ ...d, vagas: [...d.vagas, { id: Date.now(), brandId: bId, ...f, minFollowers: +f.minFollowers, status: "ativa", candidates: [], approved: [] }] }));
    setM(false); setWa(true); setF({ campaign: "", description: "", niche: "", city: "", date: "", benefit: "", minFollowers: 5000 });
    setTimeout(() => setWa(false), 5000);
  };
  const approve = (vId, iId) => setData(d => ({ ...d, vagas: d.vagas.map(v => v.id === vId ? { ...v, approved: [...v.approved, iId] } : v) }));
  return (
    <div className="pg">
      <div className="ph">
        <div>
          <div className="pt"><span>Vagas</span></div>
          <div className="ps">{list.length} vagas · {list.filter(v => v.status === "ativa").length} ativas</div>
        </div>
        <button className="btn bp" onClick={() => setM(true)}>+ Criar Vaga</button>
      </div>
      {wa && (
        <div className="wa">
          <span style={{ fontSize: 24 }}>💬</span>
          <div>
            <div style={{ fontWeight: 800, fontSize: 14 }}>✅ Vaga criada e disparada no WhatsApp!</div>
            <div style={{ fontSize: 12, fontWeight: 600, color: "var(--t3)" }}>Mensagem enviada automaticamente para o grupo</div>
          </div>
        </div>
      )}
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {list.map(v => {
          const brand = getB(v.brandId);
          return (
            <div key={v.id} className="vc" onClick={() => setSel(v)}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={{ display: "flex", gap: 13, alignItems: "flex-start" }}>
                  <Ir letter={brand?.letter || "?"} size={56} />
                  <div>
                    <div style={{ fontSize: 17, fontWeight: 900 }}>{v.campaign}</div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: "var(--t3)", marginTop: 2 }}>{brand?.name} · {v.city}</div>
                    <div style={{ marginTop: 9, display: "flex", gap: 5, flexWrap: "wrap" }}>
                      <span className="tag">🎯 {v.niche}</span>
                      <span className="tag">📅 {v.date}</span>
                      <span className="tag">👥 min. {(+v.minFollowers).toLocaleString()}</span>
                    </div>
                  </div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 7 }}>
                  <Badge s={v.status} />
                  <div style={{ fontSize: 12, fontWeight: 700, color: "var(--t3)" }}>{v.candidates.length} cand. · {v.approved.length} aprov.</div>
                </div>
              </div>
              <div style={{ marginTop: 13, paddingTop: 13, borderTop: "1.5px solid var(--border)", display: "flex", gap: 10, alignItems: "center" }}>
                <div style={{ flex: 1, fontSize: 13, fontWeight: 600, color: "var(--t2)" }}>{v.description}</div>
                <div style={{ flexShrink: 0, background: "linear-gradient(135deg,rgba(242,101,34,.09),rgba(232,40,110,.09))", border: "1.5px solid rgba(232,40,110,.2)", borderRadius: 50, padding: "6px 14px", fontSize: 12, fontWeight: 800, color: "var(--pk)" }}>🎁 {v.benefit}</div>
              </div>
            </div>
          );
        })}
      </div>

      {modal && (
        <div className="ov" onClick={e => e.target === e.currentTarget && setM(false)}>
          <div className="mo">
            <div className="mt">Criar Nova <span>Vaga</span></div>
            <div className="fgrid">
              <div className="fg full"><label>Nome da Campanha</label><input value={f.campaign} onChange={e => setF({ ...f, campaign: e.target.value })} placeholder="Lançamento Linha Verão" /></div>
              <div className="fg full"><label>Descrição</label><textarea value={f.description} onChange={e => setF({ ...f, description: e.target.value })} placeholder="Descreva a ação..." /></div>
              <div className="fg"><label>Nicho</label>
                <select value={f.niche} onChange={e => setF({ ...f, niche: e.target.value })}>
                  <option value="">Selecionar...</option>
                  {["Beleza", "Moda", "Gastronomia", "Fitness", "Lifestyle", "Tecnologia"].map(n => <option key={n}>{n}</option>)}
                </select>
              </div>
              <div className="fg"><label>Cidade</label><input value={f.city} onChange={e => setF({ ...f, city: e.target.value })} placeholder="São Paulo" /></div>
              <div className="fg"><label>Data do Evento</label><input type="date" value={f.date} onChange={e => setF({ ...f, date: e.target.value })} /></div>
              <div className="fg"><label>Mín. Seguidores</label><input type="number" value={f.minFollowers} onChange={e => setF({ ...f, minFollowers: e.target.value })} /></div>
              <div className="fg full"><label>Benefício</label><input value={f.benefit} onChange={e => setF({ ...f, benefit: e.target.value })} placeholder="Kit produtos (R$300)" /></div>
            </div>
            <div style={{ background: "rgba(37,211,102,.08)", border: "1.5px solid rgba(37,211,102,.25)", borderRadius: 12, padding: "10px 14px", marginTop: 12, fontSize: 12, fontWeight: 700, color: "#1a8a50" }}>
              💬 Ao criar a vaga, uma mensagem será disparada no grupo de WhatsApp automaticamente.
            </div>
            <div style={{ display: "flex", gap: 9, marginTop: 16 }}>
              <button className="btn bp" onClick={create}>Criar e Disparar 🚀</button>
              <button className="btn bg" onClick={() => setM(false)}>Cancelar</button>
            </div>
          </div>
        </div>
      )}

      {sel && (
        <div className="ov" onClick={e => e.target === e.currentTarget && setSel(null)}>
          <div className="mo" style={{ width: 620 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <div className="mt" style={{ margin: 0 }}>{sel.campaign}</div>
              <Badge s={sel.status} />
            </div>
            <div style={{ fontSize: 13, fontWeight: 600, color: "var(--t2)", marginBottom: 11 }}>{sel.description}</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 13 }}>
              {[["📍", sel.city], ["🎯", sel.niche], ["📅", sel.date], ["👥", "min. " + (+sel.minFollowers).toLocaleString()]].map(([e, t]) => <span key={t} className="tag">{e} {t}</span>)}
            </div>
            <div style={{ background: "linear-gradient(135deg,rgba(242,101,34,.08),rgba(232,40,110,.08))", border: "1.5px solid rgba(232,40,110,.2)", borderRadius: 12, padding: "9px 14px", marginBottom: 16, fontSize: 13, fontWeight: 800, color: "var(--pk)" }}>🎁 {sel.benefit}</div>
            <div style={{ fontWeight: 800, fontSize: 14, marginBottom: 11 }}>Candidatas ({sel.candidates.length})</div>
            {sel.candidates.length === 0
              ? <div className="empty"><div className="ee">👥</div><p style={{ color: "var(--t3)", fontWeight: 700 }}>Nenhuma candidata ainda</p></div>
              : sel.candidates.map(cId => {
                const inf = getI(cId); if (!inf) return null;
                const ok = sel.approved.includes(cId);
                return (
                  <div key={cId} className="row" style={{ marginBottom: 7 }}>
                    <Av s={inf.av} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 800, fontSize: 13 }}>{inf.name}</div>
                      <div style={{ fontSize: 11, fontWeight: 600, color: "var(--t3)" }}>{inf.instagram} · {inf.followers.toLocaleString()} seg</div>
                    </div>
                    {ok ? <Badge s="ativo" /> : <button className="btn bgs bsm" onClick={e => { e.stopPropagation(); approve(sel.id, cId); }}>✓ Aprovar</button>}
                  </div>
                );
              })}
            <button className="btn bg" style={{ width: "100%", justifyContent: "center", marginTop: 14 }} onClick={() => setSel(null)}>Fechar</button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ── MATCH ── */
function Match({ data }) {
  const [sel, setSel]   = useState(null);
  const [res, setRes]   = useState([]);
  const [load, setLoad] = useState(false);
  const run = v => {
    setLoad(true); setSel(v);
    setTimeout(() => {
      const sc = data.influencers.filter(i => i.followers >= +v.minFollowers).map(i => {
        let s = 0;
        if (i.city.toLowerCase() === v.city.toLowerCase()) s += 30;
        if (i.niche.toLowerCase() === v.niche.toLowerCase()) s += 35;
        s += i.engagement * 2.5; s += i.score * 0.1;
        return { ...i, ms: Math.min(Math.round(s), 100) };
      }).sort((a, b) => b.ms - a.ms);
      setRes(sc); setLoad(false);
    }, 1300);
  };
  return (
    <div className="pg">
      <div className="ph">
        <div>
          <div className="pt"><span>Match</span> Automático</div>
          <div className="ps">Conecte as vagas com os melhores perfis</div>
        </div>
      </div>
      <div className="g2">
        <div className="card">
          <div className="ct">💼 Selecionar Vaga</div>
          {data.vagas.filter(v => v.status === "ativa").map(v => (
            <div key={v.id} className="row" style={{ marginBottom: 8, border: sel?.id === v.id ? "1.5px solid var(--pk)" : undefined, background: sel?.id === v.id ? "linear-gradient(135deg,rgba(242,101,34,.06),rgba(232,40,110,.06))" : undefined }} onClick={() => run(v)}>
              <Ir letter={data.brands.find(b => b.id === v.brandId)?.letter || "?"} size={42} />
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 800, fontSize: 13 }}>{v.campaign}</div>
                <div style={{ fontSize: 11, fontWeight: 600, color: "var(--t3)" }}>{v.niche} · {v.city}</div>
              </div>
              <button className="btn bp bsm" onClick={e => { e.stopPropagation(); run(v); }}>⚡ Match</button>
            </div>
          ))}
        </div>
        <div className="card">
          <div className="ct">{load ? "🔄 Analisando..." : sel ? `✨ Matches — "${sel.campaign}"` : "🎯 Resultados"}</div>
          {load
            ? <div style={{ textAlign: "center", padding: "46px 0" }}><div className="loading" style={{ fontSize: 48 }}>🤖</div><div style={{ marginTop: 12, fontWeight: 700, color: "var(--t3)" }}>Cruzando dados...</div></div>
            : res.length === 0
            ? <div className="empty"><div className="ee">💘</div><p style={{ color: "var(--t3)", fontWeight: 700 }}>Selecione uma vaga</p></div>
            : res.slice(0, 5).map((inf, idx) => (
              <div key={inf.id} className="row" style={{ marginBottom: 8 }}>
                <div style={{ width: 20, fontWeight: 900, color: idx === 0 ? "var(--pk)" : "var(--t4)", fontSize: 14 }}>#{idx + 1}</div>
                <Av s={inf.av} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 800, fontSize: 13 }}>{inf.name}</div>
                  <div style={{ fontSize: 11, fontWeight: 600, color: "var(--t3)" }}>{inf.followers.toLocaleString()} seg · {inf.engagement}% eng</div>
                  <Sbar v={inf.ms} w={76} />
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontWeight: 900, fontSize: 19, color: inf.ms >= 85 ? "var(--green)" : inf.ms >= 65 ? "var(--or)" : "var(--red)" }}>{inf.ms}%</div>
                  <div style={{ fontSize: 9.5, fontWeight: 700, color: "var(--t4)" }}>match</div>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}

/* ── AUTOMAÇÃO ── */
function Automacao() {
  const [msgs, setMsgs] = useState([{ from: "bot", text: "Olá! 👋 Sou o assistente do Clube Set.\n\nQual vaga te interessa?" }]);
  const [inp, setInp]   = useState("");
  const [step, setStep] = useState(0);
  const [id, setId]     = useState({});
  const ref = useRef(null);
  const flows = [{ key: null }, { q: "Quantos seguidores você tem?", key: "followers" }, { q: "Qual é seu nicho? (Beleza, Moda...)", key: "niche" }, { q: "Em qual cidade você está?", key: "city" }, { q: "Qual é o seu @instagram?", key: "instagram" }];
  useEffect(() => ref.current?.scrollIntoView({ behavior: "smooth" }), [msgs]);
  const send = () => {
    if (!inp.trim()) return;
    const val = inp.trim(); setInp("");
    setMsgs(m => [...m, { from: "user", text: val }]);
    setTimeout(() => {
      if (step < flows.length - 1) {
        if (flows[step].key) setId(d => ({ ...d, [flows[step].key]: val }));
        setStep(s => s + 1);
        setMsgs(m => [...m, { from: "bot", text: flows[step + 1].q }]);
      } else {
        const fd = { ...id, [flows[step].key]: val };
        const ok = parseInt(fd.followers || 0) >= 3000;
        setTimeout(() => {
          setMsgs(m => [...m, { from: "bot", text: ok ? `✅ Perfil pré-aprovado!\n\n📌 Resumo:\n• Instagram: ${fd.instagram}\n• Seguidores: ${fd.followers}\n• Nicho: ${fd.niche}\n• Cidade: ${fd.city}` : "Obrigada pelo interesse! 💛\n\nSeu perfil não se encaixa nesta vaga (mín. 3.000 seguidores). Fique de olho nas próximas!" }]);
          if (ok) setTimeout(() => setMsgs(m => [...m, { from: "bot", text: "🎉 A marca aprovou! Em breve você recebe mais detalhes no WhatsApp 🚀" }]), 2000);
          setStep(0);
          setTimeout(() => setMsgs(m => [...m, { from: "bot", text: "Posso ajudar com mais alguma coisa? 😊" }]), 3500);
        }, 700);
      }
    }, 600);
  };
  return (
    <div className="pg">
      <div className="ph">
        <div><div className="pt"><span>Automações</span> & Bot</div><div className="ps">Triagem automática via WhatsApp</div></div>
      </div>
      <div className="g2" style={{ marginBottom: 16 }}>
        <div className="card">
          <div className="ct">🤖 Bot de Triagem — Simulador</div>
          <div className="cb">
            {msgs.map((m, i) => <div key={i} className={`cm ${m.from}`}>{m.text}</div>)}
            <div ref={ref} />
          </div>
          <div className="cr">
            <input className="ci" value={inp} onChange={e => setInp(e.target.value)} onKeyDown={e => e.key === "Enter" && send()} placeholder="Digite sua resposta..." />
            <button className="cs" onClick={send}>➤</button>
          </div>
        </div>
        <div className="card">
          <div className="ct">⚡ Automações Ativas</div>
          {[
            { e: "📢", l: "Disparo de nova vaga no WhatsApp", s: "ativo" },
            { e: "✅", l: "Confirmação de presença 24h antes", s: "ativo" },
            { e: "📱", l: "Lembrete no dia do evento (8h)", s: "ativo" },
            { e: "⭐", l: "Coleta de feedback pós-evento", s: "ativo" },
            { e: "❌", l: "Notificação de falta → score", s: "ativo" },
            { e: "💰", l: "Alerta inadimplência (7 dias)", s: "pendente" },
          ].map((a, i) => (
            <div key={i} style={{ display: "flex", gap: 11, alignItems: "center", padding: "10px 13px", background: "var(--bg2)", border: "1.5px solid var(--border)", borderRadius: 12, marginBottom: 7 }}>
              <span style={{ fontSize: 17 }}>{a.e}</span>
              <span style={{ flex: 1, fontSize: 13, fontWeight: 700 }}>{a.l}</span>
              <Badge s={a.s} />
            </div>
          ))}
        </div>
      </div>
      <div className="card">
        <div className="ct">🔍 Captação Automática de Oportunidades</div>
        <div className="g3">
          {[
            { e: "🛍️", t: "Pop-ups & Eventos", d: "3 eventos esta semana em SP", b: "3 novos" },
            { e: "🤝", t: "Marcas Abertas a Permuta", d: "12 marcas no radar este mês", b: "12 marcas" },
            { e: "📅", t: "Ações Promocionais", d: "5 campanhas sazonais para agosto", b: "5 camp." },
          ].map(o => (
            <div key={o.t} className="opp">
              <div style={{ fontSize: 26 }}>{o.e}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 800, fontSize: 13, marginBottom: 3 }}>{o.t}</div>
                <div style={{ fontSize: 12, fontWeight: 600, color: "var(--t2)" }}>{o.d}</div>
              </div>
              <Badge s="ativa" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── AVALIAÇÕES ── */
function Avaliacoes({ data, setData }) {
  const [modal, setM] = useState(false);
  const [f, setF] = useState({ vagaId: "", influencerId: "", brandScore: 5, influencerScore: 5, brandComment: "", influencerComment: "" });
  const save = () => {
    setData(d => ({ ...d, ratings: [...d.ratings, { id: Date.now(), ...f, vagaId: +f.vagaId, influencerId: +f.influencerId, brandScore: +f.brandScore, influencerScore: +f.influencerScore }] }));
    setM(false);
  };
  const avgB = data.ratings.length ? (data.ratings.reduce((s, r) => s + r.brandScore, 0) / data.ratings.length).toFixed(1) : "—";
  const avgI = data.ratings.length ? (data.ratings.reduce((s, r) => s + r.influencerScore, 0) / data.ratings.length).toFixed(1) : "—";
  return (
    <div className="pg">
      <div className="ph">
        <div><div className="pt"><span>Avaliações</span></div><div className="ps">Feedback entre marcas e influenciadoras</div></div>
        <button className="btn bp" onClick={() => setM(true)}>+ Registrar</button>
      </div>
      <div className="sr" style={{ gridTemplateColumns: "repeat(3,1fr)" }}>
        {[{ e: "⭐", c: "o", v: avgB, l: "Nota (Marca→Influenc.)" }, { e: "💬", c: "p", v: avgI, l: "Nota (Influenc.→Marca)" }, { e: "📊", c: "g", v: data.ratings.length, l: "Total de Avaliações" }].map((s, i) => (
          <div key={i} className="sc"><div className={`si ${s.c}`}>{s.e}</div><div className="sv gr">{s.v}</div><div className="sl">{s.l}</div></div>
        ))}
      </div>
      <div className="card">
        <div className="tw">
          <table>
            <thead><tr><th>Vaga</th><th>Influenciadora</th><th>Nota Marca</th><th>Nota Influenc.</th><th>Comentário</th></tr></thead>
            <tbody>
              {data.ratings.map(r => {
                const v = data.vagas.find(x => x.id === r.vagaId);
                const inf = data.influencers.find(x => x.id === r.influencerId);
                return (
                  <tr key={r.id}>
                    <td style={{ fontWeight: 800 }}>{v?.campaign || "-"}</td>
                    <td><div style={{ display: "flex", alignItems: "center", gap: 8 }}><Av s={inf?.av} size={26} />{inf?.name}</div></td>
                    <td style={{ fontWeight: 900, color: "var(--or)" }}>{"⭐".repeat(r.brandScore)} ({r.brandScore}/5)</td>
                    <td style={{ fontWeight: 900, color: "var(--pk)" }}>{"⭐".repeat(r.influencerScore)} ({r.influencerScore}/5)</td>
                    <td style={{ color: "var(--t2)" }}>{r.brandComment}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
      {modal && (
        <div className="ov" onClick={e => e.target === e.currentTarget && setM(false)}>
          <div className="mo">
            <div className="mt">Registrar <span>Avaliação</span></div>
            <div className="fgrid">
              <div className="fg"><label>Vaga</label>
                <select value={f.vagaId} onChange={e => setF({ ...f, vagaId: e.target.value })}>
                  <option value="">Selecionar...</option>
                  {data.vagas.map(v => <option key={v.id} value={v.id}>{v.campaign}</option>)}
                </select>
              </div>
              <div className="fg"><label>Influenciadora</label>
                <select value={f.influencerId} onChange={e => setF({ ...f, influencerId: e.target.value })}>
                  <option value="">Selecionar...</option>
                  {data.influencers.map(i => <option key={i.id} value={i.id}>{i.name}</option>)}
                </select>
              </div>
              <div className="fg"><label>Nota da Marca (1-5)</label><input type="number" min="1" max="5" value={f.brandScore} onChange={e => setF({ ...f, brandScore: e.target.value })} /></div>
              <div className="fg"><label>Nota Influenciadora (1-5)</label><input type="number" min="1" max="5" value={f.influencerScore} onChange={e => setF({ ...f, influencerScore: e.target.value })} /></div>
              <div className="fg full"><label>Comentário da Marca</label><textarea value={f.brandComment} onChange={e => setF({ ...f, brandComment: e.target.value })} /></div>
            </div>
            <div style={{ display: "flex", gap: 9, marginTop: 16 }}>
              <button className="btn bp" onClick={save}>Salvar ✓</button>
              <button className="btn bg" onClick={() => setM(false)}>Cancelar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ── FINANCEIRO ── */
function Financeiro({ data }) {
  const rev = data.payments.filter(p => p.status === "pago").reduce((s, p) => s + p.amount, 0);
  const mrr = data.influencers.filter(i => i.plano === "Mensal" && i.status === "ativo").length * 289 + data.influencers.filter(i => i.plano === "Anual" && i.status === "ativo").length * 25;
  return (
    <div className="pg">
      <div className="ph"><div><div className="pt"><span>Financeiro</span></div><div className="ps">Receitas, planos e pagamentos</div></div></div>
      <div className="sr" style={{ gridTemplateColumns: "repeat(3,1fr)" }}>
        {[{ e: "💰", c: "o", v: "R$" + rev.toLocaleString(), l: "Receita Total" }, { e: "📈", c: "g", v: "R$" + mrr.toLocaleString(), l: "MRR Estimado" }, { e: "🔔", c: "p", v: data.payments.filter(p => p.status === "pendente").length, l: "Pendentes" }].map((s, i) => (
          <div key={i} className="sc"><div className={`si ${s.c}`}>{s.e}</div><div className="sv gr">{s.v}</div><div className="sl">{s.l}</div></div>
        ))}
      </div>
      <div className="g2">
        <div className="card">
          <div className="ct">📋 Histórico</div>
          <div className="tw">
            <table>
              <thead><tr><th>Membro</th><th>Plano</th><th>Valor</th><th>Data</th><th>Status</th></tr></thead>
              <tbody>
                {data.payments.map(p => {
                  const inf = data.influencers.find(i => i.id === p.influencerId);
                  return (
                    <tr key={p.id}>
                      <td style={{ fontWeight: 800 }}>{inf?.name || "-"}</td>
                      <td>{p.plan}</td>
                      <td style={{ color: "var(--green)", fontWeight: 900 }}>R${p.amount}</td>
                      <td style={{ color: "var(--t2)" }}>{p.date}</td>
                      <td><Badge s={p.status} /></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
        <div className="card">
          <div className="ct">💎 Receita por Plano</div>
          {[
            { p: "Mensal (R$289/mês)", n: data.influencers.filter(i => i.plano === "Mensal").length, t: data.influencers.filter(i => i.plano === "Mensal").length * 289 },
            { p: "Anual (R$300/mês)", n: data.influencers.filter(i => i.plano === "Anual").length, t: data.influencers.filter(i => i.plano === "Anual").length * 300 },
            { p: "Único (R$500)", n: data.influencers.filter(i => i.plano === "Único").length, t: data.influencers.filter(i => i.plano === "Único").length * 500 },
          ].map(p => (
            <div key={p.p} style={{ background: "var(--bg2)", border: "1.5px solid var(--border)", borderRadius: 14, padding: 15, marginBottom: 10, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontWeight: 800, fontSize: 13 }}>{p.p}</div>
                <div style={{ fontSize: 12, fontWeight: 700, color: "var(--t3)", marginTop: 2 }}>{p.n} membro{p.n !== 1 ? "s" : ""}</div>
              </div>
              <div style={{ fontSize: 21, fontWeight: 900, color: "var(--or)" }}>R${p.t.toLocaleString()}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── BRANDS ── */
function Brands({ data, setData }) {
  const [modal, setM] = useState(false);
  const [f, setF] = useState({ name: "", email: "", password: "", category: "", city: "", letter: "B" });
  const save = () => {
    setData(d => ({ ...d, brands: [...d.brands, { id: Date.now(), ...f, status: "ativo" }] }));
    setM(false); setF({ name: "", email: "", password: "", category: "", city: "", letter: "B" });
  };
  return (
    <div className="pg">
      <div className="ph">
        <div><div className="pt"><span>Marcas</span> Parceiras</div><div className="ps">{data.brands.length} marcas cadastradas</div></div>
        <button className="btn bp" onClick={() => setM(true)}>+ Cadastrar Marca</button>
      </div>
      <div className="g3">
        {data.brands.map(b => (
          <div key={b.id} className="card">
            <div style={{ display: "flex", gap: 13, alignItems: "center", marginBottom: 13 }}>
              <Ir letter={b.letter} size={52} />
              <div>
                <div style={{ fontWeight: 900, fontSize: 16 }}>{b.name}</div>
                <div style={{ fontSize: 12, fontWeight: 700, color: "var(--t3)" }}>{b.category} · {b.city}</div>
              </div>
              <Badge s={b.status} />
            </div>
            <div style={{ borderTop: "1.5px solid var(--border)", paddingTop: 11, display: "flex", justifyContent: "space-between" }}>
              {[["Vagas", data.vagas.filter(v => v.brandId === b.id).length, "var(--or)"], ["Ativas", data.vagas.filter(v => v.brandId === b.id && v.status === "ativa").length, "var(--green)"]].map(([l, v, c]) => (
                <div key={l} style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 9.5, fontWeight: 800, color: "var(--t3)", textTransform: "uppercase", letterSpacing: 1 }}>{l}</div>
                  <div style={{ fontWeight: 900, fontSize: 19, color: c }}>{v}</div>
                </div>
              ))}
              <div>
                <div style={{ fontSize: 9.5, fontWeight: 800, color: "var(--t3)", textTransform: "uppercase", letterSpacing: 1 }}>E-mail</div>
                <div style={{ fontSize: 11, fontWeight: 600, color: "var(--t2)", marginTop: 2 }}>{b.email}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {modal && (
        <div className="ov" onClick={e => e.target === e.currentTarget && setM(false)}>
          <div className="mo">
            <div className="mt">Cadastrar <span>Nova Marca</span></div>
            <div className="fgrid">
              <div className="fg full"><label>Nome da Marca</label><input value={f.name} onChange={e => setF({ ...f, name: e.target.value })} placeholder="Bloom Cosméticos" /></div>
              <div className="fg"><label>E-mail</label><input type="email" value={f.email} onChange={e => setF({ ...f, email: e.target.value })} placeholder="marca@email.com" /></div>
              <div className="fg"><label>Senha</label><input type="password" value={f.password} onChange={e => setF({ ...f, password: e.target.value })} /></div>
              <div className="fg"><label>Categoria</label><input value={f.category} onChange={e => setF({ ...f, category: e.target.value })} placeholder="Beleza" /></div>
              <div className="fg"><label>Cidade</label><input value={f.city} onChange={e => setF({ ...f, city: e.target.value })} placeholder="São Paulo" /></div>
              <div className="fg"><label>Letra Inicial</label><input value={f.letter} onChange={e => setF({ ...f, letter: (e.target.value.slice(0, 1) || "B").toUpperCase() })} maxLength={1} style={{ maxWidth: 56 }} /></div>
            </div>
            <div style={{ display: "flex", gap: 9, marginTop: 16 }}>
              <button className="btn bp" onClick={save}>Cadastrar ✓</button>
              <button className="btn bg" onClick={() => setM(false)}>Cancelar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ── INSIGHTS ── */
function Insights({ data }) {
  return (
    <div className="pg">
      <div className="ph"><div><div className="pt"><span>Insights</span> & Inteligência</div><div className="ps">Sugestões, tendências e oportunidades</div></div></div>
      <div className="g2" style={{ marginBottom: 16 }}>
        <div className="card">
          <div className="ct">💡 Sugestões de Conteúdo Viral</div>
          {[
            { e: "🎬", t: "Reels Before/After — Beleza", d: "Alta performance em agosto. Estimativa de +38% de alcance.", b: "🔥 Trending" },
            { e: "🍽️", t: "Unboxing de Experience — Gastronomia", d: "Maior taxa de salvamento (+62%) neste mês.", b: "📈 Crescendo" },
            { e: "👗", t: "Get Ready With Me — Moda", d: "Conteúdo com maior retenção da base do clube.", b: "⭐ Recomendado" },
          ].map(s => (
            <div key={s.t} className="ins" style={{ marginBottom: 9 }}>
              <div style={{ fontSize: 22 }}>{s.e}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 800, fontSize: 13, marginBottom: 3 }}>{s.t}</div>
                <div style={{ fontSize: 12, fontWeight: 600, color: "var(--t2)" }}>{s.d}</div>
              </div>
              <Badge s="ativa" />
            </div>
          ))}
        </div>
        <div className="card">
          <div className="ct">🎯 Radar de Marcas</div>
          {[
            { e: "💄", n: "Studio Rox", c: "Beleza · SP", fit: 94 },
            { e: "🍣", n: "Nakama Sushi", c: "Gastronomia · SP", fit: 87 },
            { e: "👟", n: "Move Shoes", c: "Moda/Fitness · RJ", fit: 81 },
            { e: "🏋️", n: "Força Gym", c: "Fitness · SP", fit: 78 },
          ].map(b => (
            <div key={b.n} className="row" style={{ marginBottom: 8 }}>
              <div style={{ fontSize: 22 }}>{b.e}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 800, fontSize: 13 }}>{b.n}</div>
                <div style={{ fontSize: 11, fontWeight: 600, color: "var(--t3)" }}>{b.c}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontWeight: 900, fontSize: 17, color: "var(--green)" }}>{b.fit}%</div>
                <div style={{ fontSize: 9.5, fontWeight: 700, color: "var(--t4)" }}>fit score</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="card">
        <div className="ct">🚀 Estratégias de Crescimento</div>
        <div className="g3">
          {[
            { e: "👥", t: "Expansão de Membros", d: "Média de 3 novos/mês. Meta: 20 ativos até dezembro.", a: "Ativar indicação →" },
            { e: "🏢", t: "Onboarding de Marcas", d: "2 marcas com alto potencial identificadas este mês.", a: "Contatar marcas →" },
            { e: "🔄", t: "Retenção", d: "Taxa de renovação: 83%. Carlos Melo inadimplente há 7 dias.", a: "Acionar cobrança →" },
          ].map(i => (
            <div key={i.t} style={{ background: "var(--bg2)", border: "1.5px solid var(--border)", borderRadius: "var(--rl)", padding: 16 }}>
              <div style={{ fontSize: 28, marginBottom: 9 }}>{i.e}</div>
              <div style={{ fontWeight: 900, fontSize: 14, marginBottom: 5 }}>{i.t}</div>
              <div style={{ fontSize: 12, fontWeight: 600, color: "var(--t2)", lineHeight: 1.5, marginBottom: 11 }}>{i.d}</div>
              <button className="btn bo bsm">{i.a}</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── ROOT ── */
export default function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("dashboard");
  const [data, setData] = useState(INITIAL_DATA);

  if (!user) return <Login onLogin={u => { setUser(u); setPage(u.role === "brand" ? "vagas" : "dashboard"); }} />;

  const pages = { dashboard: <Dashboard data={data} />, influencers: <Influencers data={data} setData={setData} />, vagas: <Vagas data={data} setData={setData} userRole={user.role} brandId={user.id} />, match: <Match data={data} />, automacao: <Automacao />, avaliacoes: <Avaliacoes data={data} setData={setData} />, financeiro: <Financeiro data={data} />, brands: <Brands data={data} setData={setData} />, insights: <Insights data={data} /> };

  return (
    <Shell user={user} page={page} setPage={setPage} logout={() => setUser(null)}>
      {pages[page] || <Dashboard data={data} />}
    </Shell>
  );
}
