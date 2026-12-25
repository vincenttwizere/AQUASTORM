import { Outlet } from "react-router-dom";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import { translateText, useLanguage } from "../i18n.jsx";

export default function SiteLayout() {
  const { language } = useLanguage();
  const tx = (text) => translateText(text, language);
  return (
    <div className="page-shell">
      <a className="skip-link" href="#main-content">{tx("Skip to content")}</a>
      <Header />
      <main id="main-content"><Outlet /></main>
      <Footer />
    </div>
  );
}
