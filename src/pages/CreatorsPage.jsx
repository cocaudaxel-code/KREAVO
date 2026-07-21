import { useState, useEffect } from "react";
import { CREATORS, CREATOR_FILTERS } from "../data";
import { getCreators } from "../lib/supabase";

// Portfolios d'exemple riches pour donner vie à la page
const SHOWCASE_CREATORS = [
  {
    id:"demo-1", name:"Yanis G.", role:"Vidéaste · Monteur", city:"Nantes", rating:4.9, reviews:176, verified:true, available:true,
    avatarBg:"#191919", price:"À partir de 250€", specialty:"Brand films & Reels",
    tags:["Sony FX3","Drone","After Effects"],
    works:[
      "linear-gradient(135deg,#181818,#282828)","linear-gradient(135deg,#0e0e0e,#202020)",
      "linear-gradient(135deg,#202020,#0e0e0e)","linear-gradient(135deg,#1a1a1a,#070707)",
    ],
  },
  {
    id:"demo-2", name:"Manon B.", role:"Photographe", city:"Nantes", rating:5.0, reviews:94, verified:true, available:true,
    avatarBg:"#121212", price:"À partir de 180€", specialty:"Photo produit & lifestyle",
    tags:["Studio","Retouche","Lightroom"],
    works:[
      "linear-gradient(135deg,#141414,#2b2b2b)","linear-gradient(135deg,#1c1c1c,#0f0f0f)",
      "linear-gradient(135deg,#2b2b2b,#141414)","linear-gradient(135deg,#0f0f0f,#181818)",
    ],
  },
  {
    id:"demo-3", name:"Léo D.", role:"Drone · Vidéaste", city:"Nantes", rating:4.8, reviews:62, verified:true, available:false,
    avatarBg:"#0c0c0c", price:"À partir de 350€", specialty:"Prises de vue aériennes",
    tags:["DJI Mavic 3","Certifié S1/S3","4K"],
    works:[
      "linear-gradient(135deg,#0d0d0d,#1b1b1b)","linear-gradient(135deg,#070707,#141414)",
      "linear-gradient(135deg,#1b1b1b,#0d0d0d)","linear-gradient(135deg,#141414,#070707)",
    ],
  },
  {
    id:"demo-4", name:"Inès L.", role:"UGC Creator", city:"Nantes", rating:4.9, reviews:128, verified:true, available:true,
    avatarBg:"#181818", price:"À partir de 150€", specialty:"Contenu authentique réseaux",
    tags:["TikTok","Reels","Story"],
    works:[
      "linear-gradient(135deg,#1d1d1d,#373737)","linear-gradient(135deg,#111111,#202020)",
      "linear-gradient(135deg,#373737,#1d1d1d)","linear-gradient(135deg,#202020,#111111)",
    ],
  },
  {
    id:"demo-5", name:"Thomas R.", role:"Motion Designer", city:"Nantes", rating:4.7, reviews:45, verified:true, available:true,
    avatarBg:"#171717", price:"À partir de 300€", specialty:"Animation & habillage",
    tags:["After Effects","Cinema 4D","Logo anim"],
    works:[
      "linear-gradient(135deg,#171717,#313131)","linear-gradient(135deg,#111111,#262626)",
      "linear-gradient(135deg,#313131,#171717)","linear-gradient(135deg,#262626,#111111)",
    ],
  },
  {
    id:"demo-6", name:"Clara M.", role:"Photographe · Vidéaste", city:"Nantes", rating:5.0, reviews:83, verified:true, available:true,
    avatarBg:"#2563EB", price:"À partir de 220€", specialty:"Restaurants & food",
    tags:["Food styling","Lumière","Reels"],
    works:[
      "linear-gradient(135deg,#101010,#1d1d1d)","linear-gradient(135deg,#090909,#151515)",
      "linear-gradient(135deg,#1d1d1d,#101010)","linear-gradient(135deg,#151515,#090909)",
    ],
  },
];

