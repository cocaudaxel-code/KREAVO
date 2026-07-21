import { useState, useEffect } from "react";

const EMAILJS_SERVICE  = "service_0fn09cr";
const EMAILJS_TEMPLATE = "template_d8tvpnt";
const EMAILJS_PUBLIC   = "uBJDSUDcvTidhXE7j";

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div onClick={() => setOpen(o=>!o)} style={{ background:open?"#f3f3f3":"#FFFFFF", border:`1px solid ${open?"rgba(37,99,235,0.3)":"rgba(23,23,23,0.09)"}`, borderRadius:14, padding:"4px 20px", cursor:"pointer", transition:"all .2s", marginBottom:10 }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"16px 0" }}>
        <div style={{ fontSize:14, fontWeight:700 }}>{q}</div>
        <div style={{ width:26, height:26, borderRadius:"50%", background:open?"#2563EB":"rgba(23,23,23,0.08)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, transition:"all .2s" }}>
          <i className={`ti ti-${open?"minus":"plus"}`} style={{ fontSize:14, color:open?"#fff":"#2563EB" }} />
        </div>
      </div>
      {open && <div style={{ fontSize:13, color:"rgba(23,23,23,0.7)", lineHeight:1.7, paddingBottom:18 }}>{a}</div>}
    </div>
  );
}

