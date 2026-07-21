import { useState, useEffect } from "react";
import { CREATOR_PROFILE } from "../data";
import { SectionTitle, TabBar } from "../components/shared";

const C = CREATOR_PROFILE;

const REVIEWS = [
  { name:"Sophie M.",  company:"Big Mamma Lyon",       stars:5, av:"SM", col:"#111111", text:"Yanis est exceptionnel. Les reels ont généré +40% d'engagement sur notre Instagram.", date:"Il y a 2 semaines" },
  { name:"Thomas B.",  company:"Fitness Park Nantes",  stars:5, av:"TB", col:"#101010", text:"Ultra pro, ponctuel, créatif. Le brand film est maintenant notre vitrine principale.", date:"Il y a 1 mois" },
  { name:"Inès L.",    company:"L'Atelier Bordeaux",   stars:5, av:"IL", col:"#090909", text:"3 collaborations. À chaque fois le résultat dépasse nos attentes.", date:"Il y a 2 mois" },
  { name:"Marc D.",    company:"Poke House Lyon",      stars:4, av:"MD", col:"#0f0f0f", text:"Très bon travail. Résultat final impeccable. Je recommande.", date:"Il y a 3 mois" },
];

// Grille de tarifs par spécialité
const TARIFS = [
  { label:"Reel Instagram",       duree:"30–60 sec", prix:"250–400€",  desc:"Tournage + montage + musique licensée" },
  { label:"Brand Film",           duree:"60–120 sec", prix:"600–900€", desc:"Scénario + tournage + montage cinéma" },
  { label:"Shooting photo",       duree:"2–3h",      prix:"300–500€",  desc:"30–50 photos retouchées livrées" },
  { label:"Spot publicitaire",    duree:"15–30 sec", prix:"450–700€",  desc:"Script + tournage + motion design" },
  { label:"Vue drone",            duree:"30–60 min", prix:"350–500€",  desc:"Vol + montage + 10 plans livrés" },
  { label:"Pack contenu mensuel", duree:"Mensuel",   prix:"800–1200€", desc:"4 reels + 20 photos / mois" },
];

