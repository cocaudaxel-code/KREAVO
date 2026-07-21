import { useState, useEffect, useRef } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import { CITIES, ALL_CITIES } from "../data";

function pinIcon(active, num) {
  const s = active ? 30 : 24;
  return L.divIcon({
    className:"", iconSize:[s,s], iconAnchor:[s/2,s/2], popupAnchor:[0,-(s/2+4)],
    html:`<div style="width:${s}px;height:${s}px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:#2563EB;border:${active?3:2}px solid ${active?"#fff":"rgba(255,255,255,0.85)"};box-shadow:0 0 ${active?22:10}px rgba(37,99,235,${active?1:.4});display:flex;align-items:center;justify-content:center"><span style="transform:rotate(45deg);font-size:${active?11:9}px;font-weight:700;color:#fff;font-family:Inter,sans-serif">${num}</span></div>`,
  });
}

function FlyTo({ center, zoom }) {
  const map = useMap();
  useEffect(() => { map.flyTo(center, zoom, { duration:1.3 }); }, [center, zoom]);
  return null;
}

const TYPE_ICONS = {
  "Restaurant":"ti-tools-kitchen-2", "Café":"ti-coffee", "Bar":"ti-glass-cocktail",
  "Boutique":"ti-shopping-bag", "Sport":"ti-barbell", "Barbier":"ti-scissors",
  "Studio photo":"ti-camera", "Pâtisserie":"ti-cake", "Cave":"ti-bottle",
  "Marché":"ti-basket", "Hôtel":"ti-building",
};