export default function HowPage({ setPage, showToast }) {
  const [contactOpen, setContactOpen] = useState(false);
  const [form, setForm]   = useState({ name:"", email:"", msg:"" });
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (!window.emailjs) {
      const s = document.createElement("script");
      s.src = "https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js";
      s.onload = () => window.emailjs.init(EMAILJS_PUBLIC);
      document.head.appendChild(s);
    }
  }, []);

  const sendContact = async () => {
    if (!form.name || !form.email || !form.msg) { showToast("Remplis tous les champs ❗"); return; }
    setSending(true);
    try {
      await window.emailjs.send(EMAILJS_SERVICE, EMAILJS_TEMPLATE, { name:form.name, email:form.email, message:form.msg });
      showToast("Message envoyé ✅ On te répond sous 24h !");
      setForm({ name:"", email:"", msg:"" }); setContactOpen(false);
    } catch(e) { showToast("Erreur d'envoi — réessaie ❗"); }
    setSending(false);
  };

  const steps = [
    { num:"01", icon:"ti-user-search", title:"Découvrez votre créateur", desc:"Parcourez les portfolios des créateurs de votre ville. Filtrez par style, spécialité, budget. Leur travail parle pour eux.", side:"merchant" },
    { num:"02", icon:"ti-messages",    title:"Échangez en direct",        desc:"Messagerie intégrée, sans intermédiaire. Présentez votre projet, vos références, votre budget. Recevez un devis en quelques heures.", side:"both" },
    { num:"03", icon:"ti-rocket",      title:"Recevez & publiez",          desc:"Le créateur livre votre contenu prêt à l'emploi. Photos, vidéos, reels — des visuels qui transforment vos visiteurs en clients.", side:"both" },
  ];

  const forCreators = [
    ["ti-shield-check","Paiement sécurisé","Vous êtes réglé via l'app, sans impayés ni relances."],
    ["ti-map-pin","Clients locaux","Des projets près de chez vous, pas de concurrence mondiale."],
    ["ti-calendar","Vous gérez votre agenda","Acceptez les projets qui vous correspondent, quand vous voulez."],
  ];
  const forMerchants = [
    ["ti-camera","Contenu pro","Des visuels qui donnent envie, sans matériel ni compétences techniques."],
    ["ti-cash","Tarifs justes","Bien moins cher qu'une agence, sans sacrifier la qualité."],
    ["ti-clock","Rapide","Trouvez et contactez un créateur le jour même."],
  ];

  const faq = [
    { q:"Kreavo est-il vraiment gratuit ?", a:"L'inscription, la navigation et la mise en relation sont gratuites. Lorsqu'un projet est payé via l'application, une commission est prélevée sur la transaction pour financer la plateforme et sécuriser le paiement (devis, facture et règlement protégés)." },
    { q:"Comment sont sélectionnés les créateurs ?", a:"Chaque créateur présente son portfolio réel. Les profils sont vérifiés avant publication pour garantir un niveau de qualité et de sérieux aux commerçants." },
    { q:"Quels types de contenu puis-je commander ?", a:"Photos produit, vidéos de marque, reels Instagram/TikTok, motion design, prises de vue par drone, montage, UGC… Tout ce qui peut faire rayonner votre commerce." },
    { q:"Comment se passe le paiement ?", a:"Le paiement se fait directement dans l'application, de façon sécurisée : le commerçant règle le devis, les fonds sont protégés, puis versés au créateur une fois le projet livré. Kreavo génère automatiquement le devis et la facture." },
    { q:"Je suis créateur, comment je commence ?", a:"Inscrivez-vous gratuitement, créez votre portfolio en quelques minutes en ajoutant vos meilleures réalisations, et vous devenez visible auprès des commerçants de votre ville." },
    { q:"Dans quelles villes Kreavo est disponible ?", a:"Nous lançons à Nantes et nous étendons progressivement aux grandes villes françaises. Inscrivez-vous pour être prévenu dès que nous arrivons chez vous." },
  ];

  return (
    <div style={{ background:"#f5f5f5" }}>
      <style>{`
        .reveal-h { opacity:0; transform:translateY(24px); transition:opacity .7s ease, transform .7s ease; }
        .reveal-h.visible { opacity:1; transform:translateY(0); }
      `}</style>

      {/* HERO */}
      <section style={{ padding:"60px 48px 50px", textAlign:"center", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", width:600, height:400, borderRadius:"50%", background:"radial-gradient(circle,rgba(37,99,235,0.1),transparent 65%)", top:"-10%", left:"50%", transform:"translateX(-50%)", pointerEvents:"none" }} />
        <div style={{ position:"relative", zIndex:2 }}>
          <div style={{ display:"inline-flex", alignItems:"center", gap:7, background:"rgba(37,99,235,0.1)", border:"1px solid rgba(37,99,235,0.25)", borderRadius:50, padding:"6px 14px", fontSize:11, fontWeight:600, color:"#2563EB", marginBottom:20 }}>
            <i className="ti ti-help-circle" style={{ fontSize:12 }} /> Comment ça marche
          </div>
          <h1 style={{ fontSize:42, fontWeight:900, letterSpacing:"-1.5px", lineHeight:1.08, marginBottom:16 }}>
            Simple. Rapide. <span style={{ color:"#2563EB" }}>Sécurisé.</span>
          </h1>
          <p style={{ fontSize:16, color:"rgba(23,23,23,0.7)", maxWidth:520, margin:"0 auto", lineHeight:1.7 }}>
            Kreavo réinvente la rencontre entre créateurs et commerçants locaux. Voici comment, en 3 étapes.
          </p>
        </div>
      </section>

      {/* ÉTAPES */}
      <section style={{ padding:"0 48px 70px" }}>
        <div style={{ display:"flex", flexDirection:"column", gap:18, maxWidth:820, margin:"0 auto" }}>
          {steps.map((s,i) => (
            <div key={s.num} style={{ display:"flex", gap:24, alignItems:"center", background:"#FFFFFF", border:"1px solid rgba(23,23,23,0.09)", borderRadius:20, padding:"28px 32px", position:"relative" }}>
              <div style={{ flexShrink:0, position:"relative" }}>
                <div style={{ width:72, height:72, borderRadius:20, background:"rgba(37,99,235,0.1)", border:"1px solid rgba(37,99,235,0.25)", display:"flex", alignItems:"center", justifyContent:"center" }}>
                  <i className={`ti ${s.icon}`} style={{ fontSize:30, color:"#2563EB" }} />
                </div>
                <div style={{ position:"absolute", top:-8, left:-8, width:28, height:28, borderRadius:"50%", background:"#2563EB", display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, fontWeight:900 }}>{s.num}</div>
              </div>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:19, fontWeight:800, marginBottom:7 }}>{s.title}</div>
                <div style={{ fontSize:14, color:"rgba(23,23,23,0.7)", lineHeight:1.7 }}>{s.desc}</div>
              </div>
              {i<steps.length-1 && <div style={{ position:"absolute", bottom:-18, left:62, width:1, height:18, background:"rgba(37,99,235,0.3)", zIndex:1 }} />}
            </div>
          ))}
        </div>
      </section>

      {/* DEUX PUBLICS */}
      <section style={{ padding:"60px 48px", background:"#FFFFFF", borderTop:"1px solid rgba(23,23,23,0.07)", borderBottom:"1px solid rgba(23,23,23,0.07)" }}>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:24, maxWidth:1000, margin:"0 auto" }}>
          {[["🎬","Pour les créateurs",forCreators,"creator"],["🏪","Pour les commerçants",forMerchants,"merchant"]].map(([emoji,title,list])=>(
            <div key={title} style={{ background:"#FFFFFF", border:"1px solid rgba(23,23,23,0.1)", borderRadius:20, padding:30 }}>
              <div style={{ fontSize:28, marginBottom:14 }}>{emoji}</div>
              <div style={{ fontSize:20, fontWeight:900, marginBottom:20, letterSpacing:"-.5px" }}>{title}</div>
              <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
                {list.map(([icon,t,d])=>(
                  <div key={t} style={{ display:"flex", gap:13, alignItems:"flex-start" }}>
                    <div style={{ width:36, height:36, borderRadius:10, background:"rgba(37,99,235,0.1)", border:"1px solid rgba(37,99,235,0.2)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                      <i className={`ti ${icon}`} style={{ fontSize:16, color:"#2563EB" }} />
                    </div>
                    <div>
                      <div style={{ fontSize:14, fontWeight:700, marginBottom:2 }}>{t}</div>
                      <div style={{ fontSize:12, color:"rgba(23,23,23,0.67)", lineHeight:1.6 }}>{d}</div>
                    </div>
                  </div>
                ))}
              </div>
              <button onClick={()=>setPage("auth")} style={{ width:"100%", marginTop:24, background:"rgba(37,99,235,0.1)", color:"#2563EB", border:"1px solid rgba(37,99,235,0.3)", padding:"12px", borderRadius:50, fontSize:13, fontWeight:700, cursor:"pointer", fontFamily:"Inter,sans-serif" }}>
                Commencer gratuitement →
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* GRATUIT */}
      <section style={{ padding:"50px 48px" }}>
        <div style={{ maxWidth:820, margin:"0 auto", background:"linear-gradient(135deg,rgba(137,137,137,0.08),rgba(137,137,137,0.02))", border:"1px solid rgba(137,137,137,0.2)", borderRadius:20, padding:"28px 32px", display:"flex", alignItems:"center", gap:20 }}>
          <div style={{ width:54, height:54, borderRadius:16, background:"rgba(137,137,137,0.12)", border:"1px solid rgba(137,137,137,0.25)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
            <i className="ti ti-gift" style={{ fontSize:26, color:"#898989" }} />
          </div>
          <div>
            <div style={{ fontSize:18, fontWeight:800, marginBottom:4 }}>Paiement <span style={{ color:"#898989" }}>sécurisé & intégré</span></div>
            <div style={{ fontSize:13, color:"rgba(23,23,23,0.7)", lineHeight:1.6 }}>Inscription, mise en relation et messagerie gratuites. Une commission s'applique uniquement sur les projets payés via l'application — vous ne payez que quand vous gagnez.</div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding:"30px 48px 70px" }}>
        <div style={{ maxWidth:760, margin:"0 auto" }}>
          <h2 style={{ fontSize:30, fontWeight:900, letterSpacing:"-1px", marginBottom:30, textAlign:"center" }}>Questions fréquentes</h2>
          {faq.map((f,i) => <FaqItem key={i} q={f.q} a={f.a} />)}
        </div>
      </section>

      {/* CONTACT */}
      <section style={{ padding:"0 48px 80px" }}>
        <div style={{ maxWidth:760, margin:"0 auto", background:"#FFFFFF", border:"1px solid rgba(23,23,23,0.1)", borderRadius:20, padding:32 }}>
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:12, marginBottom:contactOpen?24:0 }}>
            <div>
              <div style={{ fontSize:20, fontWeight:900, marginBottom:6, letterSpacing:"-.5px" }}>Une question ? <span style={{ color:"#2563EB" }}>Écrivez-nous.</span></div>
              <div style={{ fontSize:13, color:"rgba(23,23,23,0.67)" }}>Notre équipe répond en moins de 24h.</div>
            </div>
            <button onClick={() => setContactOpen(o=>!o)} style={{ background:"#2563EB", color:"#fff", border:"none", padding:"12px 22px", borderRadius:50, fontSize:13, fontWeight:700, cursor:"pointer", display:"flex", alignItems:"center", gap:7, fontFamily:"Inter,sans-serif" }}>
              <i className="ti ti-mail" style={{ fontSize:15 }} /> {contactOpen ? "Fermer" : "Envoyer un message"}
            </button>
          </div>
          {contactOpen && (
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
              <div>
                <div style={{ fontSize:10, color:"rgba(23,23,23,0.64)", marginBottom:6, textTransform:"uppercase", letterSpacing:.5 }}>Nom</div>
                <input value={form.name} onChange={e=>setForm(p=>({...p,name:e.target.value}))} placeholder="Votre nom" style={{ width:"100%", background:"rgba(23,23,23,0.08)", border:"1px solid rgba(23,23,23,0.12)", borderRadius:10, padding:"11px 14px", fontSize:13, color:"#171717", outline:"none", fontFamily:"Inter,sans-serif" }} />
              </div>
              <div>
                <div style={{ fontSize:10, color:"rgba(23,23,23,0.64)", marginBottom:6, textTransform:"uppercase", letterSpacing:.5 }}>Email</div>
                <input value={form.email} onChange={e=>setForm(p=>({...p,email:e.target.value}))} placeholder="votre@email.fr" type="email" style={{ width:"100%", background:"rgba(23,23,23,0.08)", border:"1px solid rgba(23,23,23,0.12)", borderRadius:10, padding:"11px 14px", fontSize:13, color:"#171717", outline:"none", fontFamily:"Inter,sans-serif" }} />
              </div>
              <div style={{ gridColumn:"1 / -1" }}>
                <div style={{ fontSize:10, color:"rgba(23,23,23,0.64)", marginBottom:6, textTransform:"uppercase", letterSpacing:.5 }}>Message</div>
                <textarea value={form.msg} onChange={e=>setForm(p=>({...p,msg:e.target.value}))} placeholder="Votre question ou demande..." rows={4} style={{ width:"100%", background:"rgba(23,23,23,0.08)", border:"1px solid rgba(23,23,23,0.12)", borderRadius:10, padding:"11px 14px", fontSize:13, color:"#171717", outline:"none", fontFamily:"Inter,sans-serif", resize:"vertical", lineHeight:1.6 }} />
              </div>
              <div style={{ gridColumn:"1 / -1", display:"flex", justifyContent:"flex-end" }}>
                <button onClick={sendContact} disabled={sending} style={{ background:"#2563EB", color:"#fff", border:"none", padding:"12px 24px", borderRadius:50, fontSize:13, fontWeight:700, cursor:"pointer", display:"flex", alignItems:"center", gap:7, fontFamily:"Inter,sans-serif", opacity:sending?.7:1 }}>
                  <i className="ti ti-send" style={{ fontSize:14 }} /> {sending ? "Envoi..." : "Envoyer"}
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