export default function CreatorsPage({ setPage, showToast, toggleFav, isFav }) {
  const [filter, setFilter] = useState("Tous");
  const [search, setSearch] = useState("");
  const [dbCreators, setDbCreators] = useState([]);

  useEffect(() => {
    getCreators().then(data => {
      if (Array.isArray(data) && data.length > 0) {
        setDbCreators(data.map((c, i) => ({
          id: "db-" + c.id,
          name: c.name || "Créateur",
          role: c.role || "Créateur",
          city: c.city || "France",
          rating: c.rating || 0,
          reviews: 0,
          verified: false,
          available: true,
          avatarBg: ["#191919","#121212","#0c0c0c","#181818"][i % 4],
          price: c.price ? "À partir de " + c.price + "€" : "Sur devis",
          specialty: c.bio || "Nouveau sur Kreavo",
          tags: c.tags ? c.tags.split(",").slice(0,3) : [],
          works: [
            "linear-gradient(135deg,#121212,#202020)","linear-gradient(135deg,#101010,#181818)",
            "linear-gradient(135deg,#080808,#0f0f0f)","linear-gradient(135deg,#121212,#1c1c1c)",
          ],
          isReal: true,
        })));
      }
    }).catch(()=>{});
  }, []);

  const allCreators = [...dbCreators, ...SHOWCASE_CREATORS];

  const filtered = allCreators.filter(c => {
    const matchF = filter === "Tous" || c.role.toLowerCase().includes(filter.toLowerCase());
    const matchS = !search || [c.name, c.city, c.role, c.specialty].some(v => v.toLowerCase().includes(search.toLowerCase()));
    return matchF && matchS;
  });

  const handleFav = (e, c) => {
    e.stopPropagation();
    const favKey = {
      id: "creator-" + c.id, kind: "creator", name: c.name, role: c.role,
      color: c.avatarBg, initials: c.name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase(),
    };
    const wasFav = isFav("creator-" + c.id, "creator");
    toggleFav(favKey);
    showToast(wasFav ? "Retiré des favoris" : "Ajouté aux favoris ❤️");
  };

  return (
    <div style={{ background:"#f5f5f5", minHeight:"100vh" }}>
      {/* Header éditorial */}
      <div style={{ padding:"40px 40px 28px", borderBottom:"1px solid rgba(23,23,23,0.08)", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", width:500, height:300, borderRadius:"50%", background:"radial-gradient(circle,rgba(37,99,235,0.08),transparent 70%)", top:-100, right:-50, pointerEvents:"none" }} />
        <div style={{ position:"relative", zIndex:2 }}>
          <div style={{ display:"inline-flex", alignItems:"center", gap:7, background:"rgba(37,99,235,0.1)", border:"1px solid rgba(37,99,235,0.25)", borderRadius:50, padding:"6px 14px", fontSize:11, fontWeight:600, color:"#2563EB", marginBottom:18 }}>
            <i className="ti ti-sparkles" style={{ fontSize:12 }} /> Talents vérifiés près de chez vous
          </div>
          <h1 style={{ fontSize:38, fontWeight:900, letterSpacing:"-1px", lineHeight:1.08, marginBottom:12 }}>
            Découvrez les créateurs<br/><span style={{ color:"#2563EB" }}>qui vont sublimer votre marque.</span>
          </h1>
          <p style={{ fontSize:15, color:"rgba(23,23,23,0.7)", maxWidth:520, lineHeight:1.7, marginBottom:28 }}>
            Chaque profil est vérifié. Chaque portfolio est réel. Trouvez le talent qui correspond à votre univers, échangez directement, sans intermédiaire.
          </p>

          {/* Search + filtres */}
          <div style={{ display:"flex", gap:12, alignItems:"center", marginBottom:18, flexWrap:"wrap", maxWidth:640 }}>
            <div style={{ flex:1, minWidth:240, background:"rgba(23,23,23,0.08)", border:"1px solid rgba(23,23,23,0.12)", borderRadius:50, padding:"11px 18px", display:"flex", alignItems:"center", gap:10 }}>
              <i className="ti ti-search" style={{ fontSize:15, color:"rgba(23,23,23,0.61)" }} />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Rechercher un vidéaste, un style, une ville..."
                style={{ flex:1, background:"transparent", border:"none", outline:"none", color:"#171717", fontSize:13, fontFamily:"Inter,sans-serif" }} />
            </div>
          </div>

          <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
            {CREATOR_FILTERS.map(f => (
              <button key={f} onClick={() => setFilter(f)} style={{
                padding:"7px 16px", borderRadius:50, fontSize:12, fontWeight:600, cursor:"pointer", fontFamily:"Inter,sans-serif",
                background: filter === f ? "#2563EB":"rgba(23,23,23,0.06)",
                color: filter === f ? "#fff":"rgba(23,23,23,0.7)",
                border: filter === f ? "1px solid #2563EB":"1px solid rgba(23,23,23,0.12)",
              }}>{f}</button>
            ))}
          </div>
        </div>
      </div>

      {/* Compteur */}
      <div style={{ padding:"20px 40px 0", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
        <div style={{ fontSize:13, color:"rgba(23,23,23,0.64)" }}>
          <b style={{ color:"#fff" }}>{filtered.length}</b> créateur{filtered.length>1?"s":""} disponible{filtered.length>1?"s":""}
          {dbCreators.length > 0 && <span style={{ color:"#2563EB" }}> · {dbCreators.length} nouveau{dbCreators.length>1?"x":""} sur Kreavo</span>}
        </div>
      </div>

      {/* GRILLE — cartes type réseau social */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(340px,1fr))", gap:20, padding:"24px 40px 48px" }}>
        {filtered.map(c => {
          const faved = isFav("creator-" + c.id, "creator");
          return (
            <div key={c.id} onClick={() => setPage("creator-profile")}
              style={{ background:"#FFFFFF", borderRadius:20, overflow:"hidden", border:`1px solid ${c.isReal?"rgba(37,99,235,0.25)":"rgba(23,23,23,0.09)"}`, cursor:"pointer", transition:"transform .22s, border-color .22s, box-shadow .22s" }}
              onMouseEnter={e => { e.currentTarget.style.transform="translateY(-4px)"; e.currentTarget.style.borderColor="rgba(37,99,235,0.45)"; e.currentTarget.style.boxShadow="0 16px 40px rgba(0,0,0,0.5)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform=""; e.currentTarget.style.borderColor=c.isReal?"rgba(37,99,235,0.25)":"rgba(23,23,23,0.09)"; e.currentTarget.style.boxShadow="none"; }}
            >
              {/* Grille portfolio 2x2 en haut (style Insta) */}
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:2, position:"relative" }}>
                {c.works.slice(0,4).map((w,i) => (
                  <div key={i} style={{ aspectRatio:"1", background:w, position:"relative" }}>
                    {i===0 && (
                      <div style={{ position:"absolute", top:8, left:8, background:"rgba(0,0,0,0.5)", backdropFilter:"blur(4px)", borderRadius:20, padding:"3px 9px", fontSize:9, fontWeight:600, display:"flex", alignItems:"center", gap:4 }}>
                        <i className="ti ti-photo" style={{ fontSize:10 }} /> {c.works.length} projets
                      </div>
                    )}
                  </div>
                ))}
                {/* Badges en overlay */}
                <div style={{ position:"absolute", top:10, right:10, display:"flex", gap:6 }}>
                  {c.isReal && <div style={{ background:"#2563EB", borderRadius:20, padding:"3px 9px", fontSize:9, fontWeight:700 }}>NOUVEAU</div>}
                  <div onClick={e => handleFav(e, c)} style={{ width:30, height:30, borderRadius:"50%", background:faved?"rgba(37,99,235,0.85)":"rgba(0,0,0,0.55)", backdropFilter:"blur(4px)", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}>
                    <i className={`ti ti-heart${faved?"-filled":""}`} style={{ fontSize:13, color:"#fff" }} />
                  </div>
                </div>
              </div>

              {/* Infos profil */}
              <div style={{ padding:16 }}>
                <div style={{ display:"flex", alignItems:"center", gap:11, marginBottom:12 }}>
                  <div style={{ width:46, height:46, borderRadius:"50%", background:c.avatarBg, display:"flex", alignItems:"center", justifyContent:"center", fontSize:15, fontWeight:800, color:"#2563EB", flexShrink:0, position:"relative" }}>
                    {c.name.split(" ").map(w=>w[0]).join("").slice(0,2)}
                    {c.available && <div style={{ position:"absolute", bottom:0, right:0, width:12, height:12, borderRadius:"50%", background:"#898989", border:"2px solid #FFFFFF" }} />}
                  </div>
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ display:"flex", alignItems:"center", gap:5 }}>
                      <span style={{ fontSize:15, fontWeight:800 }}>{c.name}</span>
                      {c.verified && <i className="ti ti-rosette-discount-check-filled" style={{ fontSize:14, color:"#2563EB" }} />}
                    </div>
                    <div style={{ fontSize:12, color:"#2563EB", fontWeight:500 }}>{c.role}</div>
                  </div>
                  <div style={{ textAlign:"right", flexShrink:0 }}>
                    <div style={{ fontSize:13, fontWeight:800, display:"flex", alignItems:"center", gap:3 }}>
                      <i className="ti ti-star-filled" style={{ fontSize:12, color:"#2563EB" }} /> {c.rating > 0 ? c.rating : "—"}
                    </div>
                    <div style={{ fontSize:10, color:"rgba(23,23,23,0.61)" }}>{c.reviews} avis</div>
                  </div>
                </div>

                <div style={{ fontSize:12, color:"rgba(23,23,23,0.7)", marginBottom:12, lineHeight:1.5, display:"-webkit-box", WebkitLineClamp:2, WebkitBoxOrient:"vertical", overflow:"hidden", minHeight:36 }}>
                  {c.specialty}
                </div>

                <div style={{ display:"flex", gap:6, flexWrap:"wrap", marginBottom:14 }}>
                  {c.tags.map(t => (
                    <span key={t} style={{ padding:"3px 10px", borderRadius:20, fontSize:10, background:"rgba(23,23,23,0.08)", border:"1px solid rgba(23,23,23,0.12)", color:"rgba(23,23,23,0.73)" }}>{t}</span>
                  ))}
                </div>

                <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", paddingTop:12, borderTop:"1px solid rgba(23,23,23,0.08)" }}>
                  <div>
                    <div style={{ fontSize:9, color:"rgba(23,23,23,0.61)", textTransform:"uppercase", letterSpacing:.5 }}>Tarif</div>
                    <div style={{ fontSize:13, fontWeight:700, color:"#2563EB" }}>{c.price}</div>
                  </div>
                  <div style={{ display:"flex", alignItems:"center", gap:6 }}>
                    <span style={{ fontSize:11, color:"rgba(23,23,23,0.64)", display:"flex", alignItems:"center", gap:4 }}>
                      <i className="ti ti-map-pin" style={{ fontSize:11, color:"#2563EB" }} /> {c.city}
                    </span>
                    <div style={{ background:"#2563EB", borderRadius:50, padding:"7px 16px", fontSize:12, fontWeight:700, display:"flex", alignItems:"center", gap:5 }}>
                      Voir <i className="ti ti-arrow-right" style={{ fontSize:12 }} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* CTA bas de page */}
      <div style={{ padding:"0 40px 60px" }}>
        <div style={{ background:"linear-gradient(135deg,rgba(37,99,235,0.1),rgba(37,99,235,0.03))", border:"1px solid rgba(37,99,235,0.2)", borderRadius:20, padding:"36px", textAlign:"center" }}>
          <h3 style={{ fontSize:24, fontWeight:900, marginBottom:10, letterSpacing:"-.5px" }}>Vous êtes créateur ?</h3>
          <p style={{ fontSize:14, color:"rgba(23,23,23,0.7)", marginBottom:22, maxWidth:440, margin:"0 auto 22px", lineHeight:1.6 }}>
            Créez votre portfolio gratuitement et recevez des demandes de commerçants locaux dès aujourd'hui.
          </p>
          <button onClick={() => setPage("auth")} style={{ background:"#2563EB", color:"#fff", border:"none", padding:"14px 30px", borderRadius:50, fontSize:14, fontWeight:700, cursor:"pointer", fontFamily:"Inter,sans-serif" }}>
            Créer mon portfolio gratuit →
          </button>
        </div>
      </div>
    </div>
  );
}
