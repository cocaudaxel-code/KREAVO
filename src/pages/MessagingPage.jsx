import { useState, useRef, useEffect, useCallback } from "react";

const DEMO_CONVS = [
  {
    id:1, name:"Léo D.", role:"Vidéaste · Nantes", type:"Créateurs",
    av:"LD", col:"linear-gradient(135deg,#8a8a8a,#1f1f1f)", online:true, unread:2, profilePage:"creator-profile",
    project:{ title:"Brand film — Le Voyage à Nantes", status:"active", statusLabel:"En cours" },
    messages:[
      { id:1, from:"them", text:"Bonjour ! J'ai bien reçu le brief, tout est clair 👌", time:"Lun 09:12" },
      { id:2, from:"me",   text:"Super ! Tu penses partir sur quelle durée pour le film ?", time:"Lun 09:45" },
      { id:3, from:"them", text:"Je vise 90 secondes, avec une version 30s pour les reels.", time:"Lun 10:02" },
      { id:4, from:"them", text:"J'ai terminé le premier montage 🎬", time:"Aujourd'hui 11:42" },
      { id:5, from:"them", text:"Tu préfères ambient ou plus rythmé pour la musique ?", time:"Aujourd'hui 11:43" },
    ]
  },
  {
    id:2, name:"Manon B.", role:"Photographe · Nantes", type:"Créateurs",
    av:"MB", col:"linear-gradient(135deg,#8f8f8f,#141414)", online:false, unread:0, profilePage:"creator-profile",
    project:{ title:"Shooting produits — Atelier 44", status:"pending", statusLabel:"Devis en attente" },
    messages:[
      { id:1, from:"me",   text:"Bonjour Manon, je suis intéressé pour un shooting photo.", time:"Mar 16:00" },
      { id:2, from:"them", text:"Bonjour ! Avec plaisir, combien de pièces ?", time:"Mar 16:45" },
      { id:3, from:"them", file:{ name:"Devis_Shooting.pdf", size:"380 Ko" }, time:"Mer 09:00" },
      { id:4, from:"me",   text:"Reçu merci ! Je reviens vers vous rapidement.", time:"Mer 10:30" },
    ]
  },
  {
    id:3, name:"Le Voyage à Nantes", role:"Restaurant · Centre-ville", type:"Commerces",
    av:"LV", col:"linear-gradient(135deg,#b5b5b5,#1d1d1d)", online:true, unread:1, profilePage:"merchant-profile",
    project:null,
    messages:[
      { id:1, from:"them", text:"Bonjour, on cherche un vidéaste pour notre soirée le 20 juin.", time:"Hier 18:20" },
      { id:2, from:"me",   text:"Je vous recommande Léo D. qui travaille avec des restaurants à Nantes.", time:"Hier 18:45" },
      { id:3, from:"them", text:"Parfait, comment on le contacte ?", time:"Aujourd'hui 09:10" },
    ]
  },
  {
    id:4, name:"Inès L.", role:"UGC Creator · Nantes", type:"Créateurs",
    av:"IL", col:"linear-gradient(135deg,#a7a7a7,#1d1d1d)", online:true, unread:0, profilePage:"creator-profile",
    project:{ title:"Pack 3 Reels — Café Scribe", status:"active", statusLabel:"En cours" },
    messages:[
      { id:1, from:"them", text:"Les 3 reels du mois sont prêts !", time:"Jeu 14:00" },
      { id:2, from:"me",   text:"Super, je pars sur la version dynamique.", time:"Jeu 16:30" },
      { id:3, from:"me",   text:"Merci Inès, comme toujours un super boulot 🙌", time:"Jeu 17:00" },
    ]
  },
];

const REPLIES = [
  "Reçu, merci ! 👍",
  "Super, je regarde ça.",
  "Ok parfait, je reviens vers toi rapidement.",
  "Noted ! Je m'en occupe.",
  "Bonne idée, on en discute 🔥",
  "Avec plaisir, je suis disponible la semaine prochaine.",
];

