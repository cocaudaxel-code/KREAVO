import { useState, useEffect } from "react";
import "./index.css";
import { Navbar, Toast, useToast, useFavorites, FavoritesPanel } from "./components/shared";
import Footer from "./components/Footer";
import { loadSession, clearSession, signOut } from "./lib/supabase";
import AuthPage            from "./pages/AuthPage";
import HeroPage            from "./pages/HeroPage";
import CreatorsPage        from "./pages/CreatorsPage";
import CommercantPage      from "./pages/CommercantPage";
import MessagingPage       from "./pages/MessagingPage";
import HowPage             from "./pages/HowPage";
import CreatorProfilePage  from "./pages/CreatorProfilePage";
import MerchantProfilePage from "./pages/MerchantProfilePage";
import AccountPage         from "./pages/AccountPage";
import BillingPage         from "./pages/BillingPage";

const NAV_PAGES  = ["hero","creators","commercants","messages","how"];
const NO_FOOTER  = ["auth","messages","billing"]; // pages sans footer
const NO_NAVBAR  = ["auth","billing"];

export default function App() {
  const [page, setPage]           = useState("hero");
  const [favOpen, setFavOpen]     = useState(false);
  const [msgTarget, setMsgTarget] = useState(null);
  const [session, setSession]     = useState(null);
  const [unreadCount, setUnreadCount] = useState(0);
  const { msg, visible, showToast } = useToast();
  const { favorites, toggleFav, isFav } = useFavorites();

  useEffect(() => {
    const s = loadSession();
    if (s) setSession(s);
  }, []);

  // Mettre à jour le titre de l'onglet
  useEffect(() => {
    const titles = {
      hero: "KREAVO° — Connecter les créatifs",
      creators: "Créateurs — KREAVO°",
      commercants: "Commerçants — KREAVO°",
      messages: "Messages — KREAVO°",
      how: "Comment ça marche — KREAVO°",
      auth: "Connexion — KREAVO°",
      account: "Mon compte — KREAVO°",
    };
    document.title = titles[page] || "KREAVO°";
  }, [page]);

  const goTo = (p) => {
    setPage(p);
    window.scrollTo(0,0);
    setFavOpen(false);
    if (p === "messages") setUnreadCount(0);
  };

  const openMessageWith = (target) => {
    setMsgTarget(target);
    goTo("messages");
  };

  const handleAuth = (user, token) => {
    setSession({ user, token });
    goTo("hero");
  };

  const handleLogout = async () => {
    if (session?.token) await signOut(session.token);
    clearSession();
    setSession(null);
    goTo("hero");
    showToast("Déconnecté 👋");
  };

  const showNav  = !NO_NAVBAR.includes(page);
  const showFoot = !NO_FOOTER.includes(page);

  return (
    <>
      {showNav && (
        <Navbar page={page} setPage={goTo} favorites={favorites} favOpen={favOpen} setFavOpen={setFavOpen} session={session} onLogout={handleLogout} />
      )}

      {favOpen && (
        <>
          <div onClick={()=>setFavOpen(false)} style={{ position:"fixed", inset:0, zIndex:199 }} />
          <FavoritesPanel favorites={favorites} setPage={goTo} onClose={()=>setFavOpen(false)} />
        </>
      )}

      {page==="auth"             && <AuthPage onAuth={handleAuth} showToast={showToast} onBack={()=>goTo("hero")} />}
      {page==="hero"             && <HeroPage setPage={goTo} showToast={showToast} session={session} />}
      {page==="creators"         && <CreatorsPage setPage={goTo} showToast={showToast} toggleFav={toggleFav} isFav={isFav} />}
      {page==="commercants"      && <CommercantPage setPage={goTo} showToast={showToast} />}
      {page==="messages"         && <MessagingPage showToast={showToast} setPage={goTo} msgTarget={msgTarget} setMsgTarget={setMsgTarget} session={session} setUnreadCount={setUnreadCount} />}
      {page==="how"              && <HowPage setPage={goTo} showToast={showToast} />}
      {page==="creator-profile"  && <CreatorProfilePage setPage={goTo} showToast={showToast} toggleFav={toggleFav} isFav={isFav} openMessageWith={openMessageWith} />}
      {page==="merchant-profile" && <MerchantProfilePage setPage={goTo} showToast={showToast} openMessageWith={openMessageWith} toggleFav={toggleFav} isFav={isFav} />}
      {page==="account"          && <AccountPage setPage={goTo} showToast={showToast} session={session} onLogout={handleLogout} />}
      {page==="billing"          && <BillingPage setPage={goTo} showToast={showToast} session={session} />}

      {showFoot && <Footer setPage={goTo} />}

      <Toast msg={msg} visible={visible} />
    </>
  );
}
