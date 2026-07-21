export default function Footer({ setPage }) {
  const resources = [
    { label:"Comment ça marche ?",    page:"how" },
    { label:"Pourquoi Kreavo ?",       page:"how" },
    { label:"Créateurs : comment s'inscrire ?", page:"auth" },
    { label:"Commerçants : comment ça marche ?", page:"how" },
    { label:"Nos tarifs",              page:"how" },
    { label:"FAQ",                     page:"how" },
  ];

  return (
    <footer style={{ background:"#FFFFFF", borderTop:"1px solid rgba(23,23,23,0.09)", padding:"40px 40px 24px" }}>
      <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1fr", gap:32, marginBottom:32 }}>

        {/* Brand */}
        <div>
          <div style={{ fontSize:20, fontWeight:900, letterSpacing:"-.5px", marginBottom:10 }}>
            KREAVO<span style={{ color:"#2563EB" }}>°</span>
          </div>
          <div style={{ fontSize:12, color:"rgba(23,23,23,0.64)", lineHeight:1.8, maxWidth:240, marginBottom:16 }}>
            Connecter les créatifs. Propulser les commerces.<br/>Localement. Simplement. Efficacement.
          </div>
          <div style={{ fontSize:12, color:"rgba(23,23,23,0.64)", marginBottom:4 }}>
            📍 Nantes, France
          </div>
          <div style={{ fontSize:12, color:"rgba(23,23,23,0.64)", marginBottom:16 }}>
            ✉️ cocaud.axel@gmail.com
          </div>
          <div style={{ display:"flex", gap:10 }}>
            {[["ti-brand-instagram","Instagram"],["ti-brand-tiktok","TikTok"],["ti-brand-linkedin","LinkedIn"]].map(([icon,label])=>(
              <div key={label} title={label} style={{ width:34, height:34, borderRadius:8, background:"rgba(23,23,23,0.08)", border:"1px solid rgba(23,23,23,0.12)", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", transition:"all .2s" }}
                onMouseEnter={e=>{e.currentTarget.style.borderColor="rgba(37,99,235,0.4)";e.currentTarget.style.background="rgba(37,99,235,0.08)";}}
                onMouseLeave={e=>{e.currentTarget.style.borderColor="rgba(23,23,23,0.12)";e.currentTarget.style.background="rgba(23,23,23,0.08)";}}
              >
                <i className={`ti ${icon}`} style={{ fontSize:15, color:"rgba(23,23,23,0.76)" }} />
              </div>
            ))}
          </div>
        </div>

        {/* Plateforme */}
        <div>
          <div style={{ fontSize:11, fontWeight:700, color:"rgba(23,23,23,0.7)", textTransform:"uppercase", letterSpacing:.8, marginBottom:16 }}>Plateforme</div>
          {[["Trouver un créateur","creators"],["Trouver un commerce","commercants"],["Comment ça marche","how"],["S'inscrire gratuitement","auth"],["Se connecter","auth"]].map(([label,page])=>(
            <div key={label} onClick={()=>setPage(page)} style={{ fontSize:13, color:"rgba(23,23,23,0.7)", marginBottom:10, cursor:"pointer", transition:"color .2s", display:"flex", alignItems:"center", gap:6 }}
              onMouseEnter={e=>e.currentTarget.style.color="#fff"}
              onMouseLeave={e=>e.currentTarget.style.color="rgba(23,23,23,0.7)"}
            >
              <i className="ti ti-chevron-right" style={{ fontSize:10, color:"#2563EB" }} />{label}
            </div>
          ))}
        </div>

        {/* Ressources */}
        <div>
          <div style={{ fontSize:11, fontWeight:700, color:"rgba(23,23,23,0.7)", textTransform:"uppercase", letterSpacing:.8, marginBottom:16 }}>Ressources</div>
          {resources.map(({label,page})=>(
            <div key={label} onClick={()=>setPage(page)} style={{ fontSize:13, color:"rgba(23,23,23,0.7)", marginBottom:10, cursor:"pointer", transition:"color .2s", display:"flex", alignItems:"center", gap:6 }}
              onMouseEnter={e=>e.currentTarget.style.color="#fff"}
              onMouseLeave={e=>e.currentTarget.style.color="rgba(23,23,23,0.7)"}
            >
              <i className="ti ti-chevron-right" style={{ fontSize:10, color:"#2563EB" }} />{label}
            </div>
          ))}
        </div>

        {/* Contact */}
        <div>
          <div style={{ fontSize:11, fontWeight:700, color:"rgba(23,23,23,0.7)", textTransform:"uppercase", letterSpacing:.8, marginBottom:16 }}>Nous contacter</div>
          <div style={{ fontSize:12, color:"rgba(23,23,23,0.67)", lineHeight:1.8, marginBottom:16 }}>
            Une question sur Kreavo ?<br/>Notre équipe répond sous 24h.
          </div>
          <button onClick={()=>setPage("how")} style={{ background:"#2563EB", color:"#fff", border:"none", padding:"10px 18px", borderRadius:50, fontSize:12, fontWeight:600, cursor:"pointer", display:"flex", alignItems:"center", gap:6, fontFamily:"Inter,sans-serif", marginBottom:12 }}>
            <i className="ti ti-mail" style={{ fontSize:13 }} /> Envoyer un message
          </button>
          {/* Badge gratuit */}
          <div style={{ background:"rgba(137,137,137,0.08)", border:"1px solid rgba(137,137,137,0.2)", borderRadius:10, padding:"10px 14px" }}>
            <div style={{ fontSize:11, fontWeight:700, color:"#898989", marginBottom:3 }}>🔒 Paiement sécurisé</div>
            <div style={{ fontSize:10, color:"rgba(23,23,23,0.64)", lineHeight:1.5 }}>Inscription et mise en relation sans frais</div>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div style={{ borderTop:"1px solid rgba(23,23,23,0.08)", paddingTop:20, display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:12 }}>
        <div style={{ fontSize:11, color:"rgba(23,23,23,0.532)" }}>
          © 2024 Kreavo. Tous droits réservés. Fait avec ❤️ à Nantes.
        </div>
        <div style={{ display:"flex", gap:20 }}>
          {["Mentions légales","Politique de confidentialité","CGU","Cookies"].map(label=>(
            <span key={label} style={{ fontSize:11, color:"rgba(23,23,23,0.568)", cursor:"pointer", transition:"color .2s" }}
              onMouseEnter={e=>e.currentTarget.style.color="rgba(23,23,23,0.82)"}
              onMouseLeave={e=>e.currentTarget.style.color="rgba(23,23,23,0.568)"}
            >{label}</span>
          ))}
        </div>
      </div>
    </footer>
  );
}