export default function MessagingPage({ showToast, setPage, msgTarget, setMsgTarget, session, setUnreadCount }) {
  const [convs, setConvs] = useState(() => {
    const base = DEMO_CONVS.map(c => ({ ...c, messages:[...c.messages] }));
    if (msgTarget) {
      const exists = base.find(c => c.name === msgTarget.name);
      if (!exists) {
        base.unshift({
          id: Date.now(), name: msgTarget.name, role: msgTarget.role,
          type:"Commerces", av: msgTarget.av || msgTarget.name[0], col: msgTarget.col || "linear-gradient(135deg,#8a8a8a,#1f1f1f)",
          online:true, unread:0, profilePage:"merchant-profile", project:null,
          messages:[{ id:1, from:"me", text: msgTarget.firstMsg || "Bonjour, je souhaite collaborer avec vous !", time:"Maintenant" }]
        });
      }
    }
    return base;
  });

  const [activeId, setActiveId] = useState(() => {
    if (msgTarget) {
      const exists = DEMO_CONVS.find(c => c.name === msgTarget.name);
      return exists ? exists.id : Date.now();
    }
    return 1;
  });

  const [filter, setFilter]   = useState("Tous");
  const [search, setSearch]   = useState("");
  const [inputVal, setInputVal] = useState("");
  const [typing, setTyping]   = useState(false);
  const messagesRef = useRef(null);

  useEffect(() => { if (msgTarget) setMsgTarget(null); }, []);

  const active = convs.find(c => c.id === activeId);
  const totalUnread = convs.reduce((a, c) => a + c.unread, 0);

  const filtered = convs.filter(c => {
    if (filter === "Créateurs" && c.type !== "Créateurs") return false;
    if (filter === "Commerces" && c.type !== "Commerces") return false;
    if (filter === "Non lus"   && c.unread === 0)         return false;
    if (search && !c.name.toLowerCase().includes(search.toLowerCase()) && !c.role.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const openConv = (id) => {
    setActiveId(id);
    setInputVal("");
    setConvs(prev => prev.map(c => c.id === id ? { ...c, unread:0 } : c));
  };

  const sendMsg = useCallback(() => {
    const text = inputVal.trim();
    if (!text || !activeId) return;
    const now = new Date().toLocaleTimeString("fr-FR", { hour:"2-digit", minute:"2-digit" });
    setConvs(prev => prev.map(c =>
      c.id === activeId ? { ...c, messages:[...c.messages, { id:Date.now(), from:"me", text, time:now }] } : c
    ));
    setInputVal("");
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      const reply = REPLIES[Math.floor(Math.random() * REPLIES.length)];
      const replyTime = new Date().toLocaleTimeString("fr-FR", { hour:"2-digit", minute:"2-digit" });
      setConvs(prev => prev.map(c =>
        c.id === activeId ? { ...c, messages:[...c.messages, { id:Date.now()+1, from:"them", text:reply, time:replyTime }] } : c
      ));
      if (document.hidden) {
        document.title = "💬 Nouveau message — KREAVO°";
        setTimeout(() => { document.title = "Messages — KREAVO°"; }, 4000);
        if (setUnreadCount) setUnreadCount(n => n + 1);
      }
    }, 1800);
  }, [inputVal, activeId, setUnreadCount]);

  useEffect(() => {
    if (messagesRef.current) messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
  }, [active?.messages, typing]);

  const initials = (name) => name.split(" ").map(w=>w[0]).join("").slice(0,2).toUpperCase();

  return (
    <div style={{ background:"#f5f5f5", display:"grid", gridTemplateColumns:"320px 1fr", height:"calc(100vh - 47px)", overflow:"hidden" }}>
      <style>{`@keyframes bounceMsg{0%,60%,100%{transform:translateY(0)}30%{transform:translateY(-4px)}}`}</style>

      {/* SIDEBAR */}
      <div style={{ background:"#FFFFFF", borderRight:"1px solid rgba(23,23,23,0.09)", display:"flex", flexDirection:"column", overflow:"hidden" }}>
        <div style={{ padding:"20px 20px 14px", borderBottom:"1px solid rgba(23,23,23,0.08)", flexShrink:0 }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
            <div style={{ fontSize:20, fontWeight:900, letterSpacing:"-.5px" }}>Messages</div>
            {totalUnread > 0 && <div style={{ background:"#2563EB", color:"#fff", fontSize:11, fontWeight:700, padding:"3px 10px", borderRadius:20 }}>{totalUnread} non lu{totalUnread>1?"s":""}</div>}
          </div>
          <div style={{ background:"rgba(23,23,23,0.08)", border:"1px solid rgba(23,23,23,0.11)", borderRadius:50, padding:"9px 14px", display:"flex", alignItems:"center", gap:8 }}>
            <i className="ti ti-search" style={{ fontSize:14, color:"rgba(23,23,23,0.58)" }} />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Rechercher une conversation..."
              style={{ background:"transparent", border:"none", outline:"none", color:"#171717", fontSize:13, flex:1, fontFamily:"Inter,sans-serif" }} />
          </div>
        </div>

        <div style={{ display:"flex", gap:7, padding:"12px 20px", borderBottom:"1px solid rgba(23,23,23,0.08)", flexShrink:0 }}>
          {["Tous","Créateurs","Commerces","Non lus"].map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{
              padding:"5px 12px", borderRadius:20, fontSize:11, fontWeight:600, cursor:"pointer", fontFamily:"Inter,sans-serif",
              background: filter===f ? "#2563EB":"transparent",
              color: filter===f ? "#fff":"rgba(23,23,23,0.64)",
              border: filter===f ? "1px solid #2563EB":"1px solid rgba(23,23,23,0.11)",
            }}>{f}</button>
          ))}
        </div>

        <div style={{ flex:1, overflowY:"auto" }}>
          {!session && (
            <div style={{ margin:"12px 14px", background:"rgba(37,99,235,0.08)", border:"1px solid rgba(37,99,235,0.2)", borderRadius:12, padding:"14px" }}>
              <div style={{ fontSize:12, fontWeight:700, marginBottom:4, display:"flex", alignItems:"center", gap:6 }}>
                <i className="ti ti-eye" style={{ fontSize:14, color:"#2563EB" }} /> Mode démo
              </div>
              <div style={{ fontSize:11, color:"rgba(23,23,23,0.67)", lineHeight:1.5, marginBottom:10 }}>Connecte-toi pour sauvegarder tes vraies conversations.</div>
              <button onClick={() => setPage("auth")} style={{ background:"#2563EB", color:"#fff", border:"none", borderRadius:20, padding:"6px 14px", fontSize:11, fontWeight:700, cursor:"pointer", fontFamily:"Inter,sans-serif" }}>Se connecter</button>
            </div>
          )}

          {filtered.map(c => {
            const last = c.messages[c.messages.length - 1];
            return (
              <div key={c.id} onClick={() => openConv(c.id)} style={{
                display:"flex", alignItems:"center", gap:12, padding:"13px 20px",
                cursor:"pointer", borderBottom:"1px solid rgba(23,23,23,0.06)",
                background: activeId===c.id ? "rgba(37,99,235,0.07)":"transparent",
                borderLeft: activeId===c.id ? "3px solid #2563EB":"3px solid transparent",
                paddingLeft: activeId===c.id ? 17:20, position:"relative",
              }}>
                <div style={{ width:44, height:44, borderRadius:"50%", background:c.col, display:"flex", alignItems:"center", justifyContent:"center", fontSize:14, fontWeight:800, color:"#fff", flexShrink:0, position:"relative" }}>
                  {initials(c.name)}
                  <div style={{ position:"absolute", bottom:1, right:1, width:11, height:11, borderRadius:"50%", background:c.online?"#898989":"rgba(23,23,23,0.52)", border:"2px solid #FFFFFF" }} />
                </div>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:2 }}>
                    <div style={{ fontSize:13, fontWeight:700, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{c.name}</div>
                    <div style={{ fontSize:9, color:"rgba(23,23,23,0.568)", flexShrink:0 }}>{last.time?.split(" ")[0]}</div>
                  </div>
                  <div style={{ fontSize:10, color:"#2563EB", marginBottom:3 }}>{c.role}</div>
                  <div style={{ fontSize:11, color:c.unread?"rgba(23,23,23,0.85)":"rgba(23,23,23,0.628)", whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis", fontWeight:c.unread?600:400 }}>
                    {last.file ? "📎 "+last.file.name : (last.from==="me"?"Vous : ":"")+last.text}
                  </div>
                </div>
                {c.unread > 0 && (
                  <div style={{ position:"absolute", top:13, right:18, background:"#2563EB", color:"#fff", fontSize:9, fontWeight:700, borderRadius:"50%", width:18, height:18, display:"flex", alignItems:"center", justifyContent:"center" }}>{c.unread}</div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* CHAT */}
      {!active ? (
        <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:14, color:"rgba(23,23,23,0.55)" }}>
          <div style={{ width:64, height:64, borderRadius:"50%", background:"rgba(37,99,235,0.08)", border:"1px solid rgba(37,99,235,0.2)", display:"flex", alignItems:"center", justifyContent:"center" }}>
            <i className="ti ti-message-2" style={{ fontSize:26, color:"#2563EB" }} />
          </div>
          <div style={{ fontSize:15, fontWeight:600, color:"rgba(23,23,23,0.64)" }}>Sélectionne une conversation</div>
        </div>
      ) : (
        <div style={{ display:"flex", flexDirection:"column", height:"100%", overflow:"hidden", background:"#FFFFFF" }}>
          {/* Header */}
          <div style={{ padding:"15px 24px", borderBottom:"1px solid rgba(23,23,23,0.09)", display:"flex", alignItems:"center", gap:12, flexShrink:0 }}>
            <div onClick={() => active.profilePage && setPage(active.profilePage)} style={{ display:"flex", alignItems:"center", gap:12, cursor:"pointer", flex:1, minWidth:0 }}>
              <div style={{ width:42, height:42, borderRadius:"50%", background:active.col, display:"flex", alignItems:"center", justifyContent:"center", fontSize:14, fontWeight:800, color:"#fff", flexShrink:0, position:"relative" }}>
                {initials(active.name)}
                <div style={{ position:"absolute", bottom:1, right:1, width:11, height:11, borderRadius:"50%", background:active.online?"#898989":"rgba(23,23,23,0.52)", border:"2px solid #FFFFFF" }} />
              </div>
              <div>
                <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                  <div style={{ fontSize:15, fontWeight:800 }}>{active.name}</div>
                  <div style={{ fontSize:9, color:"rgba(23,23,23,0.58)", background:"rgba(23,23,23,0.08)", padding:"2px 8px", borderRadius:6 }}>Voir le profil →</div>
                </div>
                <div style={{ fontSize:11, color:"rgba(23,23,23,0.64)", marginTop:1, display:"flex", alignItems:"center", gap:5 }}>
                  <span style={{ color:active.online?"#898989":"rgba(23,23,23,0.58)", fontSize:9 }}>●</span>
                  {active.online?"En ligne":"Hors ligne"} · {active.role}
                </div>
              </div>
            </div>
            <div style={{ display:"flex", gap:8, flexShrink:0 }}>
              <button onClick={() => showToast("📞 Appel vidéo bientôt disponible")} style={{ background:"rgba(23,23,23,0.08)", border:"1px solid rgba(23,23,23,0.11)", borderRadius:10, padding:"9px 14px", fontSize:12, fontWeight:600, cursor:"pointer", color:"rgba(23,23,23,0.82)", fontFamily:"Inter,sans-serif", display:"flex", alignItems:"center", gap:6 }}>
                <i className="ti ti-video" style={{ fontSize:14 }} /> Appel
              </button>
              <button onClick={() => showToast("✅ Création de projet bientôt disponible")} style={{ background:"rgba(37,99,235,0.1)", border:"1px solid rgba(37,99,235,0.3)", borderRadius:10, padding:"9px 14px", fontSize:12, fontWeight:600, cursor:"pointer", color:"#2563EB", fontFamily:"Inter,sans-serif", display:"flex", alignItems:"center", gap:6 }}>
                <i className="ti ti-briefcase" style={{ fontSize:14 }} /> Projet
              </button>
            </div>
          </div>

          {/* Project banner */}
          {active.project && (
            <div style={{ background:"rgba(37,99,235,0.06)", borderBottom:"1px solid rgba(37,99,235,0.12)", padding:"10px 24px", display:"flex", alignItems:"center", gap:12, flexShrink:0 }}>
              <div style={{ width:30, height:30, borderRadius:9, background:"rgba(37,99,235,0.15)", border:"1px solid rgba(37,99,235,0.25)", display:"flex", alignItems:"center", justifyContent:"center" }}>
                <i className="ti ti-briefcase" style={{ fontSize:15, color:"#2563EB" }} />
              </div>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:12, fontWeight:700 }}>{active.project.title}</div>
                <div style={{ fontSize:10, color:"rgba(23,23,23,0.64)" }}>Projet · Kreavo</div>
              </div>
              <div style={{ padding:"4px 11px", borderRadius:20, fontSize:10, fontWeight:700,
                background: active.project.status==="active"?"rgba(137,137,137,0.12)":"rgba(173,173,173,0.12)",
                color: active.project.status==="active"?"#898989":"#adadad",
                border: active.project.status==="active"?"1px solid rgba(137,137,137,0.25)":"1px solid rgba(173,173,173,0.25)",
              }}>{active.project.statusLabel}</div>
            </div>
          )}

          {/* Messages */}
          <div ref={messagesRef} style={{ flex:1, overflowY:"auto", padding:"20px 24px", display:"flex", flexDirection:"column", gap:14 }}>
            {active.messages.map((m, i) => {
              const isMe = m.from === "me";
              return (
                <div key={m.id||i} style={{ display:"flex", gap:9, alignItems:"flex-end", flexDirection:isMe?"row-reverse":"row" }}>
                  <div style={{ width:28, height:28, borderRadius:"50%", background:isMe?"#2563EB":active.col, display:"flex", alignItems:"center", justifyContent:"center", fontSize:9, fontWeight:800, color:"#fff", flexShrink:0 }}>
                    {isMe ? "Moi" : initials(active.name)}
                  </div>
                  {m.file ? (
                    <div>
                      <div onClick={() => showToast("📎 "+m.file.name)} style={{ display:"flex", alignItems:"center", gap:10, background:"#f3f3f3", border:"1px solid rgba(23,23,23,0.12)", borderRadius:12, padding:"10px 14px", maxWidth:240, cursor:"pointer" }}>
                        <div style={{ width:34, height:34, borderRadius:9, background:"rgba(37,99,235,0.15)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                          <i className="ti ti-file-text" style={{ fontSize:16, color:"#2563EB" }} />
                        </div>
                        <div>
                          <div style={{ fontSize:12, fontWeight:600, marginBottom:1 }}>{m.file.name}</div>
                          <div style={{ fontSize:10, color:"rgba(23,23,23,0.628)" }}>{m.file.size}</div>
                        </div>
                      </div>
                      <div style={{ fontSize:8, opacity:.4, marginTop:3, textAlign:isMe?"right":"left" }}>{m.time}</div>
                    </div>
                  ) : (
                    <div style={{ maxWidth:"66%", padding:"11px 15px", borderRadius:16, fontSize:13, lineHeight:1.55, ...(isMe ? { background:"#2563EB", borderBottomRightRadius:4, color:"#fff" } : { background:"#f3f3f3", border:"1px solid rgba(23,23,23,0.09)", borderBottomLeftRadius:4, color:"rgba(23,23,23,0.92)" }) }}>
                      {m.text}
                      <div style={{ fontSize:8, opacity:.5, marginTop:5, textAlign:"right" }}>
                        {m.time} {isMe && <i className="ti ti-checks" style={{ fontSize:9 }} />}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
            {typing && (
              <div style={{ display:"flex", gap:9, alignItems:"flex-end" }}>
                <div style={{ width:28, height:28, borderRadius:"50%", background:active.col, display:"flex", alignItems:"center", justifyContent:"center", fontSize:9, fontWeight:800, color:"#fff", flexShrink:0 }}>{initials(active.name)}</div>
                <div style={{ background:"#f3f3f3", border:"1px solid rgba(23,23,23,0.09)", borderRadius:16, borderBottomLeftRadius:4, padding:"10px 16px", display:"flex", alignItems:"center", gap:4 }}>
                  {[0,.15,.3].map((d,i) => (
                    <div key={i} style={{ width:5, height:5, borderRadius:"50%", background:"#2563EB", animation:"bounceMsg .9s infinite", animationDelay:d+"s" }} />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div style={{ padding:"14px 20px", borderTop:"1px solid rgba(23,23,23,0.09)", flexShrink:0 }}>
            <div style={{ display:"flex", gap:10, alignItems:"flex-end" }}>
              <div style={{ flex:1, background:"rgba(23,23,23,0.08)", border:"1px solid rgba(23,23,23,0.11)", borderRadius:14, padding:"9px 14px", display:"flex", alignItems:"flex-end", gap:10 }}>
                <i className="ti ti-mood-smile" style={{ fontSize:17, color:"rgba(23,23,23,0.58)", cursor:"pointer", flexShrink:0 }} onClick={() => showToast("Emojis bientôt 😄")} />
                <textarea value={inputVal} onChange={e => setInputVal(e.target.value)}
                  onKeyDown={e => { if (e.key==="Enter" && !e.shiftKey) { e.preventDefault(); sendMsg(); } }}
                  placeholder="Écrire un message..." rows={1}
                  style={{ flex:1, background:"transparent", border:"none", outline:"none", color:"#171717", fontSize:13, fontFamily:"Inter,sans-serif", resize:"none", maxHeight:90, lineHeight:1.5 }} />
                <i className="ti ti-paperclip" style={{ fontSize:17, color:"rgba(23,23,23,0.61)", cursor:"pointer", flexShrink:0 }} onClick={() => showToast("📎 Pièce jointe bientôt disponible")} />
              </div>
              <button onClick={sendMsg} disabled={!inputVal.trim()} style={{ width:42, height:42, borderRadius:"50%", background:"#2563EB", border:"none", color:"#fff", cursor:inputVal.trim()?"pointer":"default", opacity:inputVal.trim()?1:.4, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                <i className="ti ti-send" style={{ fontSize:16 }} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
