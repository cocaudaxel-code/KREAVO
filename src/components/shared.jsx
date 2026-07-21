import { useState, useCallback } from "react";

export function useToast() {
  const [msg, setMsg] = useState("");
  const [visible, setVisible] = useState(false);
  const showToast = useCallback((m) => {
    setMsg(m); setVisible(true);
    setTimeout(() => setVisible(false), 2300);
  }, []);
  return { msg, visible, showToast };
}

export function Toast({ msg, visible }) {
  return <div className={`toast${visible ? " show" : ""}`}>{msg}</div>;
}

export function useFavorites() {
  const [favorites, setFavorites] = useState([]);
  const toggleFav = useCallback((item) => {
    setFavorites(prev => {
      const exists = prev.find(f => f.id===item.id && f.kind===item.kind);
      return exists ? prev.filter(f => !(f.id===item.id && f.kind===item.kind)) : [...prev, item];
    });
  }, []);
  const isFav = useCallback((id, kind) => favorites.some(f => f.id===id && f.kind===kind), [favorites]);
  return { favorites, toggleFav, isFav };
}

export function FavoritesPanel({ favorites, setPage, onClose }) {
  return (
    <div style={{ position:"fixed", top:52, right:16, width:280, maxHeight:400, background:"#f3f3f3", border:"1px solid rgba(23,23,23,0.12)", borderRadius:16, zIndex:200, overflow:"hidden", boxShadow:"0 16px 48px rgba(23,23,23,0.18)" }}>
      <div style={{ padding:"14px 16px 10px", borderBottom:"1px solid rgba(23,23,23,0.09)", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
        <div style={{ fontSize:13, fontWeight:700 }}>Mes favoris <span style={{ color:"#2563EB" }}>({favorites.length})</span></div>
        <button onClick={onClose} style={{ background:"none", border:"none", color:"rgba(23,23,23,0.64)", cursor:"pointer", fontSize:16 }}>✕</button>
      </div>
      <div style={{ overflowY:"auto", maxHeight:330 }}>
        {favorites.length === 0 ? (
          <div style={{ padding:"32px 16px", textAlign:"center", color:"rgba(23,23,23,0.58)", fontSize:12 }}>
            <div style={{ fontSize:24, marginBottom:8 }}>♡</div>Aucun favori pour l'instant
          </div>
        ) : favorites.map((f,i) => (
          <div key={i} onClick={() => { setPage(f.kind==="creator"?"creator-profile":"merchant-profile"); onClose(); }}
            style={{ display:"flex", alignItems:"center", gap:10, padding:"10px 16px", borderBottom:"1px solid rgba(23,23,23,0.07)", cursor:"pointer" }}
            onMouseEnter={e=>e.currentTarget.style.background="rgba(37,99,235,0.06)"}
            onMouseLeave={e=>e.currentTarget.style.background="transparent"}
          >
            <div style={{ width:36, height:36, borderRadius:f.kind==="creator"?"50%":10, background:f.color, display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:700, color:"#2563EB", flexShrink:0 }}>
              {f.kind==="creator" ? f.initials : "🍽️"}
            </div>
            <div style={{ flex:1, minWidth:0 }}>
              <div style={{ fontSize:12, fontWeight:600, marginBottom:1, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{f.name}</div>
              <div style={{ fontSize:10, color:"#2563EB" }}>{f.role}</div>
            </div>
            <div style={{ fontSize:10, color:"rgba(23,23,23,0.58)", background:f.kind==="creator"?"rgba(37,99,235,0.08)":"rgba(159,159,159,0.08)", padding:"2px 7px", borderRadius:20 }}>
              {f.kind==="creator"?"Créateur":"Commerce"}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Navbar({ page, setPage, favorites, favOpen, setFavOpen, session, onLogout, unreadCount=0 }) {
  const isCreator = session?.user?.user_metadata?.type === "creator";
  const tabs = [
    { id:"hero",        label:"Accueil" },
    { id:"creators",    label:"Créateurs" },
    { id:"commercants", label:"Commerçants" },
    { id:"messages",    label:"Messages" },
    ...(isCreator ? [{ id:"billing", label:"Devis" }] : []),
    { id:"how",         label:"Comment ça marche ?" },
  ];
  return (
    <nav style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"13px 28px", background:"#FFFFFF", borderBottom:"1px solid rgba(23,23,23,0.09)", position:"sticky", top:0, zIndex:100 }}>
      <div onClick={() => setPage("hero")} style={{ fontSize:17, fontWeight:900, letterSpacing:"-.5px", cursor:"pointer" }}>
        KREAVO<span style={{ color:"#2563EB" }}>°</span>
      </div>
      <div style={{ display:"flex", gap:4 }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setPage(t.id)} style={{ padding:"9px 18px", borderRadius:8, fontSize:13, fontWeight:500, cursor:"pointer", color:page===t.id?"#2563EB":"rgba(23,23,23,0.67)", background:page===t.id?"rgba(37,99,235,0.08)":"transparent", border:"none", position:"relative", display:"flex", alignItems:"center", gap:6 }}>
            {t.label}
            {t.id==="messages" && unreadCount > 0 && (
              <span style={{ background:"#2563EB", color:"#fff", fontSize:9, fontWeight:700, borderRadius:"50%", width:16, height:16, display:"inline-flex", alignItems:"center", justifyContent:"center" }}>{unreadCount}</span>
            )}
          </button>
        ))}
      </div>
      <div style={{ display:"flex", alignItems:"center", gap:10 }}>
        {/* Favoris */}
        <button onClick={() => setFavOpen(o=>!o)} style={{ background:"rgba(23,23,23,0.08)", border:"1px solid rgba(23,23,23,0.12)", borderRadius:"50%", width:34, height:34, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", position:"relative" }}>
          <i className="ti ti-heart" style={{ fontSize:15, color:favorites.length>0?"#2563EB":"rgba(23,23,23,0.7)" }} />
          {favorites.length > 0 && (
            <div style={{ position:"absolute", top:-4, right:-4, background:"#2563EB", color:"#fff", fontSize:8, fontWeight:700, borderRadius:"50%", width:16, height:16, display:"flex", alignItems:"center", justifyContent:"center" }}>{favorites.length}</div>
          )}
        </button>

        {session ? (
          /* Connecté */
          <>
            <button onClick={() => setPage("account")} style={{ background:"rgba(37,99,235,0.1)", border:"1px solid rgba(37,99,235,0.3)", borderRadius:"50%", width:34, height:34, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}>
              <i className="ti ti-user" style={{ fontSize:15, color:"#2563EB" }} />
            </button>
            <button onClick={onLogout} className="btn-s" style={{ fontSize:12, padding:"7px 14px" }}>
              <i className="ti ti-logout" style={{ fontSize:13 }} /> Déconnexion
            </button>
          </>
        ) : (
          /* Non connecté */
          <>
            <button onClick={() => setPage("auth")} className="btn-s" style={{ fontSize:12, padding:"7px 14px" }}>
              Connexion
            </button>
            <button onClick={() => setPage("auth")} className="btn-p">
              Rejoindre Kreavo
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export function SectionTitle({ children }) {
  return (
    <div style={{ fontSize:15, fontWeight:800, marginBottom:16, display:"flex", alignItems:"center", gap:8 }}>
      {children}
      <div style={{ flex:1, height:1, background:"rgba(23,23,23,0.09)" }} />
    </div>
  );
}

export function TabBar({ tabs, active, setActive, sticky=true }) {
  return (
    <div style={{ display:"flex", borderBottom:"1px solid rgba(23,23,23,0.09)", padding:"0 28px", background:"#FFFFFF", position:sticky?"sticky":"static", top:47, zIndex:40 }}>
      {tabs.map(t => (
        <button key={t} onClick={() => setActive(t)} style={{ padding:"13px 16px", fontSize:12, fontWeight:500, cursor:"pointer", color:active===t?"#2563EB":"rgba(23,23,23,0.64)", borderBottom:active===t?"2px solid #2563EB":"2px solid transparent", background:"transparent", border:"none" }}>{t}</button>
      ))}
    </div>
  );
}
