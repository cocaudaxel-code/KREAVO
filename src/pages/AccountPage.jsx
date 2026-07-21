import { useState, useRef, useEffect, useCallback } from "react";
import { TabBar } from "../components/shared";
import { upsertCreator, upsertMerchant, updateUser, uploadPhoto, getPortfolio, deletePhoto } from "../lib/supabase";

function Field({ label, value, onChange, placeholder, textarea, editing }) {
  return (
    <div style={{ marginBottom:16 }}>
      <div style={{ fontSize:10, color:"rgba(23,23,23,0.64)", marginBottom:6, textTransform:"uppercase", letterSpacing:.5 }}>{label}</div>
      {editing ? (
        textarea
          ? <textarea value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder} rows={3}
              style={{ width:"100%", background:"rgba(23,23,23,0.08)", border:"1px solid rgba(37,99,235,0.3)", borderRadius:8, padding:"9px 12px", fontSize:13, color:"#171717", outline:"none", fontFamily:"Inter,sans-serif", resize:"vertical", lineHeight:1.6 }} />
          : <input value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder}
              style={{ width:"100%", background:"rgba(23,23,23,0.08)", border:"1px solid rgba(37,99,235,0.3)", borderRadius:8, padding:"9px 12px", fontSize:13, color:"#171717", outline:"none", fontFamily:"Inter,sans-serif" }} />
      ) : (
        <div style={{ fontSize:13, color:value?"rgba(23,23,23,0.88)":"rgba(23,23,23,0.55)", padding:"9px 0", borderBottom:"1px solid rgba(23,23,23,0.08)" }}>{value || placeholder}</div>
      )}
    </div>
  );
}

