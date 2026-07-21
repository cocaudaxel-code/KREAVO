import { useState, useEffect, useRef } from "react";
import { MERCHANT_PROFILE } from "../data";
import { SectionTitle, TabBar } from "../components/shared";

const M = MERCHANT_PROFILE;

export default function MerchantProfilePage({ setPage, showToast, openMessageWith, toggleFav, isFav }) {
  const [tab, setTab]         = useState("Avant / Après");
  const [cFilter, setCFilter] = useState("Tout");
  const [sliderPct, setSliderPct] = useState(50);
  const dragging = useRef(false);
  const sliderRef = useRef(null);
  const favKey = { id:"merchant-1", kind:"commerce", name:M.name, role:M.type, color:"#0c0c0c", initials:"LV" };
  const faved = isFav("merchant-1","commerce");

  useEffect(() => {
    if (tab==="Avant / Après") setTimeout(() => { document.querySelectorAll(".aa-bar").forEach(el => { el.style.width=el.dataset.w; }); }, 100);
  }, [tab]);

  const onMouseDown = (e) => { dragging.current=true; update(e.clientX); };
  const onMouseMove = (e) => { if (dragging.current) update(e.clientX); };
  const onMouseUp   = () => { dragging.current=false; };
  const onTouchStart = (e) => { dragging.current=true; update(e.touches[0].clientX); };
  const onTouchMove  = (e) => { if (dragging.current) update(e.touches[0].clientX); };
  const update = (x) => {
    if (!sliderRef.current) return;
    const rect = sliderRef.current.getBoundingClientRect();
    setSliderPct(Math.min(Math.max((x-rect.left)/rect.width*100, 5), 95));
  };

  const handleCollaborate = () => {
    openMessageWith({
      name: M.name, role: M.type,
      av:"LV", col:"#0c0c0c",
      firstMsg:`Bonjour ! Je suis vidéaste sur Kreavo et j'aimerais collaborer avec ${M.name}. Êtes-vous disponible pour discuter d'un projet ?`
    });
  };

  const contentFiltered = cFilter==="Tout" ? M.content : M.content.filter(c => c.cat===cFilter || c.type===cFilter);

  return (
    <div style={{ background:"#f5f5f5" }} onMouseMove={onMouseMove} onMouseUp={onMouseUp} onTouchMove={onTouchMove} onTouchEnd={onMouseUp}>
      {/* Back */}
      <div style={{ padding:"10px 28px", borderBottom:"1px solid rgba(23,23,23,0.09)", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
        <button className="btn-s" style={{ fontSize:11 }} onClick={() => setPage("commercants")}>
          <i className="ti ti-arrow-left" style={{ fontSize:12 }} /> Commerçants
        </button>
        <div style={{ display:"flex", gap:8 }}>
          <button className="btn-s" onClick={() => { toggleFav(favKey); showToast(faved?"Retiré des favoris":"Ajouté aux favoris ❤️"); }} style={{ color: faved?"#2563EB":"#fff", borderColor: faved?"rgba(37,99,235,0.5)":"rgba(23,23,23,0.52)" }}>
            <i className={`ti ti-heart${faved?"-filled":""}`} style={{ fontSize:13 }} /> {faved?"Sauvegardé":"Sauvegarder"}
          </button>
          <button className="btn-p" onClick={handleCollaborate}>
            <i className="ti ti-message" style={{ fontSize:13 }} /> Collaborer
          </button>
        </div>
      </div>

      {/* Cover */}
      <div style={{ height:220, position:"relative", overflow:"hidden", background:"linear-gradient(135deg,#0b0b0b,#161616,#FFFFFF)" }}>
        <div style={{ position:"absolute", inset:0, background:"linear-gradient(to bottom,rgba(0,0,0,0.1),rgba(8,8,8,0.92))" }} />
        <div style={{ position:"absolute", width:500, height:300, borderRadius:"50%", background:"radial-gradient(circle,rgba(37,99,235,0.1) 0%,transparent 70%)", top:-60, left:"20%", pointerEvents:"none" }} />
        <div style={{ position:"absolute", top:16, left:20, display:"flex", gap:8 }}>
          {[["ti-building-store","Restaurant","rgba(23,23,23,0.12)","rgba(23,23,23,0.76)"],["ti-circle-check","Partenaire Kreavo","rgba(137,137,137,0.3)","#898989"]].map(([ic,lb,bc,tc])=>(
            <div key={lb} style={{ background:"rgba(0,0,0,0.6)", border:`1px solid ${bc}`, borderRadius:20, padding:"4px 10px", fontSize:10, fontWeight:600, color:tc, display:"flex", alignItems:"center", gap:5 }}>
              <i className={`ti ${ic}`} style={{ fontSize:10, color:tc }} /> {lb}
            </div>
          ))}
        </div>
      </div>

      {/* Header */}
      <div style={{ padding:"0 28px 20px", marginTop:-56 }}>
        <div style={{ position:"relative", display:"inline-block", marginBottom:14 }}>
          <div style={{ width:88, height:88, borderRadius:18, border:"3px solid #f5f5f5", background:"linear-gradient(135deg,#161616,#0b0b0b)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:28, position:"relative" }}>
            🍽️<div style={{ position:"absolute", inset:-4, borderRadius:20, border:"1.5px solid rgba(37,99,235,0.35)" }} />
          </div>
        </div>
        <div style={{ display:"flex", justifyContent:"space-between", flexWrap:"wrap", gap:12 }}>
          <div>
            <div style={{ display:"inline-flex", alignItems:"center", gap:4, background:"rgba(37,99,235,0.12)", border:"1px solid rgba(37,99,235,0.3)", borderRadius:20, padding:"3px 9px", fontSize:10, fontWeight:600, color:"#2563EB", marginBottom:6 }}>
              <i className="ti ti-rosette-discount-check" style={{ fontSize:11 }} /> Profil vérifié
            </div>
            <div style={{ fontSize:28, fontWeight:900, letterSpacing:"-.5px", marginBottom:3 }}>{M.name}</div>
            <div style={{ fontSize:13, color:"#2563EB", fontWeight:600, marginBottom:6 }}>{M.type}</div>
            <div style={{ fontSize:12, color:"rgba(23,23,23,0.67)", display:"flex", gap:14, flexWrap:"wrap", marginBottom:12 }}>
              <span><i className="ti ti-map-pin" style={{ fontSize:12, color:"#2563EB" }} /> {M.city}</span>
              <span><i className="ti ti-clock" style={{ fontSize:11 }} /> Ouvert · 12h–14h30 / 19h–22h30</span>
            </div>
            <p style={{ fontSize:13, color:"rgba(23,23,23,0.73)", lineHeight:1.65, maxWidth:580, marginBottom:14 }}>{M.desc}</p>
            <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
              <span style={{ padding:"4px 11px", borderRadius:20, fontSize:10, fontWeight:500, background:"rgba(37,99,235,0.1)", border:"1px solid rgba(37,99,235,0.3)", color:"#2563EB" }}>Ouvert ce soir</span>
              {M.tags.map(t => <span key={t} style={{ padding:"4px 11px", borderRadius:20, fontSize:10, background:"rgba(23,23,23,0.08)", border:"1px solid rgba(23,23,23,0.12)", color:"rgba(23,23,23,0.73)" }}>{t}</span>)}
            </div>
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:8, alignItems:"flex-end" }}>
            <div style={{ background:"#FFFFFF", border:"1px solid rgba(23,23,23,0.1)", borderRadius:10, padding:"12px 16px", textAlign:"center" }}>
              <div style={{ fontSize:24, fontWeight:900, color:"#2563EB" }}>★ {M.rating}</div>
              <div style={{ fontSize:9, color:"rgba(23,23,23,0.61)", marginTop:2 }}>{M.googleReviews} avis Google</div>
            </div>
            <div style={{ fontSize:10, color:"rgba(23,23,23,0.568)" }}>Membre Kreavo depuis Jan. 2024</div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(5,1fr)", borderTop:"1px solid rgba(23,23,23,0.09)", borderBottom:"1px solid rgba(23,23,23,0.09)", background:"#FFFFFF" }}>
        {[[M.engagement,"Engagement\nInstagram"],[M.views,"Vues mensuelles\ncontenu Kreavo"],[M.projects,"Projets\nréalisés"],[M.creatorsCount,"Créateurs\npartenaires"],[M.rating+"★","Note moyenne\n"+M.googleReviews+" avis"]].map(([n,l],i)=>(
          <div key={l} style={{ padding:"14px 10px", textAlign:"center", borderRight:i<4?"1px solid rgba(23,23,23,0.09)":"none" }}>
            <div style={{ fontSize:18, fontWeight:800, color:"#2563EB", marginBottom:2 }}>{n}</div>
            <div style={{ fontSize:9, color:"rgba(23,23,23,0.61)", lineHeight:1.35 }}>{l}</div>
          </div>
        ))}
      </div>

      <TabBar tabs={["Avant / Après","Contenu ("+M.content.length+")","Avis ("+M.googleReviews+")"]} active={tab} setActive={setTab} />

      {/* AVANT / APRÈS */}
      {tab==="Avant / Après" && (
        <div style={{ padding:"24px 28px" }}>
          <SectionTitle>Impact Kreavo</SectionTitle>
          <p style={{ fontSize:12, color:"rgba(23,23,23,0.64)", marginBottom:20, lineHeight:1.6 }}>Résultats mesurés depuis le début de la collaboration en janvier 2024.</p>

          <div style={{ fontSize:13, fontWeight:800, marginBottom:10, display:"flex", alignItems:"center", gap:8 }}>
            Qualité visuelle — avant / après <div style={{ flex:1, height:1, background:"rgba(23,23,23,0.09)" }} />
          </div>
          <div ref={sliderRef} onMouseDown={onMouseDown} onTouchStart={onTouchStart}
            style={{ position:"relative", borderRadius:14, overflow:"hidden", marginBottom:8, cursor:"ew-resize", userSelect:"none", height:240, border:"1px solid rgba(23,23,23,0.1)" }}>
            <div style={{ position:"absolute", inset:0, background:"linear-gradient(135deg,#0e0e0e,#191919,#090909)" }}>
              <div style={{ position:"absolute", top:12, right:12, background:"rgba(37,99,235,0.8)", borderRadius:20, padding:"4px 10px", fontSize:10, fontWeight:700 }}>APRÈS</div>
              <div style={{ position:"absolute", bottom:12, left:12, fontSize:11, color:"rgba(23,23,23,0.76)", background:"rgba(0,0,0,0.5)", padding:"5px 10px", borderRadius:8 }}>📸 Shot by Léo D. · Kreavo</div>
            </div>
            <div style={{ position:"absolute", inset:0, overflow:"hidden", width:sliderPct+"%" }}>
              <div style={{ position:"absolute", inset:0, background:"linear-gradient(135deg,#1a1a1a,#2a2a2a,#FFFFFF)", minWidth:"300px" }}>
                <div style={{ position:"absolute", top:12, left:12, background:"rgba(0,0,0,0.7)", borderRadius:20, padding:"4px 10px", fontSize:10, fontWeight:700, color:"rgba(23,23,23,0.82)" }}>AVANT</div>
                <div style={{ position:"absolute", bottom:12, left:12, fontSize:11, color:"rgba(23,23,23,0.67)", background:"rgba(0,0,0,0.5)", padding:"5px 10px", borderRadius:8 }}>📱 Photo smartphone</div>
              </div>
              <div style={{ position:"absolute", top:0, bottom:0, right:0, width:2, background:"#2563EB", boxShadow:"0 0 12px rgba(37,99,235,0.8)" }}>
                <div style={{ position:"absolute", top:"50%", transform:"translateY(-50%)", right:-18, width:36, height:36, borderRadius:"50%", background:"#2563EB", border:"3px solid #fff", boxShadow:"0 0 16px rgba(37,99,235,0.7)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, fontWeight:700, cursor:"ew-resize" }}>⇔</div>
              </div>
            </div>
          </div>
          <div style={{ textAlign:"center", fontSize:10, color:"rgba(23,23,23,0.58)", marginBottom:24 }}>← Glisse pour comparer →</div>

          <SectionTitle>Métriques clés</SectionTitle>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:14, marginBottom:32 }}>
            {M.aaStats.map(s => (
              <div key={s.label} style={{ background:"#FFFFFF", border:"1px solid rgba(23,23,23,0.1)", borderRadius:12, padding:16 }}>
                <div style={{ fontSize:10, color:"rgba(23,23,23,0.628)", marginBottom:12, textTransform:"uppercase", letterSpacing:.5 }}>{s.label}</div>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end", marginBottom:8 }}>
                  <span style={{ fontSize:13, color:"rgba(23,23,23,0.61)", fontWeight:600 }}>{s.before}</span>
                  <span style={{ fontSize:14, color:"rgba(23,23,23,0.52)" }}>→</span>
                  <span style={{ fontSize:20, fontWeight:900, color:"#2563EB" }}>{s.after}</span>
                </div>
                <div style={{ height:4, background:"rgba(23,23,23,0.08)", borderRadius:2, overflow:"hidden", marginBottom:6 }}>
                  <div className="aa-bar" data-w={s.pct+"%"} style={{ height:"100%", background:"#2563EB", borderRadius:2, width:0, transition:"width .8s ease" }} />
                </div>
                <span style={{ fontSize:10, fontWeight:700, color:s.up?"#898989":"#777777" }}>{s.up?"↑":"↓"} {s.change}</span>
              </div>
            ))}
          </div>

          <SectionTitle>Créateurs partenaires</SectionTitle>
          <div style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
            {[{av:"LD",col:"#191919",name:"Léo D.",role:"Vidéaste · Nantes"},{av:"MB",col:"#101010",name:"Manon B.",role:"Photographe · Paris"},{av:"TV",col:"#070707",name:"Theo V.",role:"Drone · Marseille"}].map(c=>(
              <div key={c.av} onClick={() => setPage("creator-profile")} style={{ display:"flex", alignItems:"center", gap:8, background:"#FFFFFF", border:"1px solid rgba(23,23,23,0.1)", borderRadius:50, padding:"6px 14px 6px 6px", cursor:"pointer" }}>
                <div style={{ width:28, height:28, borderRadius:"50%", background:c.col, display:"flex", alignItems:"center", justifyContent:"center", fontSize:10, fontWeight:700, color:"#2563EB" }}>{c.av}</div>
                <div><div style={{ fontSize:11, fontWeight:600 }}>{c.name}</div><div style={{ fontSize:9, color:"rgba(23,23,23,0.64)" }}>{c.role}</div></div>
              </div>
            ))}
            <div onClick={handleCollaborate} style={{ display:"flex", alignItems:"center", gap:8, background:"rgba(37,99,235,0.08)", border:"1px solid rgba(37,99,235,0.3)", borderRadius:50, padding:"6px 14px 6px 6px", cursor:"pointer" }}>
              <div style={{ width:28, height:28, borderRadius:"50%", background:"rgba(37,99,235,0.15)", display:"flex", alignItems:"center", justifyContent:"center" }}>
                <i className="ti ti-message" style={{ fontSize:13, color:"#2563EB" }} />
              </div>
              <div style={{ fontSize:11, fontWeight:600, color:"#2563EB" }}>Proposer une collab</div>
            </div>
          </div>
        </div>
      )}

      {/* CONTENU */}
      {tab.startsWith("Contenu") && (
        <div style={{ padding:"24px 28px" }}>
          <div style={{ display:"flex", gap:7, marginBottom:16, flexWrap:"wrap" }}>
            {["Tout","Vidéos","Photos","Reels"].map(f=>(
              <button key={f} onClick={()=>setCFilter(f)} style={{ padding:"5px 12px", borderRadius:20, fontSize:11, fontWeight:500, cursor:"pointer", fontFamily:"Inter,sans-serif", background:cFilter===f?"#2563EB":"transparent", color:cFilter===f?"#fff":"rgba(23,23,23,0.67)", border:cFilter===f?"1px solid #2563EB":"1px solid rgba(23,23,23,0.12)" }}>{f}</button>
            ))}
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:10 }}>
            {contentFiltered.map((c,i)=>(
              <div key={i} onClick={()=>showToast(c.title)} style={{ gridColumn:i===0||i===4?"span 2":"span 1", borderRadius:10, overflow:"hidden", position:"relative", cursor:"pointer", border:"1px solid rgba(23,23,23,0.09)", aspectRatio:i===0||i===4?"16/9":"9/16" }}>
                <div style={{ width:"100%", height:"100%", background:c.bg }} />
                <div style={{ position:"absolute", top:7, left:7, borderRadius:20, padding:"3px 8px", fontSize:9, fontWeight:600, display:"flex", alignItems:"center", gap:3, background:c.type==="Vidéo"?"rgba(37,99,235,0.75)":"rgba(0,0,0,0.6)" }}>
                  <i className={`ti ti-${c.type==="Vidéo"?"player-play":"camera"}`} style={{ fontSize:9 }} /> {c.type}
                </div>
                <div style={{ position:"absolute", bottom:8, left:10, right:10 }}>
                  <div style={{ fontSize:10, fontWeight:600, marginBottom:2 }}>{c.title}</div>
                  <div style={{ fontSize:9, color:"rgba(23,23,23,0.73)" }}>{c.meta}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* AVIS */}
      {tab.startsWith("Avis") && (
        <div style={{ padding:"24px 28px" }}>
          <div style={{ display:"flex", gap:20, marginBottom:22, flexWrap:"wrap" }}>
            <div style={{ background:"#FFFFFF", border:"1px solid rgba(23,23,23,0.1)", borderRadius:14, padding:"20px 24px", textAlign:"center", minWidth:120 }}>
              <div style={{ fontSize:52, fontWeight:900, color:"#2563EB", lineHeight:1 }}>{M.rating}</div>
              <div style={{ color:"#2563EB", fontSize:14, margin:"4px 0" }}>★★★★★</div>
              <div style={{ fontSize:10, color:"rgba(23,23,23,0.61)" }}>{M.googleReviews} avis</div>
            </div>
            <div style={{ flex:1, background:"#FFFFFF", border:"1px solid rgba(23,23,23,0.1)", borderRadius:14, padding:"16px 20px", display:"flex", flexDirection:"column", gap:7, justifyContent:"center" }}>
              {[[5,89],[4,8],[3,2],[2,1],[1,0]].map(([s,p])=>(
                <div key={s} style={{ display:"flex", alignItems:"center", gap:8 }}>
                  <span style={{ fontSize:10, color:"rgba(23,23,23,0.64)", width:24, textAlign:"right" }}>{s}★</span>
                  <div style={{ flex:1, height:4, background:"rgba(23,23,23,0.09)", borderRadius:2, overflow:"hidden" }}><div style={{ height:"100%", background:"#2563EB", borderRadius:2, width:p+"%" }} /></div>
                  <span style={{ fontSize:9, color:"rgba(23,23,23,0.58)", width:24 }}>{Math.round(M.googleReviews*p/100)}</span>
                </div>
              ))}
            </div>
          </div>
          {M.reviews.map((r,i)=>(
            <div key={i} style={{ background:"#FFFFFF", border:"1px solid rgba(23,23,23,0.09)", borderRadius:12, padding:16, marginBottom:12 }}>
              <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:10 }}>
                <div style={{ width:36, height:36, borderRadius:"50%", background:r.col, display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:700, color:"#2563EB", flexShrink:0 }}>{r.av}</div>
                <div><div style={{ fontSize:12, fontWeight:600, marginBottom:1 }}>{r.name}</div><div style={{ fontSize:10, color:"rgba(23,23,23,0.61)" }}>{r.sub}</div></div>
                <div style={{ marginLeft:"auto", color:"#2563EB", fontSize:11 }}>{"★".repeat(r.stars)}{"☆".repeat(5-r.stars)}</div>
              </div>
              <p style={{ fontSize:11, color:"rgba(23,23,23,0.73)", lineHeight:1.65 }}>{r.text}</p>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginTop:8 }}>
                <span style={{ display:"inline-flex", alignItems:"center", gap:4, background:"rgba(37,99,235,0.1)", border:"1px solid rgba(37,99,235,0.2)", borderRadius:4, padding:"2px 7px", fontSize:9, color:"#2563EB" }}><i className="ti ti-star" style={{ fontSize:9 }} />{r.tag}</span>
                <div style={{ fontSize:9, color:"rgba(23,23,23,0.55)" }}>{r.date}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
