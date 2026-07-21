import { useState } from "react";
import { signUp, signIn, saveSession } from "../lib/supabase";

function Input({ label, type="text", value, onChange, placeholder }) {
  return (
    <div style={{ marginBottom:15 }}>
      <div style={{ fontSize:10, color:"rgba(23,23,23,0.67)", marginBottom:6, textTransform:"uppercase", letterSpacing:.5 }}>{label}</div>
      <input type={type} value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder}
        style={{ width:"100%", background:"rgba(23,23,23,0.09)", border:"1px solid rgba(23,23,23,0.12)", borderRadius:10, padding:"12px 14px", fontSize:14, color:"#171717", outline:"none", fontFamily:"Inter,sans-serif", transition:"border-color .2s" }}
        onFocus={e=>e.target.style.borderColor="rgba(37,99,235,0.5)"}
        onBlur={e=>e.target.style.borderColor="rgba(23,23,23,0.12)"}
      />
    </div>
  );
}

const BENEFITS_CREATOR = [
  ["ti-shield-check","Paiement sécurisé","Vous êtes payé via l'app, en toute sécurité."],
  ["ti-map-pin","Des clients locaux","Des commerçants de votre ville, pas de concurrence mondiale."],
  ["ti-layout-grid","Portfolio gratuit","Une vitrine pro pour montrer votre talent en quelques clics."],
  ["ti-bolt","Demandes directes","Recevez des projets sans prospecter. On vous trouve."],
];

const BENEFITS_MERCHANT = [
  ["ti-camera","Du contenu qui vend","Photos et vidéos pro qui transforment vos visiteurs en clients."],
  ["ti-cash","Sans agence hors de prix","Des créateurs indépendants talentueux, à des tarifs justes."],
  ["ti-messages","Échange direct","Briefez votre créateur en direct, sans intermédiaire."],
  ["ti-clock","Réponse en moins de 2h","Trouvez et contactez un talent le jour même."],
];