export default function CommercantPage({ setPage, showToast }) {
  const [city, setCity]         = useState("Nantes");
  const [search, setSearch]     = useState("Nantes");
  const [dropOpen, setDropOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(-1);
  const listRef = useRef(null);

  const cityData = CITIES[city];
  const filteredCities = search && search !== city
    ? ALL_CITIES.filter(c => c.toLowerCase().includes(search.toLowerCase()))
    : ALL_CITIES;

  const selectCommerce = (idx) => {
    setActiveIdx(idx);
    setTimeout(() => {
      const el = listRef.current?.querySelector(`[data-idx="${idx}"]`);
      if (el) el.scrollIntoView({ behavior:"smooth", block:"nearest" });
    }, 100);
  };

  const chooseCity = (c) => { setCity(c); setSearch(c); setDropOpen(false); setActiveIdx(-1); };

  return (
    <div style={{ background:"#f5f5f5", minHeight:"100vh" }}>
      {/* Header éditorial */}
      <div style={{ padding:"40px 40px 26px", borderBottom:"1px solid rgba(23,23,23,0.08)", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", width:500, height:300, borderRadius:"50%", background:"radial-gradient(circle,rgba(37,99,235,0.08),transparent 70%)", top:-100, left:-50, pointerEvents:"none" }} />
        <div style={{ position:"relative", zIndex:2 }}>
          <div style={{ display:"inline-flex", alignItems:"center", gap:7, background:"rgba(37,99,235,0.1)", border:"1px solid rgba(37,99,235,0.25)", borderRadius:50, padding:"6px 14px", fontSize:11, fontWeight:600, color:"#2563EB", marginBottom:18 }}>
            <i className="ti ti-map-2" style={{ fontSize:12 }} /> Commerces partenaires Kreavo
          </div>
          <h1 style={{ fontSize:38, fontWeight:900, letterSpacing:"-1px", lineHeight:1.08, marginBottom:12 }}>
            Les commerces qui<br/><span style={{ color:"#2563EB" }}>misent sur le contenu.</span>
          </h1>
          <p style={{ fontSize:15, color:"rgba(23,23,23,0.7)", maxWidth:520, lineHeight:1.7 }}>
            Restaurants, boutiques, salles de sport… Découvrez les commerces qui font confiance à des créateurs locaux pour rayonner. Créateur ? Trouvez votre prochaine collaboration.
          </p>
        </div>
      </div>

      {/* Barre recherche ville */}
      <div style={{ padding:"18px 40px", display:"flex", gap:14, alignItems:"center", flexWrap:"wrap" }}>
        <div style={{ position:"relative", flex:1, maxWidth:360 }}>
          <i className="ti ti-map-pin" style={{ position:"absolute", left:16, top:"50%", transform:"translateY(-50%)", color:"#2563EB", fontSize:15, pointerEvents:"none" }} />
          <input value={search}
            onChange={e=>{setSearch(e.target.value);setDropOpen(true);}}
            onFocus={()=>setDropOpen(true)}
            onBlur={()=>setTimeout(()=>setDropOpen(false),200)}
            placeholder="Choisir une ville..."
            style={{ width:"100%", background:"rgba(23,23,23,0.08)", border:"1px solid rgba(23,23,23,0.12)", borderRadius:50, padding:"11px 18px 11px 42px", fontSize:14, color:"#171717", outline:"none", fontFamily:"Inter,sans-serif" }}
          />
          {dropOpen && (
            <div style={{ position:"absolute", top:"calc(100% + 6px)", left:0, right:0, background:"#f3f3f3", border:"1px solid rgba(23,23,23,0.12)", borderRadius:14, overflow:"hidden", zIndex:2000, boxShadow:"0 12px 32px rgba(23,23,23,0.18)" }}>
              {filteredCities.map(c=>(
                <div key={c} onMouseDown={()=>chooseCity(c)}
                  style={{ padding:"11px 18px", fontSize:13, cursor:"pointer", display:"flex", alignItems:"center", gap:10, color:"rgba(23,23,23,0.82)" }}
                  onMouseEnter={e=>e.currentTarget.style.background="rgba(37,99,235,0.1)"}
                  onMouseLeave={e=>e.currentTarget.style.background="transparent"}
                >
                  <i className="ti ti-map-pin" style={{ fontSize:13, color:"#2563EB" }} /> {c}
                  <span style={{ marginLeft:"auto", fontSize:10, color:"rgba(23,23,23,0.58)" }}>{CITIES[c].data.length} commerces</span>
                </div>
              ))}
            </div>
          )}
        </div>
        <div style={{ display:"flex", gap:8 }}>
          <div style={{ padding:"9px 16px", borderRadius:50, fontSize:12, fontWeight:600, background:"rgba(37,99,235,0.1)", color:"#2563EB", border:"1px solid rgba(37,99,235,0.2)" }}>
            <i className="ti ti-building-store" style={{ fontSize:12, marginRight:5 }} />{cityData.data.length} commerces
          </div>
        </div>
      </div>

      {/* Carte + Liste */}
      <div style={{ display:"grid", gridTemplateColumns:"1.4fr 1fr", gap:20, padding:"0 40px", height:480 }}>
        {/* MAP */}
        <div style={{ position:"relative", borderRadius:20, overflow:"hidden", border:"1px solid rgba(23,23,23,0.1)" }}>
          <MapContainer center={[cityData.lat, cityData.lng]} zoom={cityData.zoom} style={{ height:"100%", width:"100%", background:"#FFFFFF" }} zoomControl attributionControl={false}>
            <TileLayer url="https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}{r}.png" maxZoom={20}/>
            <TileLayer url="https://{s}.basemaps.cartocdn.com/light_only_labels/{z}/{x}/{y}{r}.png" maxZoom={20}/>
            <FlyTo center={[cityData.lat, cityData.lng]} zoom={cityData.zoom}/>
            {cityData.data.map((com,i)=>(
              <Marker key={com.id} position={[com.lat,com.lng]} icon={pinIcon(i===activeIdx,i+1)} eventHandlers={{ click:()=>selectCommerce(i) }}>
                <Popup>
                  <div style={{ fontFamily:"Inter,sans-serif", minWidth:160 }}>
                    <div style={{ fontSize:13, fontWeight:700, marginBottom:2, color:"#171717" }}>{com.name}</div>
                    <div style={{ fontSize:10, color:"#2563EB", marginBottom:6 }}>{com.type} · {com.zone}</div>
                    <div style={{ fontSize:10, color:"rgba(23,23,23,0.67)", marginBottom:10 }}>⭐ <b style={{ color:"#2563EB" }}>{com.rating}</b> · {com.reviews} avis</div>
                    <button onClick={()=>{ setPage("merchant-profile"); }} style={{ width:"100%", background:"#2563EB", color:"#fff", border:"none", borderRadius:20, padding:7, fontSize:11, fontWeight:700, cursor:"pointer", fontFamily:"Inter,sans-serif" }}>Voir le profil →</button>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
          <div style={{ position:"absolute", bottom:6, right:8, fontSize:8, color:"rgba(23,23,23,0.52)", zIndex:1000 }}>© CARTO © OpenStreetMap</div>
        </div>

        {/* LISTE */}
        <div style={{ background:"#FFFFFF", borderRadius:20, border:"1px solid rgba(23,23,23,0.1)", display:"flex", flexDirection:"column", overflow:"hidden" }}>
          <div style={{ padding:"15px 18px", borderBottom:"1px solid rgba(23,23,23,0.08)", display:"flex", justifyContent:"space-between", alignItems:"center", flexShrink:0 }}>
            <div style={{ fontSize:14, fontWeight:800 }}>{city}</div>
            <div style={{ background:"rgba(37,99,235,0.15)", color:"#2563EB", fontSize:11, fontWeight:700, padding:"3px 10px", borderRadius:20 }}>{cityData.data.length}</div>
          </div>
          <div ref={listRef} style={{ flex:1, overflowY:"auto" }}>
            {cityData.data.map((com,i)=>(
              <div key={com.id} data-idx={i}
                onClick={()=>{ selectCommerce(i); setPage("merchant-profile"); }}
                onMouseEnter={e=>{ if(i!==activeIdx) e.currentTarget.style.background="rgba(23,23,23,0.04)"; }}
                onMouseLeave={e=>{ if(i!==activeIdx) e.currentTarget.style.background="transparent"; }}
                style={{ display:"flex", alignItems:"center", gap:12, padding:"12px 16px", borderBottom:"1px solid rgba(23,23,23,0.07)", cursor:"pointer", background:i===activeIdx?"rgba(37,99,235,0.07)":"transparent", borderLeft:i===activeIdx?"3px solid #2563EB":"3px solid transparent", transition:"background .15s" }}
              >
                <div style={{ width:48, height:48, borderRadius:12, flexShrink:0, background:com.bg, display:"flex", alignItems:"center", justifyContent:"center", position:"relative" }}>
                  <i className={`ti ${TYPE_ICONS[com.type]||"ti-building-store"}`} style={{ fontSize:20, color:"rgba(23,23,23,0.91)" }} />
                </div>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontSize:13, fontWeight:700, marginBottom:2, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{com.name}</div>
                  <div style={{ fontSize:10, color:"#2563EB", marginBottom:3 }}>{com.type} · {com.zone}</div>
                  <div style={{ fontSize:10, color:"rgba(23,23,23,0.64)", display:"flex", alignItems:"center", gap:4 }}>
                    <i className="ti ti-star-filled" style={{ fontSize:10, color:"#2563EB" }} /> <b style={{ color:"rgba(23,23,23,0.82)" }}>{com.rating}</b> ({com.reviews} avis)
                  </div>
                </div>
                <i className="ti ti-chevron-right" style={{ fontSize:16, color:"rgba(37,99,235,0.6)", flexShrink:0 }} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div style={{ padding:"32px 40px 0" }}>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16 }}>
          {[["ti-building-store","242","Commerces inscrits"],["ti-briefcase","156","Projets ce mois"],["ti-users","384","Créateurs actifs"],["ti-star","4,8/5","Note moyenne"]].map(([icon,n,l])=>(
            <div key={l} style={{ background:"#FFFFFF", border:"1px solid rgba(23,23,23,0.09)", borderRadius:16, padding:"20px 18px", display:"flex", alignItems:"center", gap:14 }}>
              <div style={{ width:42, height:42, borderRadius:12, background:"rgba(37,99,235,0.1)", border:"1px solid rgba(37,99,235,0.2)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                <i className={`ti ${icon}`} style={{ fontSize:19, color:"#2563EB" }} />
              </div>
              <div>
                <div style={{ fontSize:22, fontWeight:900, color:"#2563EB" }}>{n}</div>
                <div style={{ fontSize:11, color:"rgba(23,23,23,0.64)", marginTop:1 }}>{l}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div style={{ padding:"32px 40px 60px" }}>
        <div style={{ background:"linear-gradient(135deg,rgba(37,99,235,0.1),rgba(37,99,235,0.03))", border:"1px solid rgba(37,99,235,0.2)", borderRadius:20, padding:"36px", textAlign:"center" }}>
          <h3 style={{ fontSize:24, fontWeight:900, marginBottom:10, letterSpacing:"-.5px" }}>Vous êtes commerçant ?</h3>
          <p style={{ fontSize:14, color:"rgba(23,23,23,0.7)", marginBottom:22, maxWidth:460, margin:"0 auto 22px", lineHeight:1.6 }}>
            Inscrivez votre commerce gratuitement et trouvez le créateur parfait pour mettre votre activité en valeur.
          </p>
          <button onClick={() => setPage("auth")} style={{ background:"#2563EB", color:"#fff", border:"none", padding:"14px 30px", borderRadius:50, fontSize:14, fontWeight:700, cursor:"pointer", fontFamily:"Inter,sans-serif" }}>
            Inscrire mon commerce →
          </button>
        </div>
      </div>
    </div>
  );
}
