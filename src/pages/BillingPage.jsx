import { useState, useMemo } from "react";

const COMMISSION = 0.05; // 5% Kreavo
const BLUE = "#2563EB";

const euro = (n) => (Math.round(n * 100) / 100).toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";

function Field({ label, value, onChange, placeholder, type = "text", small }) {
  return (
    <div style={{ marginBottom: 12 }}>
      <div style={{ fontSize: 10, color: "rgba(23,23,23,0.5)", marginBottom: 5, textTransform: "uppercase", letterSpacing: 0.5 }}>{label}</div>
      <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
        style={{ width: "100%", background: "#fff", border: "1px solid rgba(23,23,23,0.14)", borderRadius: 9, padding: small ? "8px 11px" : "10px 13px", fontSize: 13, color: "#171717", outline: "none", fontFamily: "Inter,sans-serif" }}
        onFocus={e => e.target.style.borderColor = BLUE}
        onBlur={e => e.target.style.borderColor = "rgba(23,23,23,0.14)"} />
    </div>
  );
}

export default function BillingPage({ setPage, showToast, session }) {
  const [docType, setDocType] = useState("devis"); // devis | facture
  const today = new Date().toLocaleDateString("fr-FR");
  const ref = useMemo(() => Date.now().toString().slice(-5), []);

  const [creator, setCreator] = useState({ name: session?.user?.user_metadata?.name || "", email: session?.user?.email || "", siret: "", address: "" });
  const [client, setClient] = useState({ name: "", address: "", email: "" });
  const [project, setProject] = useState("");
  const [items, setItems] = useState([{ desc: "Prestation vidéo — Reel Instagram", qty: 1, price: 350 }]);
  const [tvaOn, setTvaOn] = useState(false);
  const [tvaRate, setTvaRate] = useState(20);
  const [paid, setPaid] = useState(false);

  const setItem = (i, k, v) => setItems(items.map((it, j) => j === i ? { ...it, [k]: k === "desc" ? v : (parseFloat(v) || 0) } : it));
  const addItem = () => setItems([...items, { desc: "", qty: 1, price: 0 }]);
  const delItem = (i) => setItems(items.filter((_, j) => j !== i));

  const subtotal = items.reduce((s, it) => s + it.qty * it.price, 0);
  const tva = tvaOn ? subtotal * tvaRate / 100 : 0;
  const totalTTC = subtotal + tva;
  const commission = subtotal * COMMISSION;
  const netCreator = subtotal - commission;

  const isFacture = docType === "facture";
  const docNumber = (isFacture ? "FA-" : "DV-") + new Date().getFullYear() + "-" + ref;

  const print = () => {
    showToast("Choisis « Enregistrer en PDF » dans la fenêtre d'impression 📄");
    setTimeout(() => window.print(), 300);
  };

  // Accès réservé aux créateurs
  const isCreator = session?.user?.user_metadata?.type === "creator";
  if (!isCreator) {
    return (
      <div style={{ minHeight: "100vh", background: "#FAFAFA", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
        <div style={{ maxWidth: 440, textAlign: "center", background: "#fff", border: "1px solid rgba(23,23,23,0.1)", borderRadius: 18, padding: "44px 36px", boxShadow: "0 10px 40px rgba(23,23,23,0.06)" }}>
          <div style={{ width: 64, height: 64, borderRadius: 16, background: "rgba(37,99,235,0.1)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
            <i className="ti ti-file-invoice" style={{ fontSize: 30, color: BLUE }} />
          </div>
          <h2 style={{ fontSize: 22, fontWeight: 900, marginBottom: 10, letterSpacing: "-0.5px" }}>Espace réservé aux créateurs</h2>
          <p style={{ fontSize: 14, color: "rgba(23,23,23,0.6)", lineHeight: 1.6, marginBottom: 26 }}>
            Les devis et factures sont réservés aux créateurs Kreavo. Connecte-toi avec un compte créateur pour générer tes documents et être payé en toute sécurité.
          </p>
          <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
            <button onClick={() => setPage("auth")} style={{ background: BLUE, color: "#fff", border: "none", borderRadius: 50, padding: "11px 22px", fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: "Inter,sans-serif" }}>Devenir créateur</button>
            <button onClick={() => setPage("hero")} style={{ background: "transparent", color: "#171717", border: "1px solid rgba(23,23,23,0.15)", borderRadius: 50, padding: "11px 22px", fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "Inter,sans-serif" }}>Retour à l'accueil</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: "#FAFAFA", minHeight: "100vh" }}>
      {/* CSS impression : on n'imprime que le document */}
      <style>{`
        @media print {
          body * { visibility: hidden !important; }
          #kreavo-doc, #kreavo-doc * { visibility: visible !important; }
          #kreavo-doc { position: absolute; left: 0; top: 0; width: 100%; box-shadow: none !important; border: none !important; }
          .no-print { display: none !important; }
        }
      `}</style>

      {/* Barre du haut */}
      <div className="no-print" style={{ padding: "14px 28px", borderBottom: "1px solid rgba(23,23,23,0.08)", display: "flex", justifyContent: "space-between", alignItems: "center", background: "#fff" }}>
        <button onClick={() => setPage("hero")} style={{ background: "transparent", border: "1px solid rgba(23,23,23,0.14)", borderRadius: 50, padding: "8px 16px", fontSize: 12, cursor: "pointer", fontFamily: "Inter,sans-serif", display: "flex", alignItems: "center", gap: 6 }}>
          <i className="ti ti-arrow-left" style={{ fontSize: 13 }} /> Accueil
        </button>
        <div style={{ fontSize: 15, fontWeight: 800 }}>Devis & Factures</div>
        <button onClick={print} style={{ background: BLUE, color: "#fff", border: "none", borderRadius: 50, padding: "9px 18px", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "Inter,sans-serif", display: "flex", alignItems: "center", gap: 7 }}>
          <i className="ti ti-download" style={{ fontSize: 14 }} /> Imprimer / PDF
        </button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "380px 1fr", gap: 0, alignItems: "start" }}>
        {/* ───────── PANNEAU ÉDITION ───────── */}
        <div className="no-print" style={{ padding: "24px 24px 60px", borderRight: "1px solid rgba(23,23,23,0.08)", minHeight: "100vh", background: "#fff" }}>
          {/* Type de document */}
          <div style={{ display: "flex", background: "rgba(23,23,23,0.05)", borderRadius: 10, padding: 4, marginBottom: 22 }}>
            {[["devis", "Devis"], ["facture", "Facture"]].map(([k, l]) => (
              <button key={k} onClick={() => setDocType(k)} style={{ flex: 1, padding: "9px", borderRadius: 7, fontSize: 13, fontWeight: 600, cursor: "pointer", border: "none", fontFamily: "Inter,sans-serif", background: docType === k ? BLUE : "transparent", color: docType === k ? "#fff" : "rgba(23,23,23,0.5)" }}>{l}</button>
            ))}
          </div>

          <div style={{ fontSize: 11, fontWeight: 800, textTransform: "uppercase", letterSpacing: 0.5, color: "rgba(23,23,23,0.5)", marginBottom: 12 }}>Votre profil (créateur)</div>
          <Field label="Nom / Studio" value={creator.name} onChange={v => setCreator({ ...creator, name: v })} placeholder="Ex: Yanis Studio" />
          <Field label="Email" value={creator.email} onChange={v => setCreator({ ...creator, email: v })} placeholder="contact@..." />
          <Field label="SIRET (optionnel)" value={creator.siret} onChange={v => setCreator({ ...creator, siret: v })} placeholder="123 456 789 00012" />
          <Field label="Adresse" value={creator.address} onChange={v => setCreator({ ...creator, address: v })} placeholder="Nantes, France" />

          <div style={{ fontSize: 11, fontWeight: 800, textTransform: "uppercase", letterSpacing: 0.5, color: "rgba(23,23,23,0.5)", margin: "20px 0 12px" }}>Client (commerçant)</div>
          <Field label="Nom du commerce" value={client.name} onChange={v => setClient({ ...client, name: v })} placeholder="Ex: Café Maison Bleue" />
          <Field label="Adresse" value={client.address} onChange={v => setClient({ ...client, address: v })} placeholder="Adresse du client" />
          <Field label="Email" value={client.email} onChange={v => setClient({ ...client, email: v })} placeholder="client@..." />

          <div style={{ fontSize: 11, fontWeight: 800, textTransform: "uppercase", letterSpacing: 0.5, color: "rgba(23,23,23,0.5)", margin: "20px 0 12px" }}>Projet</div>
          <Field label="Titre du projet" value={project} onChange={setProject} placeholder="Ex: Brand film + 3 reels" />

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", margin: "20px 0 12px" }}>
            <div style={{ fontSize: 11, fontWeight: 800, textTransform: "uppercase", letterSpacing: 0.5, color: "rgba(23,23,23,0.5)" }}>Prestations</div>
            <button onClick={addItem} style={{ background: "rgba(37,99,235,0.1)", color: BLUE, border: "none", borderRadius: 8, padding: "5px 10px", fontSize: 11, fontWeight: 700, cursor: "pointer", fontFamily: "Inter,sans-serif" }}>+ Ligne</button>
          </div>
          {items.map((it, i) => (
            <div key={i} style={{ background: "rgba(23,23,23,0.03)", borderRadius: 10, padding: 10, marginBottom: 8 }}>
              <input value={it.desc} onChange={e => setItem(i, "desc", e.target.value)} placeholder="Description de la prestation"
                style={{ width: "100%", background: "#fff", border: "1px solid rgba(23,23,23,0.12)", borderRadius: 7, padding: "8px 10px", fontSize: 12, color: "#171717", outline: "none", fontFamily: "Inter,sans-serif", marginBottom: 7 }} />
              <div style={{ display: "flex", gap: 7, alignItems: "center" }}>
                <div style={{ flex: "0 0 64px" }}>
                  <input type="number" value={it.qty} onChange={e => setItem(i, "qty", e.target.value)} placeholder="Qté"
                    style={{ width: "100%", background: "#fff", border: "1px solid rgba(23,23,23,0.12)", borderRadius: 7, padding: "8px 10px", fontSize: 12, color: "#171717", outline: "none", fontFamily: "Inter,sans-serif" }} />
                </div>
                <div style={{ flex: 1 }}>
                  <input type="number" value={it.price} onChange={e => setItem(i, "price", e.target.value)} placeholder="Prix unitaire €"
                    style={{ width: "100%", background: "#fff", border: "1px solid rgba(23,23,23,0.12)", borderRadius: 7, padding: "8px 10px", fontSize: 12, color: "#171717", outline: "none", fontFamily: "Inter,sans-serif" }} />
                </div>
                {items.length > 1 && (
                  <button onClick={() => delItem(i)} style={{ background: "transparent", border: "none", color: "rgba(23,23,23,0.4)", cursor: "pointer", fontSize: 16, padding: 4 }}>✕</button>
                )}
              </div>
            </div>
          ))}

          {/* TVA */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 18, padding: "12px 14px", background: "rgba(23,23,23,0.03)", borderRadius: 10 }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700 }}>Appliquer la TVA</div>
              <div style={{ fontSize: 10, color: "rgba(23,23,23,0.45)" }}>Désactivée = micro-entreprise (art. 293 B)</div>
            </div>
            <div onClick={() => setTvaOn(!tvaOn)} style={{ width: 44, height: 26, borderRadius: 50, background: tvaOn ? BLUE : "rgba(23,23,23,0.18)", position: "relative", cursor: "pointer", transition: "background .2s", flexShrink: 0 }}>
              <div style={{ position: "absolute", top: 3, left: tvaOn ? 21 : 3, width: 20, height: 20, borderRadius: "50%", background: "#fff", transition: "left .2s" }} />
            </div>
          </div>
          {tvaOn && (
            <div style={{ marginTop: 10 }}>
              <Field label="Taux de TVA (%)" type="number" value={tvaRate} onChange={v => setTvaRate(parseFloat(v) || 0)} small />
            </div>
          )}

          {isFacture && (
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 12, padding: "12px 14px", background: "rgba(37,99,235,0.06)", borderRadius: 10 }}>
              <div style={{ fontSize: 13, fontWeight: 700 }}>Facture acquittée (payée)</div>
              <div onClick={() => setPaid(!paid)} style={{ width: 44, height: 26, borderRadius: 50, background: paid ? BLUE : "rgba(23,23,23,0.18)", position: "relative", cursor: "pointer", transition: "background .2s", flexShrink: 0 }}>
                <div style={{ position: "absolute", top: 3, left: paid ? 21 : 3, width: 20, height: 20, borderRadius: "50%", background: "#fff", transition: "left .2s" }} />
              </div>
            </div>
          )}

          {docType === "devis" && (
            <button onClick={() => { setDocType("facture"); setPaid(true); showToast("Devis converti en facture ✅"); }} style={{ width: "100%", marginTop: 18, background: "#171717", color: "#fff", border: "none", borderRadius: 10, padding: "12px", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "Inter,sans-serif" }}>
              Convertir en facture →
            </button>
          )}
        </div>

        {/* ───────── DOCUMENT (aperçu + impression) ───────── */}
        <div style={{ padding: "32px", display: "flex", justifyContent: "center" }}>
          <div id="kreavo-doc" style={{ width: "100%", maxWidth: 720, background: "#fff", border: "1px solid rgba(23,23,23,0.1)", borderRadius: 14, padding: "44px 48px", boxShadow: "0 10px 40px rgba(23,23,23,0.06)" }}>
            {/* En-tête */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 36 }}>
              <div>
                <div style={{ fontSize: 22, fontWeight: 900, letterSpacing: "-0.5px" }}>KREAVO<span style={{ color: BLUE }}>°</span></div>
                <div style={{ fontSize: 11, color: "rgba(23,23,23,0.45)", marginTop: 2 }}>La place de marché du contenu local</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 26, fontWeight: 900, color: BLUE, letterSpacing: 1 }}>{isFacture ? "FACTURE" : "DEVIS"}</div>
                <div style={{ fontSize: 12, color: "rgba(23,23,23,0.6)", marginTop: 4 }}>N° {docNumber}</div>
                <div style={{ fontSize: 12, color: "rgba(23,23,23,0.6)" }}>Date : {today}</div>
                {!isFacture && <div style={{ fontSize: 11, color: "rgba(23,23,23,0.45)", marginTop: 2 }}>Valable 30 jours</div>}
              </div>
            </div>

            {/* Émetteur / Client */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginBottom: 30 }}>
              <div>
                <div style={{ fontSize: 10, fontWeight: 800, textTransform: "uppercase", letterSpacing: 0.5, color: BLUE, marginBottom: 7 }}>Émetteur</div>
                <div style={{ fontSize: 14, fontWeight: 700 }}>{creator.name || "Votre nom"}</div>
                <div style={{ fontSize: 12, color: "rgba(23,23,23,0.6)", lineHeight: 1.6, marginTop: 3 }}>
                  {creator.address || "—"}<br />
                  {creator.email || "—"}<br />
                  {creator.siret ? "SIRET : " + creator.siret : ""}
                </div>
              </div>
              <div>
                <div style={{ fontSize: 10, fontWeight: 800, textTransform: "uppercase", letterSpacing: 0.5, color: BLUE, marginBottom: 7 }}>Client</div>
                <div style={{ fontSize: 14, fontWeight: 700 }}>{client.name || "Nom du client"}</div>
                <div style={{ fontSize: 12, color: "rgba(23,23,23,0.6)", lineHeight: 1.6, marginTop: 3 }}>
                  {client.address || "—"}<br />
                  {client.email || "—"}
                </div>
              </div>
            </div>

            {project && (
              <div style={{ fontSize: 13, marginBottom: 18 }}><b>Objet :</b> {project}</div>
            )}

            {/* Tableau prestations */}
            <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 24 }}>
              <thead>
                <tr style={{ background: "rgba(23,23,23,0.04)" }}>
                  <th style={{ textAlign: "left", padding: "10px 12px", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.3, borderRadius: "8px 0 0 8px" }}>Description</th>
                  <th style={{ textAlign: "center", padding: "10px 12px", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.3, width: 50 }}>Qté</th>
                  <th style={{ textAlign: "right", padding: "10px 12px", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.3, width: 110 }}>P.U.</th>
                  <th style={{ textAlign: "right", padding: "10px 12px", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.3, width: 120, borderRadius: "0 8px 8px 0" }}>Total</th>
                </tr>
              </thead>
              <tbody>
                {items.map((it, i) => (
                  <tr key={i} style={{ borderBottom: "1px solid rgba(23,23,23,0.07)" }}>
                    <td style={{ padding: "11px 12px", fontSize: 13 }}>{it.desc || "—"}</td>
                    <td style={{ padding: "11px 12px", fontSize: 13, textAlign: "center" }}>{it.qty}</td>
                    <td style={{ padding: "11px 12px", fontSize: 13, textAlign: "right" }}>{euro(it.price)}</td>
                    <td style={{ padding: "11px 12px", fontSize: 13, textAlign: "right", fontWeight: 600 }}>{euro(it.qty * it.price)}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Totaux */}
            <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 28 }}>
              <div style={{ width: 300 }}>
                <div style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", fontSize: 13 }}>
                  <span style={{ color: "rgba(23,23,23,0.6)" }}>Sous-total HT</span><span style={{ fontWeight: 600 }}>{euro(subtotal)}</span>
                </div>
                {tvaOn && (
                  <div style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", fontSize: 13 }}>
                    <span style={{ color: "rgba(23,23,23,0.6)" }}>TVA ({tvaRate}%)</span><span style={{ fontWeight: 600 }}>{euro(tva)}</span>
                  </div>
                )}
                <div style={{ display: "flex", justifyContent: "space-between", padding: "12px 14px", marginTop: 6, background: BLUE, color: "#fff", borderRadius: 9, fontSize: 15, fontWeight: 800 }}>
                  <span>Total {tvaOn ? "TTC" : ""}</span><span>{euro(totalTTC)}</span>
                </div>
              </div>
            </div>

            {/* Détail commission Kreavo */}
            <div style={{ background: "rgba(37,99,235,0.05)", border: "1px solid rgba(37,99,235,0.2)", borderRadius: 10, padding: "14px 16px", marginBottom: 24 }}>
              <div style={{ fontSize: 11, fontWeight: 800, textTransform: "uppercase", letterSpacing: 0.4, color: BLUE, marginBottom: 8 }}>Répartition Kreavo</div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, padding: "3px 0" }}>
                <span style={{ color: "rgba(23,23,23,0.6)" }}>Montant projet (HT)</span><span>{euro(subtotal)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, padding: "3px 0" }}>
                <span style={{ color: "rgba(23,23,23,0.6)" }}>Commission Kreavo (5%)</span><span>− {euro(commission)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, padding: "6px 0 0", marginTop: 4, borderTop: "1px solid rgba(37,99,235,0.2)", fontWeight: 700 }}>
                <span>Net reversé au créateur</span><span style={{ color: BLUE }}>{euro(netCreator)}</span>
              </div>
            </div>

            {/* Statut paiement (facture) */}
            {isFacture && (
              <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: paid ? "rgba(37,99,235,0.1)" : "rgba(23,23,23,0.05)", border: "1px solid " + (paid ? "rgba(37,99,235,0.3)" : "rgba(23,23,23,0.12)"), borderRadius: 50, padding: "8px 16px", fontSize: 13, fontWeight: 700, color: paid ? BLUE : "rgba(23,23,23,0.6)", marginBottom: 24 }}>
                <i className={`ti ${paid ? "ti-circle-check" : "ti-clock"}`} style={{ fontSize: 15 }} />
                {paid ? "Facture acquittée — Paiement sécurisé via Kreavo" : "En attente de paiement"}
              </div>
            )}

            {/* Mentions légales */}
            <div style={{ borderTop: "1px solid rgba(23,23,23,0.08)", paddingTop: 16, fontSize: 10.5, color: "rgba(23,23,23,0.45)", lineHeight: 1.7 }}>
              {!tvaOn && <div>TVA non applicable, art. 293 B du CGI.</div>}
              {!isFacture && <div>Devis valable 30 jours. Bon pour accord : signature et mention « Bon pour accord » du client.</div>}
              <div>Paiement traité de façon sécurisée via Kreavo. Commission de service de 5 % incluse dans la mise en relation.</div>
              <div>Document généré par Kreavo° — la place de marché du contenu local.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
