import { useEffect, useRef } from "react";

const STATS = [
  ["Paiement","sécurisé, intégré à l'app"],
  ["48h","délai moyen de mise en relation"],
  ["100%","créateurs vérifiés"],
];

const PROBLEMS_MERCHANTS = [
  { icon:"ti-photo-off",   title:"Des photos smartphone qui ne vendent pas", desc:"80% des clients regardent Instagram avant de pousser votre porte. Une photo floue = un client perdu." },
  { icon:"ti-clock-x",     title:"Pas le temps de créer du contenu",         desc:"Entre le service, les stocks et la compta, créer 3 reels par semaine est impossible. Et pourtant c'est ce que l'algorithme demande." },
  { icon:"ti-cash-off",    title:"Les agences coûtent une fortune",          desc:"2 000 à 5 000€/mois pour une agence. Inaccessible pour un commerce indépendant. Il existe une autre voie." },
];

const PROBLEMS_CREATORS = [
  { icon:"ti-search-off",  title:"Trouver des clients prend un temps fou",   desc:"Prospecter sur Instagram, relancer, négocier... 60% de votre temps part en démarchage au lieu de créer." },
  { icon:"ti-map-off",     title:"Les plateformes ignorent le local",        desc:"Sur les grandes marketplaces vous êtes en concurrence avec le monde entier. Ici, vous êtes LE vidéaste de votre ville." },
  { icon:"ti-trending-down", title:"Des tarifs tirés vers le bas",           desc:"Fini les briefs à 50€. Les commerçants locaux cherchent de la qualité et une vraie relation de confiance, pas du low-cost." },
];

const STEPS = [
  { num:"01", icon:"ti-user-search", title:"Découvrez",  desc:"Parcourez les portfolios des créateurs de votre ville. Photos, vidéos, reels — leur travail parle pour eux." },
  { num:"02", icon:"ti-messages",    title:"Échangez",   desc:"Messagerie directe, sans intermédiaire. Présentez votre projet, recevez un devis en quelques heures." },
  { num:"03", icon:"ti-rocket",      title:"Brillez",    desc:"Recevez votre contenu prêt à publier. Des visuels qui transforment vos visiteurs en clients." },
];

const SHOWCASE = [
  { bg:"linear-gradient(135deg,#181818,#0e0e0e)", type:"Reel",       title:"Café Maison Bleue", metric:"+340% de vues" },
  { bg:"linear-gradient(135deg,#141414,#0b0b0b)", type:"Shooting",   title:"Boutique Élise",    metric:"+85 abonnés/sem." },
  { bg:"linear-gradient(135deg,#0d0d0d,#070707)", type:"Brand film", title:"Studio Yoga Flow",  metric:"32 réservations" },
  { bg:"linear-gradient(135deg,#1d1d1d,#111111)", type:"Drone",      title:"Domaine du Lac",    metric:"+120% engagement" },
];