export default function AuthPage({ onAuth, showToast, onBack }) {
  const [mode, setMode]   = useState("signup");
  const [step, setStep]   = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm]   = useState({ email:"", password:"", confirmPassword:"", name:"", city:"", type:"creator", specialty:"", commerceType:"", price:"", budget:"" });
  const set = (k,v) => setForm(p=>({...p,[k]:v}));

  const handleLogin = async () => {
    if (!form.email||!form.password){setError("Remplis tous les champs.");return;}
    setLoading(true);setError("");
    try {
      const {user,token} = await signIn({email:form.email,password:form.password});
      saveSession(user,token);showToast("Connexion réussie 🎉");onAuth(user,token);
    } catch(e){setError(e.message);}
    setLoading(false);
  };
  const handleStep1 = () => {
    if (!form.email||!form.password||!form.confirmPassword){setError("Remplis tous les champs.");return;}
    if (form.password!==form.confirmPassword){setError("Les mots de passe ne correspondent pas.");return;}
    if (form.password.length<6){setError("Mot de passe trop court (6 caractères min).");return;}
    setError("");setStep(2);
  };
  const handleStep2 = () => {
    if (!form.name||!form.city){setError("Remplis tous les champs.");return;}
    setError("");setStep(3);
  };
  const handleStep3 = async () => {
    if (form.type==="creator"&&!form.specialty){setError("Indique ta spécialité.");return;}
    if (form.type==="merchant"&&!form.commerceType){setError("Indique le type de ton commerce.");return;}
    setLoading(true);setError("");
    try {
      const {user,token} = await signUp({email:form.email,password:form.password,name:form.name,city:form.city,type:form.type});
      saveSession(user,token);showToast("Bienvenue sur Kreavo 🎉");onAuth(user,token);
    } catch(e){setError(e.message);}
    setLoading(false);
  };

  const StepDot = ({n}) => (
    <div style={{ display:"flex", alignItems:"center", gap:6 }}>
      {[1,2,3].map(i=>(
        <div key={i} style={{ width:i===n?22:7, height:7, borderRadius:4, background:i===n?"#2563EB":i<n?"rgba(37,99,235,0.4)":"rgba(23,23,23,0.14)", transition:"all .3s" }}/>
      ))}
    </div>
  );

  const benefits = form.type==="creator" ? BENEFITS_CREATOR : BENEFITS_MERCHANT;

  return (
    <div style={{ minHeight:"100vh", background:"#f5f5f5", display:"grid", gridTemplateColumns:"1fr 1fr" }}>
      {/* ── PANNEAU GAUCHE — argumentaire ── */}
      <div style={{ background:"linear-gradient(160deg,#f1f1f1,#f5f5f5 60%)", padding:"48px 56px", display:"flex", flexDirection:"column", justifyContent:"space-between", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", width:500, height:500, borderRadius:"50%", background:"radial-gradient(circle,rgba(37,99,235,0.14),transparent 65%)", top:"30%", left:"-20%", pointerEvents:"none" }} />

        <div style={{ position:"relative", zIndex:2 }}>
          <div onClick={onBack} style={{ fontSize:22, fontWeight:900, letterSpacing:"-.5px", cursor:"pointer", marginBottom:60, display:"inline-block" }}>
            KREAVO<span style={{ color:"#2563EB" }}>°</span>
          </div>

          <h1 style={{ fontSize:34, fontWeight:900, lineHeight:1.15, letterSpacing:"-1px", marginBottom:18 }}>
            {form.type==="creator"
              ? <>Votre talent mérite<br/>d'être <span style={{ color:"#2563EB" }}>vu et payé.</span></>
              : <>Du contenu qui<br/><span style={{ color:"#2563EB" }}>fait venir les clients.</span></>
            }
          </h1>
          <p style={{ fontSize:14, color:"rgba(23,23,23,0.7)", lineHeight:1.7, maxWidth:380, marginBottom:36 }}>
            {form.type==="creator"
              ? "Rejoignez les créateurs qui développent leur activité localement, sans prospecter, avec un paiement sécurisé."
              : "Rejoignez les commerçants qui boostent leur présence en ligne avec des créateurs talentueux près de chez eux."
            }
          </p>

          <div style={{ display:"flex", flexDirection:"column", gap:18 }}>
            {benefits.map(([icon,title,desc]) => (
              <div key={title} style={{ display:"flex", gap:14, alignItems:"flex-start" }}>
                <div style={{ width:40, height:40, borderRadius:11, background:"rgba(37,99,235,0.12)", border:"1px solid rgba(37,99,235,0.22)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                  <i className={`ti ${icon}`} style={{ fontSize:18, color:"#2563EB" }} />
                </div>
                <div>
                  <div style={{ fontSize:14, fontWeight:700, marginBottom:2 }}>{title}</div>
                  <div style={{ fontSize:12, color:"rgba(23,23,23,0.652)", lineHeight:1.5 }}>{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ position:"relative", zIndex:2, display:"flex", alignItems:"center", gap:10, fontSize:12, color:"rgba(23,23,23,0.61)", marginTop:36 }}>
          <i className="ti ti-shield-check" style={{ fontSize:16, color:"#898989" }} />
          Inscription gratuite · Sans carte bancaire · Sans engagement
        </div>
      </div>

      {/* ── PANNEAU DROIT — formulaire ── */}
      <div style={{ display:"flex", alignItems:"center", justifyContent:"center", padding:"40px" }}>
        <div style={{ width:"100%", maxWidth:400 }}>
          {/* Toggle */}
          <div style={{ display:"flex", background:"rgba(23,23,23,0.07)", borderRadius:12, padding:4, marginBottom:28, gap:4 }}>
            {[["signup","Inscription"],["login","Connexion"]].map(([m,l])=>(
              <button key={m} onClick={()=>{setMode(m);setStep(1);setError("");}} style={{ flex:1, padding:"10px", borderRadius:9, fontSize:13, fontWeight:600, cursor:"pointer", fontFamily:"Inter,sans-serif", background:mode===m?"#2563EB":"transparent", color:mode===m?"#fff":"rgba(23,23,23,0.67)", border:"none", transition:"all .2s" }}>{l}</button>
            ))}
          </div>

          {/* LOGIN */}
          {mode==="login" && <>
            <h2 style={{ fontSize:24, fontWeight:900, marginBottom:6, letterSpacing:"-.5px" }}>Content de te revoir 👋</h2>
            <p style={{ fontSize:13, color:"rgba(23,23,23,0.64)", marginBottom:28 }}>Connecte-toi pour accéder à ton espace.</p>
            <Input label="Email" type="email" value={form.email} onChange={v=>set("email",v)} placeholder="ton@email.com"/>
            <Input label="Mot de passe" type="password" value={form.password} onChange={v=>set("password",v)} placeholder="••••••••"/>
            <div style={{ textAlign:"right", marginTop:-6, marginBottom:18 }}>
              <span style={{ fontSize:11, color:"#2563EB", cursor:"pointer" }}>Mot de passe oublié ?</span>
            </div>
            {error && <div style={{ background:"rgba(111,111,111,0.1)", border:"1px solid rgba(111,111,111,0.3)", borderRadius:8, padding:"10px 14px", fontSize:12, color:"#979797", marginBottom:16 }}>{error}</div>}
            <button onClick={handleLogin} disabled={loading} style={{ width:"100%", background:"#2563EB", color:"#fff", border:"none", padding:14, borderRadius:12, fontSize:14, fontWeight:700, cursor:"pointer", fontFamily:"Inter,sans-serif" }}>
              {loading?"Connexion...":"Se connecter →"}
            </button>
          </>}

          {/* SIGNUP STEP 1 */}
          {mode==="signup" && step===1 && <>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:8 }}>
              <h2 style={{ fontSize:24, fontWeight:900, letterSpacing:"-.5px" }}>Créez votre compte</h2>
              <StepDot n={1}/>
            </div>
            <p style={{ fontSize:13, color:"rgba(23,23,23,0.64)", marginBottom:26 }}>C'est gratuit, et ça prend 30 secondes.</p>
            <Input label="Email" type="email" value={form.email} onChange={v=>set("email",v)} placeholder="ton@email.com"/>
            <Input label="Mot de passe" type="password" value={form.password} onChange={v=>set("password",v)} placeholder="6 caractères minimum"/>
            <Input label="Confirmer le mot de passe" type="password" value={form.confirmPassword} onChange={v=>set("confirmPassword",v)} placeholder="••••••••"/>
            {error && <div style={{ background:"rgba(111,111,111,0.1)", border:"1px solid rgba(111,111,111,0.3)", borderRadius:8, padding:"10px 14px", fontSize:12, color:"#979797", marginBottom:16 }}>{error}</div>}
            <button onClick={handleStep1} style={{ width:"100%", background:"#2563EB", color:"#fff", border:"none", padding:14, borderRadius:12, fontSize:14, fontWeight:700, cursor:"pointer", fontFamily:"Inter,sans-serif" }}>Continuer →</button>
          </>}

          {/* SIGNUP STEP 2 */}
          {mode==="signup" && step===2 && <>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:8 }}>
              <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                <button onClick={()=>setStep(1)} style={{ background:"rgba(23,23,23,0.08)", border:"none", borderRadius:"50%", width:28, height:28, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", color:"#171717" }}>←</button>
                <h2 style={{ fontSize:22, fontWeight:900, letterSpacing:"-.5px" }}>Parlez-nous de vous</h2>
              </div>
              <StepDot n={2}/>
            </div>
            <p style={{ fontSize:13, color:"rgba(23,23,23,0.64)", marginBottom:24 }}>Pour personnaliser votre expérience.</p>
            <Input label="Prénom / Nom" value={form.name} onChange={v=>set("name",v)} placeholder="Ex: Léo Dupont"/>
            <Input label="Votre ville" value={form.city} onChange={v=>set("city",v)} placeholder="Ex: Nantes"/>
            <div style={{ marginBottom:22 }}>
              <div style={{ fontSize:10, color:"rgba(23,23,23,0.67)", marginBottom:10, textTransform:"uppercase", letterSpacing:.5 }}>Je suis</div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
                {[["creator","🎬","Créateur","Je crée du contenu"],["merchant","🏪","Commerçant","Je cherche du contenu"]].map(([k,emoji,label,desc])=>(
                  <div key={k} onClick={()=>set("type",k)} style={{ padding:"16px 12px", borderRadius:13, cursor:"pointer", textAlign:"center", background:form.type===k?"rgba(37,99,235,0.1)":"rgba(23,23,23,0.06)", border:form.type===k?"1.5px solid #2563EB":"1.5px solid rgba(23,23,23,0.1)", transition:"all .2s" }}>
                    <div style={{ fontSize:26, marginBottom:8 }}>{emoji}</div>
                    <div style={{ fontSize:14, fontWeight:700, marginBottom:3 }}>{label}</div>
                    <div style={{ fontSize:10, color:"rgba(23,23,23,0.64)" }}>{desc}</div>
                  </div>
                ))}
              </div>
            </div>
            {error && <div style={{ background:"rgba(111,111,111,0.1)", border:"1px solid rgba(111,111,111,0.3)", borderRadius:8, padding:"10px 14px", fontSize:12, color:"#979797", marginBottom:16 }}>{error}</div>}
            <button onClick={handleStep2} style={{ width:"100%", background:"#2563EB", color:"#fff", border:"none", padding:14, borderRadius:12, fontSize:14, fontWeight:700, cursor:"pointer", fontFamily:"Inter,sans-serif" }}>Continuer →</button>
          </>}

          {/* SIGNUP STEP 3 */}
          {mode==="signup" && step===3 && <>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:8 }}>
              <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                <button onClick={()=>setStep(2)} style={{ background:"rgba(23,23,23,0.08)", border:"none", borderRadius:"50%", width:28, height:28, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", color:"#171717" }}>←</button>
                <h2 style={{ fontSize:22, fontWeight:900, letterSpacing:"-.5px" }}>{form.type==="creator"?"Votre spécialité":"Votre commerce"}</h2>
              </div>
              <StepDot n={3}/>
            </div>
            <p style={{ fontSize:13, color:"rgba(23,23,23,0.64)", marginBottom:22 }}>Dernière étape avant de commencer !</p>

            {form.type==="creator" ? <>
              <div style={{ fontSize:10, color:"rgba(23,23,23,0.67)", marginBottom:10, textTransform:"uppercase", letterSpacing:.5 }}>Spécialité principale</div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, marginBottom:16 }}>
                {[["🎬","Vidéaste"],["📸","Photographe"],["✂️","Monteur"],["🚁","Drone"],["📱","UGC Creator"],["🎨","Motion Design"]].map(([emoji,label])=>(
                  <div key={label} onClick={()=>set("specialty",label)} style={{ padding:"10px 12px", borderRadius:10, cursor:"pointer", display:"flex", alignItems:"center", gap:8, background:form.specialty===label?"rgba(37,99,235,0.1)":"rgba(23,23,23,0.06)", border:form.specialty===label?"1px solid #2563EB":"1px solid rgba(23,23,23,0.1)", fontSize:12, fontWeight:500 }}>
                    <span style={{ fontSize:15 }}>{emoji}</span>{label}
                    {form.specialty===label && <i className="ti ti-check" style={{ marginLeft:"auto", color:"#2563EB", fontSize:13 }} />}
                  </div>
                ))}
              </div>
            </> : <>
              <div style={{ fontSize:10, color:"rgba(23,23,23,0.67)", marginBottom:10, textTransform:"uppercase", letterSpacing:.5 }}>Type de commerce</div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, marginBottom:16 }}>
                {[["🍽️","Restaurant"],["☕","Café / Bar"],["👗","Boutique"],["💪","Sport"],["🏨","Hôtel"],["💇","Beauté"]].map(([emoji,label])=>(
                  <div key={label} onClick={()=>set("commerceType",label)} style={{ padding:"10px 12px", borderRadius:10, cursor:"pointer", display:"flex", alignItems:"center", gap:8, background:form.commerceType===label?"rgba(37,99,235,0.1)":"rgba(23,23,23,0.06)", border:form.commerceType===label?"1px solid #2563EB":"1px solid rgba(23,23,23,0.1)", fontSize:12, fontWeight:500 }}>
                    <span style={{ fontSize:15 }}>{emoji}</span>{label}
                    {form.commerceType===label && <i className="ti ti-check" style={{ marginLeft:"auto", color:"#2563EB", fontSize:13 }} />}
                  </div>
                ))}
              </div>
            </>}

            {error && <div style={{ background:"rgba(111,111,111,0.1)", border:"1px solid rgba(111,111,111,0.3)", borderRadius:8, padding:"10px 14px", fontSize:12, color:"#979797", marginBottom:16 }}>{error}</div>}
            <button onClick={handleStep3} disabled={loading} style={{ width:"100%", background:"#2563EB", color:"#fff", border:"none", padding:14, borderRadius:12, fontSize:14, fontWeight:700, cursor:"pointer", fontFamily:"Inter,sans-serif", opacity:loading?.7:1 }}>
              {loading?"Création...":"Créer mon compte 🚀"}
            </button>
          </>}

          {mode==="signup" && (
            <div style={{ textAlign:"center", fontSize:10, color:"rgba(23,23,23,0.55)", marginTop:16, lineHeight:1.6 }}>
              En t'inscrivant tu acceptes nos <span style={{ color:"#2563EB", cursor:"pointer" }}>CGU</span> et notre <span style={{ color:"#2563EB", cursor:"pointer" }}>politique de confidentialité</span>.
            </div>
          )}

          <div style={{ textAlign:"center", marginTop:20 }}>
            <span onClick={onBack} style={{ fontSize:12, color:"rgba(23,23,23,0.58)", cursor:"pointer" }}>← Retour à l'accueil</span>
          </div>
        </div>
      </div>
    </div>
  );
}