export default function AccountPage({ setPage, showToast, session, onLogout }) {
  const [accountType, setAccountType] = useState("creator");
  const [tab, setTab]       = useState("Profil");
  const [editing, setEditing] = useState(false);
  const [saving, setSaving]   = useState(false);
  const [newTag, setNewTag]   = useState("");
  const [photos, setPhotos]   = useState([]);
  const [uploading, setUploading] = useState(false);
  const fileRef    = useRef(null);
  const photoRef   = useRef(null);

  const [creator, setCreator] = useState({
    name: "", role: "", city: "", bio: "", price: "", delivery: "",
    email: session?.user?.email || "", phone: "", tags: [],
  });

  const [merchant, setMerchant] = useState({
    name: "", type: "", city: "", address: "", bio: "",
    email: session?.user?.email || "", phone: "", instagram: "", website: "", budget: "", tags: [],
  });

  // Charger le portfolio au démarrage
  useEffect(() => {
    if (session?.user?.id && accountType === "creator") {
      getPortfolio(session.user.id).then(setPhotos).catch(()=>{});
    }
  }, [session, accountType]);

  // Détecter le type depuis la session
  useEffect(() => {
    if (session?.user?.user_metadata?.type) {
      setAccountType(session.user.user_metadata.type === "merchant" ? "merchant" : "creator");
    }
    if (session?.user?.user_metadata?.name) {
      const name = session.user.user_metadata.name;
      const city = session.user.user_metadata.city || "";
      setCreator(p => ({ ...p, name, city }));
      setMerchant(p => ({ ...p, name, city }));
    }
  }, [session]);

  const save = async () => {
    if (!session?.token) { showToast("Connecte-toi d'abord ❗"); return; }
    setSaving(true);
    try {
      if (accountType === "creator") {
        await upsertCreator({
          user_id: session.user.id,
          name: creator.name,
          role: creator.role,
          city: creator.city,
          bio: creator.bio,
          price: creator.price,
          delivery: creator.delivery,
          tags: creator.tags.join(","),
          rating: 0,
        }, session.token);
        await updateUser(session.user.id, { name: creator.name, city: creator.city }, session.token);
      } else {
        await upsertMerchant({
          user_id: session.user.id,
          name: merchant.name,
          type: merchant.type,
          city: merchant.city,
          address: merchant.address,
          bio: merchant.bio,
          email: merchant.email,
          phone: merchant.phone,
          instagram: merchant.instagram,
          website: merchant.website,
          budget: merchant.budget,
        }, session.token);
      }
      showToast("Profil enregistré ✅");
      setEditing(false);
    } catch(e) {
      showToast("Erreur : " + e.message);
    }
    setSaving(false);
  };

  // Upload photo portfolio
  const handlePhotoUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (!files.length || !session?.token) return;
    setUploading(true);
    let uploaded = 0;
    for (const file of files) {
      try {
        if (file.size > 5 * 1024 * 1024) { showToast(`${file.name} trop lourd (max 5Mo)`); continue; }
        const url = await uploadPhoto(file, session.user.id, session.token);
        setPhotos(prev => [...prev, { url, name: file.name, created_at: new Date().toISOString() }]);
        uploaded++;
      } catch(err) {
        showToast("Erreur upload : " + err.message);
      }
    }
    if (uploaded > 0) showToast(`${uploaded} photo${uploaded>1?"s":""} ajoutée${uploaded>1?"s":""} ✅`);
    setUploading(false);
    e.target.value = "";
  };

  const handleDeletePhoto = async (photo) => {
    if (!session?.token) return;
    try {
      await deletePhoto(session.user.id, photo.name, session.token);
      setPhotos(prev => prev.filter(p => p.name !== photo.name));
      showToast("Photo supprimée");
    } catch { showToast("Erreur suppression"); }
  };

  const removeTag = (t) => {
    if (accountType==="creator") setCreator(p=>({...p,tags:p.tags.filter(x=>x!==t)}));
    else setMerchant(p=>({...p,tags:p.tags.filter(x=>x!==t)}));
  };
  const addTag = () => {
    if (!newTag.trim()) return;
    if (accountType==="creator") setCreator(p=>({...p,tags:[...p.tags,newTag.trim()]}));
    else setMerchant(p=>({...p,tags:[...p.tags,newTag.trim()]}));
    setNewTag("");
  };

  const data = accountType==="creator" ? creator : merchant;

  return (
    <div style={{ background:"#f5f5f5", minHeight:"100vh" }}>
      <div style={{ padding:"10px 28px", borderBottom:"1px solid rgba(23,23,23,0.09)", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
        <button className="btn-s" style={{ fontSize:11 }} onClick={()=>setPage("hero")}>
          <i className="ti ti-arrow-left" style={{ fontSize:12 }} /> Accueil
        </button>
        <div style={{ fontSize:14, fontWeight:700 }}>Mon compte</div>
        <button className="btn-p" onClick={onLogout}>
          <i className="ti ti-logout" style={{ fontSize:13 }} /> Déconnexion
        </button>
      </div>

      {/* Type toggle */}
      <div style={{ padding:"16px 28px", borderBottom:"1px solid rgba(23,23,23,0.09)", display:"flex", alignItems:"center", gap:12 }}>
        <div style={{ fontSize:12, color:"rgba(23,23,23,0.64)", marginRight:4 }}>Je suis :</div>
        {[["creator","🎬 Créateur"],["merchant","🏪 Commerçant"]].map(([k,l])=>(
          <button key={k} onClick={()=>{ setAccountType(k); setTab("Profil"); setEditing(false); }} style={{
            padding:"8px 18px", borderRadius:50, fontSize:12, fontWeight:600, cursor:"pointer", fontFamily:"Inter,sans-serif",
            background:accountType===k?"#2563EB":"rgba(23,23,23,0.08)",
            color:accountType===k?"#fff":"rgba(23,23,23,0.7)",
            border:accountType===k?"1px solid #2563EB":"1px solid rgba(23,23,23,0.12)",
          }}>{l}</button>
        ))}
      </div>

      {/* Header */}
      <div style={{ padding:"24px 28px 0", display:"flex", alignItems:"flex-start", gap:20, flexWrap:"wrap" }}>
        <div style={{ position:"relative", flexShrink:0 }}>
          <div style={{ width:80, height:80, borderRadius:accountType==="creator"?"50%":16, background:"linear-gradient(135deg,#191919,#0b0b0b)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:26, fontWeight:900, color:"#2563EB", border:"2px solid rgba(37,99,235,0.3)", cursor:"pointer", overflow:"hidden" }}
            onClick={()=>fileRef.current?.click()}>
            {accountType==="creator" ? (creator.name?creator.name[0].toUpperCase():"?") : "🍽️"}
          </div>
          <div onClick={()=>fileRef.current?.click()} style={{ position:"absolute", bottom:-4, right:-4, width:24, height:24, borderRadius:"50%", background:"#2563EB", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}>
            <i className="ti ti-camera" style={{ fontSize:12, color:"#fff" }} />
          </div>
          <input ref={fileRef} type="file" accept="image/*" style={{ display:"none" }} onChange={()=>showToast("Photo de profil bientôt disponible 📷")} />
        </div>

        <div style={{ flex:1 }}>
          <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:4 }}>
            <div style={{ fontSize:22, fontWeight:900 }}>{data.name || "Mon profil"}</div>
            <div style={{ background:"rgba(37,99,235,0.12)", border:"1px solid rgba(37,99,235,0.3)", borderRadius:20, padding:"3px 9px", fontSize:10, fontWeight:600, color:"#2563EB" }}>
              {accountType==="creator" ? "✓ Créateur":"✓ Commerçant"}
            </div>
          </div>
          <div style={{ fontSize:13, color:"#2563EB", marginBottom:4 }}>{accountType==="creator"?(creator.role||"Ajoute ta spécialité"):(merchant.type||"Ajoute ton type de commerce")}</div>
          <div style={{ fontSize:12, color:"rgba(23,23,23,0.64)", display:"flex", alignItems:"center", gap:5, marginBottom:4 }}>
            <i className="ti ti-map-pin" style={{ fontSize:11, color:"#2563EB" }} />{data.city||"Ajoute ta ville"}
          </div>
          {session?.user?.email && <div style={{ fontSize:11, color:"rgba(23,23,23,0.58)" }}><i className="ti ti-mail" style={{ fontSize:10 }} /> {session.user.email}</div>}
        </div>

        <div style={{ display:"flex", gap:8 }}>
          {editing
            ? <>
                <button className="btn-s" onClick={()=>setEditing(false)} style={{ fontSize:11 }}>Annuler</button>
                <button className="btn-p" onClick={save} disabled={saving}>
                  <i className="ti ti-check" style={{ fontSize:13 }} /> {saving?"Enregistrement...":"Enregistrer"}
                </button>
              </>
            : <button className="btn-s" onClick={()=>setEditing(true)}>
                <i className="ti ti-pencil" style={{ fontSize:13 }} /> Modifier
              </button>
          }
        </div>
      </div>

      {/* Stats */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", margin:"20px 28px 0", background:"#FFFFFF", borderRadius:14, border:"1px solid rgba(23,23,23,0.1)", overflow:"hidden" }}>
        {(accountType==="creator"
          ? [["0","Projets"],["0","Avis"],["—","Note"],[photos.length+" photos","Portfolio"]]
          : [["0","Projets"],["0","Avis"],["—","Note"],["Actif","Statut"]]
        ).map(([n,l],i)=>(
          <div key={l} style={{ padding:"14px", textAlign:"center", borderRight:i<3?"1px solid rgba(23,23,23,0.09)":"none" }}>
            <div style={{ fontSize:18, fontWeight:800, color:"#2563EB" }}>{n}</div>
            <div style={{ fontSize:9, color:"rgba(23,23,23,0.61)", marginTop:2 }}>{l}</div>
          </div>
        ))}
      </div>

      <TabBar
        tabs={accountType==="creator" ? ["Profil","Portfolio","Disponibilité"] : ["Profil","Mes projets","Statistiques"]}
        active={tab} setActive={setTab}
      />

      {/* PROFIL CRÉATEUR */}
      {tab==="Profil" && accountType==="creator" && (
        <div style={{ padding:"24px 28px", display:"grid", gridTemplateColumns:"1fr 1fr", gap:24 }}>
          <div>
            <div style={{ fontSize:11, fontWeight:700, marginBottom:16, color:"rgba(23,23,23,0.76)", textTransform:"uppercase", letterSpacing:.5 }}>Informations personnelles</div>
            <Field label="Nom complet" value={creator.name} onChange={v=>setCreator(p=>({...p,name:v}))} placeholder="Ton nom" editing={editing}/>
            <Field label="Spécialité" value={creator.role} onChange={v=>setCreator(p=>({...p,role:v}))} placeholder="Ex: Vidéaste · Monteur" editing={editing}/>
            <Field label="Ville" value={creator.city} onChange={v=>setCreator(p=>({...p,city:v}))} placeholder="Ex: Lyon" editing={editing}/>
            <Field label="Email" value={creator.email} onChange={v=>setCreator(p=>({...p,email:v}))} placeholder="ton@email.com" editing={editing}/>
            <Field label="Téléphone" value={creator.phone} onChange={v=>setCreator(p=>({...p,phone:v}))} placeholder="06 XX XX XX XX" editing={editing}/>
          </div>
          <div>
            <div style={{ fontSize:11, fontWeight:700, marginBottom:16, color:"rgba(23,23,23,0.76)", textTransform:"uppercase", letterSpacing:.5 }}>Profil public</div>
            <Field label="Bio" value={creator.bio} onChange={v=>setCreator(p=>({...p,bio:v}))} placeholder="Décris ton activité..." textarea editing={editing}/>
            <Field label="Tarif (€/projet)" value={creator.price} onChange={v=>setCreator(p=>({...p,price:v}))} placeholder="Ex: 450" editing={editing}/>
            <Field label="Délai de livraison" value={creator.delivery} onChange={v=>setCreator(p=>({...p,delivery:v}))} placeholder="Ex: 5-7 jours" editing={editing}/>
            <div style={{ marginBottom:16 }}>
              <div style={{ fontSize:10, color:"rgba(23,23,23,0.64)", marginBottom:8, textTransform:"uppercase", letterSpacing:.5 }}>Compétences & outils</div>
              <div style={{ display:"flex", gap:6, flexWrap:"wrap", marginBottom:8 }}>
                {creator.tags.map(t=>(
                  <div key={t} style={{ display:"flex", alignItems:"center", gap:5, padding:"4px 10px", borderRadius:20, background:"rgba(37,99,235,0.1)", border:"1px solid rgba(37,99,235,0.25)", fontSize:11, color:"#2563EB" }}>
                    {t}{editing&&<span onClick={()=>removeTag(t)} style={{ cursor:"pointer", opacity:.7, fontSize:12 }}>✕</span>}
                  </div>
                ))}
                {creator.tags.length===0&&!editing&&<div style={{ fontSize:12, color:"rgba(23,23,23,0.55)" }}>Aucune compétence ajoutée</div>}
              </div>
              {editing&&(
                <div style={{ display:"flex", gap:6 }}>
                  <input value={newTag} onChange={e=>setNewTag(e.target.value)} onKeyDown={e=>e.key==="Enter"&&addTag()} placeholder="Ajouter une compétence..."
                    style={{ flex:1, background:"rgba(23,23,23,0.08)", border:"1px solid rgba(23,23,23,0.12)", borderRadius:8, padding:"7px 10px", fontSize:12, color:"#171717", outline:"none", fontFamily:"Inter,sans-serif" }}/>
                  <button onClick={addTag} style={{ background:"#2563EB", border:"none", borderRadius:8, padding:"7px 12px", color:"#fff", cursor:"pointer", fontSize:12 }}>+</button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* PROFIL COMMERÇANT */}
      {tab==="Profil" && accountType==="merchant" && (
        <div style={{ padding:"24px 28px", display:"grid", gridTemplateColumns:"1fr 1fr", gap:24 }}>
          <div>
            <div style={{ fontSize:11, fontWeight:700, marginBottom:16, color:"rgba(23,23,23,0.76)", textTransform:"uppercase", letterSpacing:.5 }}>Informations commerce</div>
            <Field label="Nom du commerce" value={merchant.name} onChange={v=>setMerchant(p=>({...p,name:v}))} placeholder="Nom" editing={editing}/>
            <Field label="Type" value={merchant.type} onChange={v=>setMerchant(p=>({...p,type:v}))} placeholder="Ex: Restaurant" editing={editing}/>
            <Field label="Ville" value={merchant.city} onChange={v=>setMerchant(p=>({...p,city:v}))} placeholder="Ville" editing={editing}/>
            <Field label="Adresse" value={merchant.address} onChange={v=>setMerchant(p=>({...p,address:v}))} placeholder="Adresse complète" editing={editing}/>
            <Field label="Email" value={merchant.email} onChange={v=>setMerchant(p=>({...p,email:v}))} placeholder="contact@votrecommerce.fr" editing={editing}/>
            <Field label="Téléphone" value={merchant.phone} onChange={v=>setMerchant(p=>({...p,phone:v}))} placeholder="0X XX XX XX XX" editing={editing}/>
          </div>
          <div>
            <div style={{ fontSize:11, fontWeight:700, marginBottom:16, color:"rgba(23,23,23,0.76)", textTransform:"uppercase", letterSpacing:.5 }}>Profil public & réseaux</div>
            <Field label="Description" value={merchant.bio} onChange={v=>setMerchant(p=>({...p,bio:v}))} placeholder="Décrivez votre commerce..." textarea editing={editing}/>
            <Field label="Instagram" value={merchant.instagram} onChange={v=>setMerchant(p=>({...p,instagram:v}))} placeholder="@votrecommerce" editing={editing}/>
            <Field label="Site web" value={merchant.website} onChange={v=>setMerchant(p=>({...p,website:v}))} placeholder="www.votresite.fr" editing={editing}/>
            <Field label="Budget moyen / projet (€)" value={merchant.budget} onChange={v=>setMerchant(p=>({...p,budget:v}))} placeholder="Ex: 500-1000" editing={editing}/>
          </div>
        </div>
      )}

      {/* PORTFOLIO */}
      {tab==="Portfolio" && accountType==="creator" && (
        <div style={{ padding:"24px 28px" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:18 }}>
            <div>
              <div style={{ fontSize:15, fontWeight:800, marginBottom:4 }}>Mes réalisations</div>
              <div style={{ fontSize:12, color:"rgba(23,23,23,0.64)" }}>{photos.length} photo{photos.length!==1?"s":""} · Max 5Mo par fichier · JPG, PNG, WebP</div>
            </div>
            <button onClick={()=>photoRef.current?.click()} disabled={uploading} className="btn-p" style={{ fontSize:12, padding:"9px 18px", opacity:uploading?.6:1 }}>
              <i className={`ti ti-${uploading?"loader":"plus"}`} style={{ fontSize:13 }} />
              {uploading ? "Upload en cours..." : "Ajouter des photos"}
            </button>
            <input ref={photoRef} type="file" accept="image/*" multiple style={{ display:"none" }} onChange={handlePhotoUpload} />
          </div>

          {photos.length === 0 ? (
            <div onClick={()=>photoRef.current?.click()}
              style={{ borderRadius:14, border:"2px dashed rgba(23,23,23,0.14)", padding:"60px 20px", display:"flex", flexDirection:"column", alignItems:"center", gap:12, cursor:"pointer", transition:"border-color .2s" }}
              onMouseEnter={e=>e.currentTarget.style.borderColor="rgba(37,99,235,0.4)"}
              onMouseLeave={e=>e.currentTarget.style.borderColor="rgba(23,23,23,0.14)"}
            >
              <i className="ti ti-photo-plus" style={{ fontSize:40, color:"rgba(37,99,235,0.5)" }} />
              <div style={{ fontSize:14, fontWeight:600 }}>Ajoute tes premières réalisations</div>
              <div style={{ fontSize:12, color:"rgba(23,23,23,0.61)", textAlign:"center", maxWidth:300 }}>
                Photos, captures de projets — montre ton travail aux commerçants. JPG, PNG, WebP · Max 5Mo
              </div>
              <button className="btn-p" style={{ fontSize:12, marginTop:4 }}>Choisir des photos</button>
            </div>
          ) : (
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(160px,1fr))", gap:12 }}>
              {photos.map((p,i)=>(
                <div key={i} style={{ borderRadius:12, overflow:"hidden", position:"relative", aspectRatio:"4/3", border:"1px solid rgba(23,23,23,0.1)", background:"#FFFFFF" }}
                  onMouseEnter={e=>{ const b=e.currentTarget.querySelector(".del-btn"); if(b) b.style.opacity="1"; }}
                  onMouseLeave={e=>{ const b=e.currentTarget.querySelector(".del-btn"); if(b) b.style.opacity="0"; }}
                >
                  <img src={p.url} alt={p.name} style={{ width:"100%", height:"100%", objectFit:"cover" }} />
                  <button className="del-btn" onClick={()=>handleDeletePhoto(p)}
                    style={{ position:"absolute", top:8, right:8, background:"rgba(0,0,0,0.75)", border:"none", borderRadius:"50%", width:28, height:28, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", opacity:0, transition:"opacity .2s", color:"#fff", fontSize:14 }}>✕</button>
                </div>
              ))}
              {/* Ajouter plus */}
              <div onClick={()=>photoRef.current?.click()}
                style={{ borderRadius:12, border:"2px dashed rgba(23,23,23,0.12)", aspectRatio:"4/3", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:6, cursor:"pointer", transition:"border-color .2s" }}
                onMouseEnter={e=>e.currentTarget.style.borderColor="rgba(37,99,235,0.4)"}
                onMouseLeave={e=>e.currentTarget.style.borderColor="rgba(23,23,23,0.12)"}
              >
                <i className="ti ti-plus" style={{ fontSize:22, color:"#2563EB" }} />
                <div style={{ fontSize:11, color:"rgba(23,23,23,0.58)" }}>Ajouter</div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* DISPONIBILITÉ */}
      {tab==="Disponibilité" && accountType==="creator" && (
        <div style={{ padding:"24px 28px" }}>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20 }}>
            <div style={{ background:"#FFFFFF", border:"1px solid rgba(23,23,23,0.1)", borderRadius:14, padding:20 }}>
              <div style={{ fontSize:13, fontWeight:700, marginBottom:16 }}>Statut actuel</div>
              {[["Disponible","Prêt pour de nouveaux projets","#898989"],["Occupé","Projets en cours uniquement","#adadad"],["Indisponible","Pas de nouveaux projets","#777777"]].map(([s,d,c],i)=>(
                <div key={s} onClick={()=>showToast("Statut : "+s)} style={{ display:"flex", alignItems:"center", gap:10, padding:"10px 14px", borderRadius:10, marginBottom:8, cursor:"pointer", border:"1px solid rgba(23,23,23,0.09)", background:i===0?"rgba(137,137,137,0.07)":"transparent" }}>
                  <div style={{ width:10, height:10, borderRadius:"50%", background:c, flexShrink:0 }} />
                  <div><div style={{ fontSize:12, fontWeight:600 }}>{s}</div><div style={{ fontSize:10, color:"rgba(23,23,23,0.64)" }}>{d}</div></div>
                  {i===0&&<i className="ti ti-check" style={{ marginLeft:"auto", color:"#898989", fontSize:14 }} />}
                </div>
              ))}
            </div>
            <div style={{ background:"#FFFFFF", border:"1px solid rgba(23,23,23,0.1)", borderRadius:14, padding:20 }}>
              <div style={{ fontSize:13, fontWeight:700, marginBottom:16 }}>Zone d'intervention</div>
              <div style={{ fontSize:12, color:"rgba(23,23,23,0.67)", lineHeight:2 }}>
                {creator.city?`📍 ${creator.city} & région`:"Ajoute ta ville dans le profil"}<br/>
                🚄 Déplacements sur devis
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MES PROJETS */}
      {tab==="Mes projets" && accountType==="merchant" && (
        <div style={{ padding:"24px 28px" }}>
          <div style={{ padding:"60px 20px", textAlign:"center", color:"rgba(23,23,23,0.58)" }}>
            <i className="ti ti-briefcase" style={{ fontSize:32, color:"rgba(37,99,235,0.3)", display:"block", marginBottom:12 }} />
            <div style={{ fontSize:13, fontWeight:600, marginBottom:6 }}>Aucun projet pour l'instant</div>
            <div style={{ fontSize:11, marginBottom:16 }}>Trouve un créateur et lance ton premier projet</div>
            <button className="btn-p" style={{ fontSize:12 }} onClick={()=>setPage("creators")}>Trouver un créateur →</button>
          </div>
        </div>
      )}

      {/* STATISTIQUES */}
      {tab==="Statistiques" && accountType==="merchant" && (
        <div style={{ padding:"24px 28px" }}>
          <div style={{ padding:"60px 20px", textAlign:"center", color:"rgba(23,23,23,0.58)" }}>
            <i className="ti ti-chart-bar" style={{ fontSize:32, color:"rgba(37,99,235,0.3)", display:"block", marginBottom:12 }} />
            <div style={{ fontSize:13, fontWeight:600, marginBottom:6 }}>Les stats arrivent bientôt</div>
            <div style={{ fontSize:11 }}>Lance tes premiers projets pour voir l'impact</div>
          </div>
        </div>
      )}
    </div>
  );
}