function Bubble({ icon, title, sub }) {
  return (
    <div style={{ background:"#fff", border:"1px solid rgba(23,23,23,0.1)", borderRadius:14, padding:"9px 14px", display:"flex", alignItems:"center", gap:10, boxShadow:"0 12px 30px rgba(23,23,23,0.13)", whiteSpace:"nowrap" }}>
      <div style={{ width:32, height:32, borderRadius:9, background:"rgba(37,99,235,0.12)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
        <i className={`ti ${icon}`} style={{ fontSize:15, color:"#2563EB" }} />
      </div>
      <div>
        <div style={{ fontSize:12.5, fontWeight:800 }}>{title}</div>
        <div style={{ fontSize:10, color:"rgba(23,23,23,0.55)" }}>{sub}</div>
      </div>
    </div>
  );
}

export default function HeroPage({ setPage, showToast, session }) {
  const observerRef = useRef(null);

  useEffect(() => {
    // Animation au scroll
    observerRef.current = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach(el => observerRef.current.observe(el));
    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <div style={{ background:"#f5f5f5", overflow:"hidden" }}>
      <style>{`
        @keyframes scanAnim   { 0%{top:10%} 50%{top:85%} 100%{top:10%} }
        @keyframes pulseGlow  { 0%,100%{opacity:.5;transform:translate(-50%,-50%) scale(1)} 50%{opacity:.9;transform:translate(-50%,-50%) scale(1.06)} }
        @keyframes floatTag   { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)} }
        @keyframes float3d    { 0%,100%{transform:perspective(1000px) rotateY(-16deg) rotateX(5deg) translateY(0)} 50%{transform:perspective(1000px) rotateY(-16deg) rotateX(5deg) translateY(-12px)} }
        @keyframes gridMove   { 0%{background-position:0 0} 100%{background-position:48px 48px} }
        @keyframes marquee    { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
        .ftag { animation: floatTag 4s ease-in-out infinite; }
        .phone-3d { animation: float3d 6s ease-in-out infinite; transform-style:preserve-3d; }
        .phone-scanline { animation: scanAnim 4s linear infinite; }
        .phone-glow-anim { animation: pulseGlow 3.5s ease-in-out infinite; }
        .reveal { opacity:0; transform:translateY(28px); transition:opacity .7s ease, transform .7s ease; }
        .reveal.visible { opacity:1; transform:translateY(0); }
        .btn-hero { transition: transform .2s, box-shadow .2s; }
        .btn-hero:hover { transform:translateY(-2px); box-shadow:0 12px 32px rgba(37,99,235,0.45); }
        .showcase-card { transition: transform .25s, border-color .25s; }
        .showcase-card:hover { transform:translateY(-6px); border-color:rgba(37,99,235,0.5) !important; }
        .neon { stroke-dasharray: 16 100; stroke-dashoffset: 100; opacity:0; }
        .neon.n1{ animation: neonRun 3.8s ease-in-out infinite; }
        .neon.n2{ animation: neonRun 4.4s ease-in-out infinite .7s; }
        .neon.n3{ animation: neonRun 4.0s ease-in-out infinite 1.4s; }
        .neon.n4{ animation: neonRun 4.6s ease-in-out infinite 2.1s; }
        .neon.n5{ animation: neonRun 4.2s ease-in-out infinite 2.8s; }
        .neon.n6{ animation: neonRun 3.6s ease-in-out infinite 3.4s; }
        @keyframes neonRun { 0%{stroke-dashoffset:100;opacity:0} 12%{opacity:1} 80%{opacity:1} 100%{stroke-dashoffset:-16;opacity:0} }
        .hero-visual { animation: floatVisual 7s ease-in-out infinite; }
        @keyframes floatVisual { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
        .halo-blue { animation: pulseGlow 4.5s ease-in-out infinite; }
        @keyframes floatY1 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
        .floatA{ animation:floatY1 6s ease-in-out infinite; }
        .floatB{ animation:floatY1 7.4s ease-in-out infinite .6s; }
        .floatC{ animation:floatY1 6.8s ease-in-out infinite 1.2s; }
      `}</style>

      {/* ───────────────────────── SECTION 1 — HERO ───────────────────────── */}
      <section style={{ position:"relative", display:"grid", gridTemplateColumns:"1.05fr 0.95fr", alignItems:"center", gap:44, padding:"52px 48px 60px", borderBottom:"1px solid rgba(23,23,23,0.07)", overflow:"hidden" }}>
        {/* Fond subtil : halo bleu + grille légère */}
        <div style={{ position:"absolute", inset:0, backgroundImage:"radial-gradient(440px 340px at 80% 40%, rgba(37,99,235,0.10), transparent 70%)", pointerEvents:"none" }} />
        {/* Texte */}
        <div style={{ position:"relative", zIndex:2 }}>
          <div style={{ display:"inline-flex", alignItems:"center", gap:8, background:"rgba(37,99,235,0.1)", border:"1px solid rgba(37,99,235,0.3)", borderRadius:50, padding:"7px 16px", fontSize:12, fontWeight:600, color:"#2563EB", marginBottom:24 }}>
            <span style={{ width:7, height:7, borderRadius:"50%", background:"#2563EB", display:"inline-block" }} />
            La 1ʳᵉ plateforme créative 100% locale · Lancement Nantes
          </div>

          <h1 style={{ fontSize:52, fontWeight:900, lineHeight:1.04, letterSpacing:"-1.5px", marginBottom:14 }}>
            Les meilleurs créatifs<br/>
            de votre ville,<br/>
            <span style={{ color:"#2563EB" }}>à portée de message.</span>
          </h1>

          <div style={{ display:"inline-flex", alignItems:"center", flexWrap:"wrap", gap:4, background:"#fff", border:"1px solid rgba(23,23,23,0.1)", borderRadius:12, padding:"10px 18px", fontSize:13.5, fontWeight:600, color:"#171717", marginBottom:22, boxShadow:"0 4px 16px rgba(23,23,23,0.05)" }}>
            <i className="ti ti-movie" style={{ fontSize:14 }} /> Trouvez un créateur &nbsp;·&nbsp; <i className="ti ti-building-store" style={{ fontSize:14 }} /> Ou faites-vous trouver &nbsp;—&nbsp; <span style={{ fontWeight:800 }}>la place de marché du contenu local</span>
          </div>

          <p style={{ fontSize:16, color:"rgba(23,23,23,0.73)", lineHeight:1.7, maxWidth:520, marginBottom:34 }}>
            Kreavo connecte les <b style={{ color:"#171717" }}>commerçants</b> qui ont besoin de contenu qui vend, et les <b style={{ color:"#171717" }}>créateurs</b> — vidéastes, photographes, UGC — qui cherchent des projets près de chez eux. <b style={{ color:"#2563EB" }}>Échange direct. Paiement sécurisé.</b>
          </p>

          <div style={{ display:"flex", gap:14, marginBottom:40, flexWrap:"wrap" }}>
            <button className="btn-hero" onClick={() => setPage("auth")}
              style={{ background:"#2563EB", color:"#fff", border:"none", padding:"15px 30px", borderRadius:50, fontSize:15, fontWeight:700, cursor:"pointer", fontFamily:"Inter,sans-serif", display:"flex", alignItems:"center", gap:8 }}>
              <i className="ti ti-building-store" style={{ fontSize:17 }} /> Je suis commerçant
            </button>
            <button className="btn-hero" onClick={() => setPage("creators")}
              style={{ background:"#fff", color:"#171717", border:"1.5px solid rgba(23,23,23,0.18)", padding:"15px 30px", borderRadius:50, fontSize:15, fontWeight:600, cursor:"pointer", fontFamily:"Inter,sans-serif", display:"flex", alignItems:"center", gap:8 }}>
              <i className="ti ti-movie" style={{ fontSize:17 }} /> Je suis créateur
            </button>
          </div>

          {/* Badge sécurité */}
          <div style={{ display:"inline-flex", alignItems:"center", gap:8, marginBottom:30, padding:"9px 15px", background:"rgba(37,99,235,0.07)", border:"1px solid rgba(37,99,235,0.18)", borderRadius:50, fontSize:12.5, fontWeight:600, color:"#2563EB" }}>
            <i className="ti ti-shield-lock" style={{ fontSize:15 }} /> Transactions 100% sécurisées — fonds protégés jusqu'à la livraison
          </div>

          {/* Stats inline */}
          <div style={{ display:"flex", gap:40 }}>
            {STATS.map(([n,l]) => (
              <div key={l}>
                <div style={{ fontSize:26, fontWeight:900, color:"#2563EB" }}>{n}</div>
                <div style={{ fontSize:11, color:"rgba(23,23,23,0.64)", marginTop:2, maxWidth:130, lineHeight:1.4 }}>{l}</div>
              </div>
            ))}
          </div>

          {/* Ils nous font confiance */}
          <div style={{ marginTop:34 }}>
            <div style={{ fontSize:12, color:"rgba(23,23,23,0.45)", marginBottom:12 }}>Ils nous font déjà confiance</div>
            <div style={{ display:"flex", flexWrap:"wrap", alignItems:"center", gap:"12px 24px" }}>
              {["BIG MAMMA","FITNESS PARK","POKE HOUSE","BASTILLE","L'ATELIER","MAISON GOURMANDE"].map((b,i)=>(
                <span key={b} style={{ fontSize:14, fontWeight:800, letterSpacing:.3, color:"rgba(23,23,23,"+(i<4?"0.6":"0.4")+")", fontStyle:i===1?"italic":"normal", whiteSpace:"nowrap" }}>{b}</span>
              ))}
              <span style={{ fontSize:16, color:"rgba(23,23,23,0.3)" }}>···</span>
            </div>
          </div>
        </div>

        {/* ===== COMPO HERO : photos + téléphone + bulles + fils néon ===== */}
        <div style={{ position:"relative", zIndex:2, height:600, width:"100%", maxWidth:560, margin:"0 auto" }}>
          {/* halo bleu */}
          <div className="halo-blue" style={{ position:"absolute", width:520, height:520, borderRadius:"50%", background:"radial-gradient(circle, rgba(37,99,235,0.14), transparent 64%)", top:"48%", left:"50%", transform:"translate(-50%,-50%)", pointerEvents:"none" }} />

          {/* Fils néon bleu électrique */}
          <svg viewBox="0 0 600 600" preserveAspectRatio="none" style={{ position:"absolute", inset:0, width:"100%", height:"100%", overflow:"visible", pointerEvents:"none", zIndex:2 }}>
            <defs>
              <filter id="neonblur" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="3.4" result="b"/>
                <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
              </filter>
              <linearGradient id="neongrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#2563EB" stopOpacity="0"/>
                <stop offset="50%" stopColor="#4F8BFF"/>
                <stop offset="100%" stopColor="#2563EB" stopOpacity="0"/>
              </linearGradient>
            </defs>
            {/* chaque lueur part d'une photo/d'un bloc texte et rejoint le téléphone (centre) */}
            <path className="neon n1" pathLength="100" d="M95,120 Q190,200 300,300" fill="none" stroke="url(#neongrad)" strokeWidth="2.3" strokeLinecap="round" filter="url(#neonblur)"/>
            <path className="neon n2" pathLength="100" d="M500,95 Q400,180 300,300" fill="none" stroke="url(#neongrad)" strokeWidth="2.3" strokeLinecap="round" filter="url(#neonblur)"/>
            <path className="neon n3" pathLength="100" d="M120,500 Q205,400 300,300" fill="none" stroke="url(#neongrad)" strokeWidth="2.1" strokeLinecap="round" filter="url(#neonblur)"/>
            <path className="neon n4" pathLength="100" d="M515,470 Q410,390 300,300" fill="none" stroke="url(#neongrad)" strokeWidth="2.1" strokeLinecap="round" filter="url(#neonblur)"/>
            <path className="neon n5" pathLength="100" d="M-40,300 Q120,300 300,300" fill="none" stroke="url(#neongrad)" strokeWidth="1.9" strokeLinecap="round" filter="url(#neonblur)"/>
            <path className="neon n6" pathLength="100" d="M520,255 Q410,275 300,300" fill="none" stroke="url(#neongrad)" strokeWidth="1.9" strokeLinecap="round" filter="url(#neonblur)"/>
          </svg>

          {/* Photo : vidéaste (haut-gauche) */}
          <div className="floatA" style={{ position:"absolute", top:"4%", left:"-3%", width:"35%", borderRadius:18, overflow:"hidden", boxShadow:"0 22px 44px rgba(23,23,23,0.20)", zIndex:3 }}>
            <img src="/photo-creator.jpg" alt="Vidéaste en tournage" style={{ width:"100%", display:"block" }} />
          </div>
          {/* Photo : studio (haut-droite) */}
          <div className="floatB" style={{ position:"absolute", top:"0%", right:"-3%", width:"38%", borderRadius:18, overflow:"hidden", boxShadow:"0 22px 44px rgba(23,23,23,0.20)", zIndex:3 }}>
            <img src="/photo-studio.jpg" alt="Création de contenu en studio" style={{ width:"100%", display:"block" }} />
          </div>
          {/* Photo : café (bas-gauche) */}
          <div className="floatC" style={{ position:"absolute", bottom:"5%", left:"0%", width:"36%", borderRadius:18, overflow:"hidden", boxShadow:"0 22px 44px rgba(23,23,23,0.20)", zIndex:3 }}>
            <img src="/photo-cafe.jpg" alt="Commerce local" style={{ width:"100%", display:"block" }} />
          </div>

          {/* TÉLÉPHONE (centre) */}
          <div className="phone-3d" style={{ position:"absolute", top:"50%", left:"50%", transform:"translate(-50%,-50%)", width:230, borderRadius:42, background:"linear-gradient(170deg,#2a2a2a,#0c0c0c)", padding:9, zIndex:4, boxShadow:"0 40px 80px rgba(23,23,23,0.32),0 0 0 1px rgba(23,23,23,0.06)" }}>
            <div style={{ position:"absolute", top:0, bottom:0, left:0, width:3, borderRadius:"42px 0 0 42px", background:"linear-gradient(to bottom,transparent,rgba(255,255,255,0.18),transparent)" }} />
            <div style={{ borderRadius:34, overflow:"hidden", background:"#FFFFFF", position:"relative", height:500 }}>
              <div style={{ position:"absolute", top:9, left:"50%", transform:"translateX(-50%)", width:82, height:20, background:"#000", borderRadius:13, zIndex:10, display:"flex", alignItems:"center", justifyContent:"center", gap:6 }}>
                <div style={{ width:5, height:5, borderRadius:"50%", background:"#1a1a1a" }} />
                <div style={{ width:30, height:4, borderRadius:4, background:"#1a1a1a" }} />
              </div>
              <div className="phone-scanline" style={{ position:"absolute", left:0, right:0, height:1.5, background:"linear-gradient(90deg,transparent,rgba(37,99,235,0.85),transparent)", zIndex:9 }} />
              <div style={{ padding:"40px 13px 13px", display:"flex", flexDirection:"column", gap:9, height:"100%" }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                  <div style={{ fontSize:14, fontWeight:900 }}>KREAVO<span style={{ color:"#2563EB" }}>°</span></div>
                  <div style={{ width:24, height:24, borderRadius:"50%", background:"rgba(37,99,235,0.12)", display:"flex", alignItems:"center", justifyContent:"center" }}>
                    <i className="ti ti-bell" style={{ fontSize:12, color:"#2563EB" }} />
                  </div>
                </div>
                <div style={{ background:"rgba(23,23,23,0.06)", borderRadius:9, padding:"7px 10px", fontSize:9.5, color:"rgba(23,23,23,0.55)", display:"flex", alignItems:"center", gap:6 }}>
                  <i className="ti ti-search" style={{ fontSize:11 }} /> Vidéaste à Nantes...
                </div>
                {[["YG","Yanis G.","Vidéaste · 4.9"],["MB","Manon B.","Photographe · 5.0"],["LD","Léo D.","Drone · 4.8"]].map(([av,name,role]) => (
                  <div key={av} style={{ background:"#F5F6F8", border:"1px solid rgba(23,23,23,0.08)", borderRadius:12, padding:9, display:"flex", alignItems:"center", gap:8 }}>
                    <div style={{ width:30, height:30, borderRadius:"50%", background:"#1c1c1c", display:"flex", alignItems:"center", justifyContent:"center", fontSize:10, fontWeight:700, color:"#2563EB", flexShrink:0 }}>{av}</div>
                    <div style={{ flex:1, minWidth:0 }}>
                      <div style={{ fontSize:10.5, fontWeight:700 }}>{name}</div>
                      <div style={{ fontSize:8.5, color:"#2563EB" }}>{role}</div>
                    </div>
                    <div style={{ background:"#2563EB", color:"#fff", borderRadius:14, padding:"4px 9px", fontSize:8.5, fontWeight:700 }}>Contacter</div>
                  </div>
                ))}
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:5, flex:1 }}>
                  {[
                    { g:"linear-gradient(135deg,#ff6a00,#3d1500)", tag:"0:15", v:true },
                    { g:"linear-gradient(160deg,#00c2ff,#001a2d)", tag:"4K" },
                    { g:"linear-gradient(135deg,#7b3cff,#1a002d)", tag:"0:30", v:true },
                    { g:"linear-gradient(160deg,#00d68f,#002d1a)", tag:"REEL", v:true },
                    { g:"linear-gradient(135deg,#ff2e74,#2d001a)", tag:"PHOTO" },
                    { g:"linear-gradient(160deg,#ffb300,#2d1a00)", tag:"0:08", v:true },
                  ].map((w,k) => (
                    <div key={k} style={{ borderRadius:7, position:"relative", overflow:"hidden", background:w.g }}>
                      <div style={{ position:"absolute", inset:0, background:"linear-gradient(to top,rgba(0,0,0,0.5),transparent 55%)" }} />
                      {w.v && (
                        <div style={{ position:"absolute", top:"50%", left:"50%", transform:"translate(-50%,-50%)", width:16, height:16, borderRadius:"50%", background:"rgba(255,255,255,0.25)", border:"1px solid rgba(255,255,255,0.45)", display:"flex", alignItems:"center", justifyContent:"center" }}>
                          <i className="ti ti-player-play-filled" style={{ fontSize:7, color:"#fff" }} />
                        </div>
                      )}
                      <div style={{ position:"absolute", bottom:2, right:2, fontSize:6, fontWeight:700, color:"#fff", background:"rgba(0,0,0,0.45)", borderRadius:3, padding:"1px 3px" }}>{w.tag}</div>
                    </div>
                  ))}
                </div>
                <div style={{ background:"rgba(37,99,235,0.1)", border:"1px solid rgba(37,99,235,0.22)", borderRadius:9, padding:"6px 10px", fontSize:8.5, color:"#2563EB", fontWeight:600, display:"flex", alignItems:"center", gap:6 }}>
                  <i className="ti ti-circle-check" style={{ fontSize:11 }} /> Nouveau projet confirmé — Brand film
                </div>
              </div>
            </div>
          </div>

          {/* BULLES (texte net en HTML) */}
          <div className="floatA bubble" style={{ position:"absolute", top:"-3%", left:"-6%", zIndex:6 }}>
            <Bubble icon="ti-map-pin" title="100% local" sub="des talents près de chez vous" />
          </div>
          <div className="floatC bubble" style={{ position:"absolute", top:"47%", left:"-9%", zIndex:6 }}>
            <Bubble icon="ti-camera" title="Du contenu" sub="qui fait rayonner" />
          </div>
          <div className="floatB bubble" style={{ position:"absolute", top:"30%", right:"-7%", zIndex:6 }}>
            <Bubble icon="ti-bolt" title="Réponse < 2h" sub="mise en relation directe" />
          </div>
          <div className="floatA bubble" style={{ position:"absolute", bottom:"9%", right:"-7%", zIndex:6 }}>
            <Bubble icon="ti-star" title="Projets locaux" sub="partout en France" />
          </div>
        </div>
      </section>

      {/* ──────────────── SECTION SÉCURITÉ ──────────────── */}
      <section style={{ padding:"60px 48px", background:"#fff", borderBottom:"1px solid rgba(23,23,23,0.07)" }}>
        <div style={{ maxWidth:1100, margin:"0 auto" }}>
          <div className="reveal" style={{ display:"flex", alignItems:"center", gap:9, justifyContent:"center", marginBottom:12 }}>
            <i className="ti ti-shield-lock" style={{ fontSize:20, color:"#2563EB" }} />
            <span style={{ fontSize:12, fontWeight:800, letterSpacing:1, textTransform:"uppercase", color:"#2563EB" }}>Paiements 100% sécurisés</span>
          </div>
          <h2 className="reveal" style={{ fontSize:34, fontWeight:900, textAlign:"center", letterSpacing:"-1px", marginBottom:14, lineHeight:1.15 }}>Vos transactions sont protégées<br/>de bout en bout.</h2>
          <p className="reveal" style={{ textAlign:"center", color:"rgba(23,23,23,0.6)", maxWidth:620, margin:"0 auto 40px", lineHeight:1.7, fontSize:15 }}>Le paiement est bloqué en toute sécurité dès la commande et n'est versé au créateur qu'une fois le contenu livré. Zéro arnaque, zéro impayé — le commerçant comme le créateur sont protégés.</p>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:18 }}>
            {[
              ["ti-lock","Fonds protégés","Dès le paiement, l'argent est sécurisé et conservé par Kreavo jusqu'à la livraison du projet."],
              ["ti-checks","Versé après livraison","Le créateur n'est réglé qu'une fois le contenu remis et validé. Le commerçant ne paie jamais dans le vide."],
              ["ti-shield-check","Vérifié & tracé","Créateurs vérifiés, devis et factures générés automatiquement : chaque échange est sécurisé et documenté."],
            ].map(([ic,t,d]) => (
              <div key={t} className="reveal" style={{ background:"#FAFAFA", border:"1px solid rgba(23,23,23,0.08)", borderRadius:16, padding:"28px 24px" }}>
                <div style={{ width:48, height:48, borderRadius:13, background:"rgba(37,99,235,0.1)", display:"flex", alignItems:"center", justifyContent:"center", marginBottom:16 }}>
                  <i className={`ti ${ic}`} style={{ fontSize:23, color:"#2563EB" }} />
                </div>
                <div style={{ fontSize:16.5, fontWeight:800, marginBottom:7 }}>{t}</div>
                <div style={{ fontSize:13.5, color:"rgba(23,23,23,0.6)", lineHeight:1.65 }}>{d}</div>
              </div>
            ))}
          </div>
          <div className="reveal" style={{ display:"flex", flexWrap:"wrap", justifyContent:"center", gap:"12px 26px", marginTop:34 }}>
            {["Paiement sécurisé","Fonds bloqués jusqu'à livraison","Données chiffrées (SSL)","Devis & factures automatiques"].map(t => (
              <span key={t} style={{ display:"inline-flex", alignItems:"center", gap:7, fontSize:13.5, fontWeight:600, color:"rgba(23,23,23,0.7)" }}>
                <i className="ti ti-circle-check" style={{ color:"#2563EB", fontSize:16 }} />{t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────────── SECTION 2 — BANDE DÉFILANTE ──────────────── */}
      <div style={{ borderTop:"1px solid rgba(23,23,23,0.08)", borderBottom:"1px solid rgba(23,23,23,0.08)", padding:"16px 0", overflow:"hidden", background:"#FFFFFF" }}>
        <div style={{ display:"flex", gap:48, whiteSpace:"nowrap", animation:"marquee 28s linear infinite", width:"max-content" }}>
          {[...Array(2)].flatMap((_,k) => ["Vidéastes","Photographes","Monteurs","UGC Creators","Drone","Motion Design","Restaurants","Boutiques","Salles de sport","Hôtels","Coiffeurs","Cafés"].map((w,i) => (
            <span key={k+"-"+i} style={{ fontSize:14, fontWeight:700, color: i%2===0 ? "rgba(23,23,23,0.55)" : "rgba(37,99,235,0.55)", display:"flex", alignItems:"center", gap:48 }}>
              {w} <span style={{ color:"rgba(37,99,235,0.3)", fontSize:10 }}>✦</span>
            </span>
          )))}
        </div>
      </div>

      {/* ──────────────── SECTION 3 — LE PROBLÈME (commerçants) ──────────────── */}
      <section style={{ padding:"90px 48px" }}>
        <div className="reveal" style={{ textAlign:"center", marginBottom:54 }}>
          <div style={{ fontSize:12, fontWeight:700, color:"#2563EB", textTransform:"uppercase", letterSpacing:2, marginBottom:12 }}>Commerçants</div>
          <h2 style={{ fontSize:36, fontWeight:900, letterSpacing:"-1px", marginBottom:14 }}>
            Votre vitrine, aujourd'hui,<br/>c'est <span style={{ color:"#2563EB" }}>Instagram.</span>
          </h2>
          <p style={{ fontSize:15, color:"rgba(23,23,23,0.67)", maxWidth:520, margin:"0 auto", lineHeight:1.7 }}>
            Et pourtant, créer du contenu de qualité reste un casse-tête pour 9 commerces indépendants sur 10.
          </p>
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:20, maxWidth:1100, margin:"0 auto" }}>
          {PROBLEMS_MERCHANTS.map((p,i) => (
            <div key={i} className="reveal" style={{ background:"#FFFFFF", border:"1px solid rgba(23,23,23,0.09)", borderRadius:18, padding:28, transitionDelay:(i*0.12)+"s" }}>
              <div style={{ width:46, height:46, borderRadius:13, background:"rgba(37,99,235,0.1)", border:"1px solid rgba(37,99,235,0.2)", display:"flex", alignItems:"center", justifyContent:"center", marginBottom:18 }}>
                <i className={`ti ${p.icon}`} style={{ fontSize:22, color:"#2563EB" }} />
              </div>
              <div style={{ fontSize:16, fontWeight:800, marginBottom:10, lineHeight:1.35 }}>{p.title}</div>
              <div style={{ fontSize:13, color:"rgba(23,23,23,0.67)", lineHeight:1.7 }}>{p.desc}</div>
            </div>
          ))}
        </div>

        <div className="reveal" style={{ textAlign:"center", marginTop:40 }}>
          <button className="btn-hero" onClick={() => setPage("auth")} style={{ background:"#2563EB", color:"#fff", border:"none", padding:"14px 32px", borderRadius:50, fontSize:14, fontWeight:700, cursor:"pointer", fontFamily:"Inter,sans-serif" }}>
            Trouver mon créateur local →
          </button>
        </div>
      </section>

      {/* ──────────────── SECTION 4 — LE PROBLÈME (créateurs) ──────────────── */}
      <section style={{ padding:"90px 48px", background:"#FFFFFF", borderTop:"1px solid rgba(23,23,23,0.07)", borderBottom:"1px solid rgba(23,23,23,0.07)" }}>
        <div className="reveal" style={{ textAlign:"center", marginBottom:54 }}>
          <div style={{ fontSize:12, fontWeight:700, color:"#2563EB", textTransform:"uppercase", letterSpacing:2, marginBottom:12 }}>Créateurs</div>
          <h2 style={{ fontSize:36, fontWeight:900, letterSpacing:"-1px", marginBottom:14 }}>
            Votre talent mérite mieux<br/>que <span style={{ color:"#2563EB" }}>la prospection à froid.</span>
          </h2>
          <p style={{ fontSize:15, color:"rgba(23,23,23,0.67)", maxWidth:520, margin:"0 auto", lineHeight:1.7 }}>
            Des centaines de commerces autour de vous cherchent exactement ce que vous savez faire.
          </p>
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:20, maxWidth:1100, margin:"0 auto" }}>
          {PROBLEMS_CREATORS.map((p,i) => (
            <div key={i} className="reveal" style={{ background:"#FFFFFF", border:"1px solid rgba(23,23,23,0.09)", borderRadius:18, padding:28, transitionDelay:(i*0.12)+"s" }}>
              <div style={{ width:46, height:46, borderRadius:13, background:"rgba(37,99,235,0.1)", border:"1px solid rgba(37,99,235,0.2)", display:"flex", alignItems:"center", justifyContent:"center", marginBottom:18 }}>
                <i className={`ti ${p.icon}`} style={{ fontSize:22, color:"#2563EB" }} />
              </div>
              <div style={{ fontSize:16, fontWeight:800, marginBottom:10, lineHeight:1.35 }}>{p.title}</div>
              <div style={{ fontSize:13, color:"rgba(23,23,23,0.67)", lineHeight:1.7 }}>{p.desc}</div>
            </div>
          ))}
        </div>

        <div className="reveal" style={{ textAlign:"center", marginTop:40 }}>
          <button className="btn-hero" onClick={() => setPage("auth")} style={{ background:"transparent", color:"#2563EB", border:"1.5px solid rgba(37,99,235,0.5)", padding:"14px 32px", borderRadius:50, fontSize:14, fontWeight:700, cursor:"pointer", fontFamily:"Inter,sans-serif" }}>
            Créer mon portfolio gratuit →
          </button>
        </div>
      </section>

      {/* ──────────────── SECTION 5 — COMMENT ÇA MARCHE ──────────────── */}
      <section style={{ padding:"90px 48px" }}>
        <div className="reveal" style={{ textAlign:"center", marginBottom:60 }}>
          <h2 style={{ fontSize:36, fontWeight:900, letterSpacing:"-1px", marginBottom:14 }}>
            Trois étapes. <span style={{ color:"#2563EB" }}>Zéro friction.</span>
          </h2>
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:0, maxWidth:1000, margin:"0 auto", position:"relative" }}>
          {/* Ligne de connexion */}
          <div style={{ position:"absolute", top:60, left:"18%", right:"18%", height:1, background:"linear-gradient(90deg,transparent,rgba(37,99,235,0.4),rgba(37,99,235,0.4),transparent)" }} />
          {STEPS.map((s,i) => (
            <div key={s.num} className="reveal" style={{ textAlign:"center", padding:"0 24px", transitionDelay:(i*0.15)+"s", position:"relative" }}>
              <div style={{ width:120, height:120, borderRadius:"50%", background:"radial-gradient(circle,rgba(37,99,235,0.12),transparent 70%)", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 20px", position:"relative" }}>
                <div style={{ width:74, height:74, borderRadius:22, background:"#FFFFFF", border:"1.5px solid rgba(37,99,235,0.35)", display:"flex", alignItems:"center", justifyContent:"center", boxShadow:"0 12px 36px rgba(37,99,235,0.15)" }}>
                  <i className={`ti ${s.icon}`} style={{ fontSize:30, color:"#2563EB" }} />
                </div>
                <div style={{ position:"absolute", top:6, right:6, fontSize:13, fontWeight:900, color:"rgba(37,99,235,0.55)" }}>{s.num}</div>
              </div>
              <div style={{ fontSize:20, fontWeight:900, marginBottom:10 }}>{s.title}</div>
              <div style={{ fontSize:13, color:"rgba(23,23,23,0.67)", lineHeight:1.7, maxWidth:260, margin:"0 auto" }}>{s.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ──────────────── SECTION 6 — SHOWCASE RÉSULTATS ──────────────── */}
      <section style={{ padding:"90px 48px", background:"#FFFFFF", borderTop:"1px solid rgba(23,23,23,0.07)" }}>
        <div className="reveal" style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end", marginBottom:36, flexWrap:"wrap", gap:16 }}>
          <div>
            <div style={{ fontSize:12, fontWeight:700, color:"#2563EB", textTransform:"uppercase", letterSpacing:2, marginBottom:12 }}>Résultats réels</div>
            <h2 style={{ fontSize:34, fontWeight:900, letterSpacing:"-1px" }}>
              Du contenu qui <span style={{ color:"#2563EB" }}>transforme.</span>
            </h2>
          </div>
          <button onClick={() => setPage("creators")} style={{ background:"transparent", color:"rgba(23,23,23,0.76)", border:"1px solid rgba(23,23,23,0.16)", padding:"10px 22px", borderRadius:50, fontSize:13, cursor:"pointer", fontFamily:"Inter,sans-serif" }}>
            Voir tous les talents →
          </button>
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16 }}>
          {SHOWCASE.map((s,i) => (
            <div key={i} className="reveal showcase-card" style={{ borderRadius:18, overflow:"hidden", border:"1px solid rgba(23,23,23,0.1)", cursor:"pointer", transitionDelay:(i*0.1)+"s", position:"relative", aspectRatio:"3/4" }}
              onClick={() => setPage("creators")}>
              <div style={{ position:"absolute", inset:0, background:s.bg }} />
              <div style={{ position:"absolute", inset:0, background:"linear-gradient(to top,rgba(0,0,0,0.85) 0%,transparent 55%)" }} />
              <div style={{ position:"absolute", top:12, left:12, background:"rgba(37,99,235,0.85)", borderRadius:20, padding:"4px 12px", fontSize:10, fontWeight:700 }}>{s.type}</div>
              <div style={{ position:"absolute", top:"38%", left:"50%", transform:"translate(-50%,-50%)", width:50, height:50, borderRadius:"50%", background:"rgba(255,255,255,0.18)", backdropFilter:"blur(4px)", border:"1px solid rgba(255,255,255,0.35)", display:"flex", alignItems:"center", justifyContent:"center" }}>
                <i className="ti ti-player-play-filled" style={{ fontSize:18, color:"#fff" }} />
              </div>
              <div style={{ position:"absolute", bottom:16, left:16, right:16 }}>
                <div style={{ fontSize:14, fontWeight:800, marginBottom:4 }}>{s.title}</div>
                <div style={{ fontSize:12, fontWeight:700, color:"#898989", display:"flex", alignItems:"center", gap:5 }}>
                  <i className="ti ti-trending-up" style={{ fontSize:13 }} /> {s.metric}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ──────────────── SECTION 7 — CTA FINAL ──────────────── */}
      <section style={{ padding:"100px 48px", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", width:800, height:500, borderRadius:"50%", background:"radial-gradient(circle,rgba(37,99,235,0.13) 0%,transparent 65%)", top:"50%", left:"50%", transform:"translate(-50%,-50%)", pointerEvents:"none" }} />
        <div className="reveal" style={{ textAlign:"center", position:"relative", zIndex:2 }}>
          <h2 style={{ fontSize:44, fontWeight:900, letterSpacing:"-1.5px", lineHeight:1.1, marginBottom:18 }}>
            Le bon moment,<br/>c'est <span style={{ color:"#2563EB" }}>maintenant.</span>
          </h2>
          <p style={{ fontSize:15, color:"rgba(23,23,23,0.7)", maxWidth:460, margin:"0 auto 36px", lineHeight:1.7 }}>
            Inscription gratuite. Paiement sécurisé intégré.<br/>
            Juste des rencontres qui font grandir votre activité.
          </p>
          <div style={{ display:"flex", gap:14, justifyContent:"center", flexWrap:"wrap" }}>
            <button className="btn-hero" onClick={() => setPage("auth")}
              style={{ background:"#2563EB", color:"#fff", border:"none", padding:"16px 36px", borderRadius:50, fontSize:15, fontWeight:700, cursor:"pointer", fontFamily:"Inter,sans-serif" }}>
              🏪 Je suis commerçant
            </button>
            <button className="btn-hero" onClick={() => setPage("auth")}
              style={{ background:"#fff", color:"#171717", border:"1.5px solid rgba(37,99,235,0.4)", padding:"16px 36px", borderRadius:50, fontSize:15, fontWeight:700, cursor:"pointer", fontFamily:"Inter,sans-serif" }}>
              🎬 Je suis créateur
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