export default function CreatorProfilePage({ setPage, showToast, toggleFav, isFav, openMessageWith }) {
  const [tab, setTab]       = useState("Portfolio");
  const [pFilter, setPFilter] = useState("Tout");
  const [tarifOpen, setTarifOpen] = useState(null);

  const favKey = { id:"creator-3", kind:"creator", name:C.name, role:C.role, color:"#0f0f0f", initials:"YG" };
  const faved = isFav("creator-3","creator");

  useEffect(() => {
    if (tab==="À propos") {
      setTimeout(() => {
        document.querySelectorAll(".skill-fill").forEach(el => { el.style.width=el.dataset.w; });
      }, 80);
    }
  }, [tab]);

  const portfolioFilters = ["Tout","Photos","Vidéos","Reels","Brand Film"];
  const filtered = pFilter==="Tout" ? C.portfolio : C.portfolio.filter(p =>
    p.cat===pFilter || p.type===(pFilter==="Photos"?"Photo":pFilter==="Vidéos"?"Vidéo":pFilter)
  );

  const handleContact = () => {
    openMessageWith({
      name: C.name, role: C.role, av:"YG", col:"#0f0f0f",
      firstMsg:`Bonjour ${C.name} ! J'ai vu ton profil sur Kreavo et je souhaite collaborer avec toi. Est-ce que tu serais disponible pour discuter d'un projet ?`
    });
  };

  return (
    <div style={{ background:"#f5f5f5" }}>
      {/* Back */}
      <div style={{ padding:"10px 28px", borderBottom:"1px solid rgba(23,23,23,0.09)", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
        <button className="btn-s" style={{ fontSize:11 }} onClick={()=>setPage("creators")}>
          <i className="ti ti-arrow-left" style={{ fontSize:12 }} /> Créateurs
        </button>
        <div style={{ display:"flex", gap:8 }}>
          <button className="btn-s" onClick={()=>{ toggleFav(favKey); showToast(faved?"Retiré des favoris":"Ajouté aux favoris ❤️"); }}
            style={{ color:faved?"#2563EB":"#fff", borderColor:faved?"rgba(37,99,235,0.5)":"rgba(23,23,23,0.52)" }}>
            <i className={`ti ti-heart${faved?"-filled":""}`} style={{ fontSize:13 }} /> {faved?"Sauvegardé":"Sauvegarder"}
          </button>
          <button className="btn-p" onClick={handleContact}>
            <i className="ti ti-message" style={{ fontSize:13 }} /> Contacter
          </button>
        </div>
      </div>

      {/* Cover */}
      <div style={{ height:200, position:"relative", overflow:"hidden", background:"linear-gradient(135deg,#0b0b0b,#0c0c0c)" }}>
        <div style={{ position:"absolute", inset:0, background:"linear-gradient(to bottom,transparent 40%,rgba(8,8,8,0.95))" }} />
        <div style={{ position:"absolute", inset:0, opacity:.05, backgroundImage:"repeating-linear-gradient(0deg,transparent,transparent 40px,rgba(37,99,235,.5) 40px,rgba(37,99,235,.5) 41px),repeating-linear-gradient(90deg,transparent,transparent 40px,rgba(37,99,235,.5) 40px,rgba(37,99,235,.5) 41px)" }} />
      </div>

      {/* Header */}
      <div style={{ padding:"0 28px 20px", marginTop:-56 }}>
        <div style={{ position:"relative", display:"inline-block", marginBottom:14 }}>
          <div style={{ width:88, height:88, borderRadius:"50%", border:"3px solid #f5f5f5", background:"linear-gradient(135deg,#191919,#0b0b0b)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:28, fontWeight:900, color:"#2563EB" }}>
            {C.initials}
          </div>
          <div style={{ position:"absolute", inset:-4, borderRadius:"50%", border:"1.5px solid rgba(37,99,235,0.35)" }} />
          <div style={{ position:"absolute", bottom:4, right:4, width:14, height:14, borderRadius:"50%", background:"#898989", border:"2px solid #f5f5f5" }} />
        </div>

        <div style={{ display:"flex", justifyContent:"space-between", flexWrap:"wrap", gap:12 }}>
          <div>
            <div style={{ display:"inline-flex", alignItems:"center", gap:4, background:"rgba(37,99,235,0.12)", border:"1px solid rgba(37,99,235,0.3)", borderRadius:20, padding:"3px 9px", fontSize:10, fontWeight:600, color:"#2563EB", marginBottom:6 }}>
              <i className="ti ti-rosette-discount-check" style={{ fontSize:11 }} /> Profil vérifié
            </div>
            <div style={{ fontSize:26, fontWeight:900, letterSpacing:"-.5px", marginBottom:3 }}>{C.name}</div>
            <div style={{ fontSize:13, color:"#2563EB", fontWeight:600, marginBottom:6 }}>{C.role}</div>
            <div style={{ fontSize:12, color:"rgba(23,23,23,0.67)", display:"flex", alignItems:"center", gap:12, marginBottom:12 }}>
              <span><i className="ti ti-map-pin" style={{ fontSize:12, color:"#2563EB" }} /> {C.city}</span>
              <span><i className="ti ti-clock" style={{ fontSize:11 }} /> Répond en &lt; 2h</span>
            </div>
            <p style={{ fontSize:13, color:"rgba(23,23,23,0.73)", lineHeight:1.65, maxWidth:560, marginBottom:14 }}>{C.bio}</p>
            <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
              <span style={{ padding:"4px 11px", borderRadius:20, fontSize:10, fontWeight:500, background:"rgba(37,99,235,0.1)", border:"1px solid rgba(37,99,235,0.3)", color:"#2563EB" }}>Disponible</span>
              {C.tags.map(t=><span key={t} style={{ padding:"4px 11px", borderRadius:20, fontSize:10, background:"rgba(23,23,23,0.08)", border:"1px solid rgba(23,23,23,0.12)", color:"rgba(23,23,23,0.73)" }}>{t}</span>)}
            </div>
          </div>
          {/* Tarif rapide */}
          <div style={{ display:"flex", flexDirection:"column", gap:8, alignItems:"flex-end" }}>
            <div style={{ background:"#FFFFFF", border:"1px solid rgba(23,23,23,0.1)", borderRadius:10, padding:"12px 16px", textAlign:"center", minWidth:140 }}>
              <div style={{ fontSize:11, color:"rgba(23,23,23,0.64)", marginBottom:4 }}>À partir de</div>
              <div style={{ fontSize:22, fontWeight:900, color:"#2563EB" }}>250€</div>
              <div style={{ fontSize:9, color:"rgba(23,23,23,0.58)", marginTop:2 }}>par projet</div>
              <button onClick={()=>setTab("Tarifs")} style={{ marginTop:10, width:"100%", background:"rgba(37,99,235,0.1)", border:"1px solid rgba(37,99,235,0.25)", borderRadius:20, padding:"5px 10px", fontSize:10, fontWeight:600, color:"#2563EB", cursor:"pointer", fontFamily:"Inter,sans-serif" }}>
                Voir tous les tarifs ↓
              </button>
            </div>
            <div style={{ fontSize:10, color:"rgba(23,23,23,0.58)" }}>Livraison en {C.delivery}</div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", borderTop:"1px solid rgba(23,23,23,0.09)", borderBottom:"1px solid rgba(23,23,23,0.09)", background:"#FFFFFF" }}>
        {[["★ "+C.rating,"Note\n"+C.reviews+" avis"],[C.projects,"Projets réalisés"],[C.satisfaction+"%","Satisfaction"],[C.years+" ans","Expérience"]].map(([n,l],i)=>(
          <div key={l} style={{ padding:"14px 10px", textAlign:"center", borderRight:i<3?"1px solid rgba(23,23,23,0.09)":"none" }}>
            <div style={{ fontSize:19, fontWeight:800, color:"#2563EB", marginBottom:2 }}>{n}</div>
            <div style={{ fontSize:9, color:"rgba(23,23,23,0.61)", lineHeight:1.35 }}>{l}</div>
          </div>
        ))}
      </div>

      <TabBar tabs={["Portfolio","Tarifs","À propos","Expériences","Avis ("+C.reviews+")"]} active={tab} setActive={setTab} />

      {/* PORTFOLIO */}
      {tab==="Portfolio" && (
        <div style={{ padding:"24px 28px" }}>
          <div style={{ display:"flex", gap:7, marginBottom:16, flexWrap:"wrap" }}>
            {portfolioFilters.map(f=>(
              <button key={f} onClick={()=>setPFilter(f)} style={{ padding:"5px 13px", borderRadius:50, fontSize:11, fontWeight:500, cursor:"pointer", fontFamily:"Inter,sans-serif", background:pFilter===f?"#2563EB":"transparent", color:pFilter===f?"#fff":"rgba(23,23,23,0.67)", border:pFilter===f?"1px solid #2563EB":"1px solid rgba(23,23,23,0.12)" }}>{f}</button>
            ))}
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:10 }}>
            {filtered.map((p,i)=>(
              <div key={i} onClick={()=>showToast(p.title+" — "+p.meta)}
                style={{ gridColumn:p.wide?"span 2":"span 1", borderRadius:10, overflow:"hidden", position:"relative", cursor:"pointer", aspectRatio:p.wide?"16/9":"4/3", border:"1px solid rgba(23,23,23,0.09)" }}>
                <div style={{ width:"100%", height:"100%", background:p.bg }} />
                <div style={{ position:"absolute", top:7, left:7, background:p.type==="Vidéo"?"rgba(37,99,235,0.75)":"rgba(0,0,0,0.6)", borderRadius:20, padding:"3px 8px", fontSize:9, display:"flex", alignItems:"center", gap:3 }}>
                  <i className={`ti ti-${p.type==="Vidéo"?"player-play":"camera"}`} style={{ fontSize:9 }} /> {p.type}
                </div>
                <div style={{ position:"absolute", bottom:8, left:10, right:10 }}>
                  <div style={{ fontSize:10, fontWeight:600, marginBottom:2 }}>{p.title}</div>
                  <div style={{ fontSize:9, color:"rgba(23,23,23,0.73)" }}>{p.meta}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TARIFS */}
      {tab==="Tarifs" && (
        <div style={{ padding:"24px 28px" }}>
          <div style={{ fontSize:15, fontWeight:800, marginBottom:6 }}>Grille de tarifs</div>
          <div style={{ fontSize:12, color:"rgba(23,23,23,0.64)", marginBottom:20, lineHeight:1.6 }}>
            Tarifs indicatifs — chaque projet est unique. Contactez Yanis pour un devis personnalisé.
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
            {TARIFS.map((t,i)=>(
              <div key={i} onClick={()=>setTarifOpen(tarifOpen===i?null:i)}
                style={{ background:"#FFFFFF", border:`1px solid ${tarifOpen===i?"rgba(37,99,235,0.4)":"rgba(23,23,23,0.1)"}`, borderRadius:12, overflow:"hidden", cursor:"pointer", transition:"border-color .2s" }}>
                <div style={{ display:"flex", alignItems:"center", gap:14, padding:"16px 18px" }}>
                  <div style={{ flex:1 }}>
                    <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:3 }}>
                      <div style={{ fontSize:14, fontWeight:700 }}>{t.label}</div>
                      <div style={{ fontSize:10, color:"rgba(23,23,23,0.61)", background:"rgba(23,23,23,0.08)", padding:"2px 8px", borderRadius:20 }}>{t.duree}</div>
                    </div>
                    <div style={{ fontSize:11, color:"rgba(23,23,23,0.67)" }}>{t.desc}</div>
                  </div>
                  <div style={{ textAlign:"right", flexShrink:0 }}>
                    <div style={{ fontSize:18, fontWeight:800, color:"#2563EB" }}>{t.prix}</div>
                    <div style={{ fontSize:9, color:"rgba(23,23,23,0.58)", marginTop:1 }}>indicatif</div>
                  </div>
                  <i className={`ti ti-chevron-${tarifOpen===i?"up":"down"}`} style={{ fontSize:14, color:"rgba(37,99,235,0.6)", flexShrink:0 }} />
                </div>
                {tarifOpen===i && (
                  <div style={{ padding:"0 18px 16px", borderTop:"1px solid rgba(23,23,23,0.08)" }}>
                    <div style={{ fontSize:12, color:"rgba(23,23,23,0.7)", lineHeight:1.7, paddingTop:12, marginBottom:14 }}>
                      <b style={{ color:"rgba(23,23,23,0.82)" }}>Inclus :</b> {t.desc}<br/>
                      Rendu en fichiers HD/4K · Révisions incluses · Livraison par WeTransfer
                    </div>
                    <button onClick={(e)=>{ e.stopPropagation(); handleContact(); }}
                      className="btn-p" style={{ fontSize:12, padding:"9px 20px" }}>
                      <i className="ti ti-message" style={{ fontSize:13 }} /> Demander ce service
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
          <div style={{ marginTop:20, background:"rgba(37,99,235,0.06)", border:"1px solid rgba(37,99,235,0.15)", borderRadius:12, padding:"16px 18px", display:"flex", gap:14, alignItems:"center" }}>
            <i className="ti ti-info-circle" style={{ fontSize:20, color:"#2563EB", flexShrink:0 }} />
            <div>
              <div style={{ fontSize:12, fontWeight:600, marginBottom:3 }}>Besoin d'un devis personnalisé ?</div>
              <div style={{ fontSize:11, color:"rgba(23,23,23,0.67)", lineHeight:1.6 }}>Ces tarifs sont indicatifs. Chaque projet est différent — contactez Yanis directement pour discuter de votre besoin.</div>
            </div>
            <button onClick={handleContact} className="btn-p" style={{ fontSize:11, padding:"8px 16px", flexShrink:0 }}>Contacter</button>
          </div>
        </div>
      )}

      {/* À PROPOS */}
      {tab==="À propos" && (
        <div style={{ padding:"24px 28px" }}>
          <SectionTitle>Compétences</SectionTitle>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20 }}>
            <div style={{ background:"#FFFFFF", border:"1px solid rgba(23,23,23,0.1)", borderRadius:12, padding:18 }}>
              <div style={{ fontSize:10, color:"rgba(23,23,23,0.64)", marginBottom:12, textTransform:"uppercase", letterSpacing:.5 }}>Maîtrise technique</div>
              {C.skills.map(s=>(
                <div key={s.label} style={{ marginBottom:10 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", fontSize:11, color:"rgba(23,23,23,0.82)", marginBottom:5 }}>
                    <span>{s.label}</span><span style={{ color:"#2563EB", fontWeight:600 }}>{s.pct}%</span>
                  </div>
                  <div style={{ height:4, background:"rgba(23,23,23,0.1)", borderRadius:2, overflow:"hidden" }}>
                    <div className="skill-fill" data-w={s.pct+"%"} style={{ height:"100%", background:"#2563EB", borderRadius:2, width:0, transition:"width .6s ease" }} />
                  </div>
                </div>
              ))}
            </div>
            <div style={{ background:"#FFFFFF", border:"1px solid rgba(23,23,23,0.1)", borderRadius:12, padding:18 }}>
              <div style={{ fontSize:10, color:"rgba(23,23,23,0.64)", marginBottom:12, textTransform:"uppercase", letterSpacing:.5 }}>Équipement</div>
              {["Sony FX3 + objectifs Sigma Art","DJI Mavic 3 Pro (drone)","DJI RS3 Pro (stabilisateur)","Éclairage Aputure 300D II","Adobe Premiere Pro / After Effects","DaVinci Resolve (étalonnage)"].map(e=>(
                <div key={e} style={{ display:"flex", alignItems:"center", gap:10, fontSize:12, color:"rgba(23,23,23,0.79)", marginBottom:8 }}>
                  <div style={{ width:6, height:6, borderRadius:"50%", background:"#2563EB", flexShrink:0 }} />{e}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* EXPÉRIENCES */}
      {tab==="Expériences" && (
        <div style={{ padding:"24px 28px" }}>
          <SectionTitle>Parcours</SectionTitle>
          {C.experiences.map((exp,i)=>(
            <div key={i} style={{ display:"flex", gap:16, paddingBottom:20, borderBottom:i<C.experiences.length-1?"1px solid rgba(23,23,23,0.08)":"none", marginBottom:20 }}>
              <div style={{ display:"flex", flexDirection:"column", alignItems:"center", flexShrink:0, width:40 }}>
                <div style={{ width:36, height:36, borderRadius:10, background:"rgba(37,99,235,0.12)", border:"1px solid rgba(37,99,235,0.25)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:16 }}>{exp.icon}</div>
                {i<C.experiences.length-1 && <div style={{ flex:1, width:1, background:"rgba(23,23,23,0.09)", marginTop:8 }} />}
              </div>
              <div>
                <div style={{ fontSize:13, fontWeight:700, marginBottom:2 }}>{exp.company}</div>
                <div style={{ fontSize:11, color:"#2563EB", marginBottom:4, fontWeight:500 }}>{exp.role}</div>
                <div style={{ fontSize:10, color:"rgba(23,23,23,0.61)", marginBottom:8, display:"flex", alignItems:"center", gap:6 }}>
                  {exp.period}<span style={{ background:"rgba(23,23,23,0.08)", borderRadius:4, padding:"2px 6px", fontSize:9 }}>{exp.duration}</span>
                </div>
                <p style={{ fontSize:11, color:"rgba(23,23,23,0.7)", lineHeight:1.65, maxWidth:500, marginBottom:8 }}>{exp.desc}</p>
                <div style={{ display:"flex", gap:5, flexWrap:"wrap" }}>
                  {exp.tags.map(t=><span key={t} style={{ padding:"2px 8px", borderRadius:4, fontSize:9, background:"rgba(23,23,23,0.08)", color:"rgba(23,23,23,0.67)" }}>{t}</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* AVIS */}
      {tab.startsWith("Avis") && (
        <div style={{ padding:"24px 28px" }}>
          <div style={{ display:"flex", gap:20, marginBottom:22, flexWrap:"wrap" }}>
            <div style={{ background:"#FFFFFF", border:"1px solid rgba(23,23,23,0.1)", borderRadius:14, padding:"20px 24px", textAlign:"center", minWidth:120 }}>
              <div style={{ fontSize:52, fontWeight:900, color:"#2563EB", lineHeight:1 }}>4.9</div>
              <div style={{ color:"#2563EB", fontSize:14, margin:"4px 0" }}>★★★★★</div>
              <div style={{ fontSize:10, color:"rgba(23,23,23,0.61)" }}>{C.reviews} avis</div>
            </div>
            <div style={{ flex:1, background:"#FFFFFF", border:"1px solid rgba(23,23,23,0.1)", borderRadius:14, padding:"16px 20px", display:"flex", flexDirection:"column", gap:7, justifyContent:"center" }}>
              {[[5,88],[4,9],[3,2],[2,1],[1,0]].map(([s,p])=>(
                <div key={s} style={{ display:"flex", alignItems:"center", gap:8 }}>
                  <span style={{ fontSize:10, color:"rgba(23,23,23,0.64)", width:24, textAlign:"right" }}>{s}★</span>
                  <div style={{ flex:1, height:4, background:"rgba(23,23,23,0.09)", borderRadius:2, overflow:"hidden" }}>
                    <div style={{ height:"100%", background:"#2563EB", borderRadius:2, width:p+"%" }} />
                  </div>
                  <span style={{ fontSize:9, color:"rgba(23,23,23,0.58)", width:24 }}>{Math.round(C.reviews*p/100)}</span>
                </div>
              ))}
            </div>
          </div>
          {REVIEWS.map((r,i)=>(
            <div key={i} style={{ background:"#FFFFFF", border:"1px solid rgba(23,23,23,0.09)", borderRadius:12, padding:16, marginBottom:12 }}>
              <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:10 }}>
                <div style={{ width:34, height:34, borderRadius:"50%", background:r.col, display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:700, color:"#2563EB", flexShrink:0 }}>{r.av}</div>
                <div><div style={{ fontSize:12, fontWeight:600, marginBottom:1 }}>{r.name}</div><div style={{ fontSize:10, color:"rgba(23,23,23,0.61)" }}>{r.company}</div></div>
                <div style={{ marginLeft:"auto", color:"#2563EB", fontSize:11 }}>{"★".repeat(r.stars)}{"☆".repeat(5-r.stars)}</div>
              </div>
              <p style={{ fontSize:11, color:"rgba(23,23,23,0.73)", lineHeight:1.65 }}>{r.text}</p>
              <div style={{ fontSize:9, color:"rgba(23,23,23,0.55)", marginTop:8 }}>{r.date}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
