import { createContext, useContext, useEffect, useMemo, useState } from "react";

const translations = {
  en: {
    nav: { about: "About", team: "Team", training: "Training", events: "Events", gallery: "Gallery", news: "News", join: "Join the team" },
    footer: {
      tagline: "Find your current. Find your people.",
      explore: "Explore", involved: "Get involved", hello: "Say hello",
      story: "Our story", theTeam: "The team", training: "Training", events: "Events & results",
      join: "Join us", latest: "Latest news", contact: "Contact", gallery: "Gallery",
      instagram: "Instagram profile",
      bottom: "Built on teamwork. Powered by water.",
    },
    home: {
      kicker: "A team that moves as one", tag: "Find your current.", people: "Find your people.",
      join: "Join the team", scroll: "Scroll to explore", horizon: "On the horizon",
      more: "More than a swim team", strong: "Strong strokes.", together: "Stronger together.",
      welcome: "Whether you’re finding your rhythm or chasing a new personal best, there’s a place for you in our lane. KIVU AQUASTORM is a community built on courage, commitment, and showing up for each other.",
      know: "Get to know us", make: "Make waves with us", next: "Next up:",
      seeEvents: "See all events", from: "From the pool deck", latest: "The latest",
      stories: "Team moments, updates, and stories worth sharing.", allStories: "All stories",
      stronger: "Stronger currents, together", powered: "Proudly powered", community: "by our community.",
      partners: "We’re grateful to the partners who help our swimmers go further.",
      yourLogo: "YOUR LOGO", become: "Become a partner", lane: "Your lane is waiting",
      splash: "Ready to make", splashEnd: "a splash?", place: "Find your place",
    },
  },
  fr: {
    nav: { about: "À propos", team: "Équipe", training: "Entraînement", events: "Événements", gallery: "Galerie", news: "Actualités", join: "Rejoindre l’équipe" },
    footer: {
      tagline: "Trouvez votre courant. Trouvez votre équipe.",
      explore: "Explorer", involved: "Participer", hello: "Nous contacter",
      story: "Notre histoire", theTeam: "L’équipe", training: "Entraînement", events: "Événements & résultats",
      join: "Nous rejoindre", latest: "Dernières actualités", contact: "Contact", gallery: "Galerie",
      instagram: "Profil Instagram",
      bottom: "Construis sur l’esprit d’équipe. Propulsé par l’eau.",
    },
    home: {
      kicker: "Une équipe qui avance comme une seule", tag: "Trouvez votre courant.", people: "Trouvez votre équipe.",
      join: "Rejoindre l’équipe", scroll: "Défiler pour explorer", horizon: "À l’horizon",
      more: "Plus qu’une équipe de natation", strong: "Coups forts.", together: "Plus forts ensemble.",
      welcome: "Que vous cherchiez votre rythme ou un nouveau record personnel, votre place est dans notre couloir. KIVU AQUASTORM est une communauté fondée sur le courage, l’engagement et l’entraide.",
      know: "Nous découvrir", make: "Faites des vagues avec nous", next: "À venir :",
      seeEvents: "Voir tous les événements", from: "Depuis le bord du bassin", latest: "Les dernières nouvelles",
      stories: "Moments de l’équipe, nouveautés et histoires à partager.", allStories: "Toutes les histoires",
      stronger: "Des courants plus forts, ensemble", powered: "Fiers d’être soutenus", community: "par notre communauté.",
      partners: "Nous remercions les partenaires qui aident nos nageurs à aller plus loin.",
      yourLogo: "VOTRE LOGO", become: "Devenir partenaire", lane: "Votre couloir vous attend",
      splash: "Prêt à faire", splashEnd: "une éclaboussure ?", place: "Trouver votre place",
    },
  },
  rw: {
    nav: { about: "Ibyerekeye", team: "Ikipe", training: "Amahugurwa", events: "Ibirori", gallery: "Amafoto", news: "Amakuru", join: "Injira mu kipe" },
    footer: {
      tagline: "Shaka umugezi wawe. Shaka abantu bawe.",
      explore: "Reba", involved: "Tangira gufatanya", hello: "Tuvugishe",
      story: "Inkuru yacu", theTeam: "Ikipe", training: "Amahugurwa", events: "Ibirori n’ibisubizo",
      join: "Dufatanyije", latest: "Amakuru aheruka", contact: "Twandikire", gallery: "Amafoto",
      instagram: "Umwirondoro wa Instagram",
      bottom: "Twubatse ku bufatanye. Tugendera ku mazi.",
    },
    home: {
      kicker: "Ikipe igenda nk’umubiri umwe", tag: "Shaka umugezi wawe.", people: "Shaka abantu bawe.",
      join: "Injira mu kipe", scroll: "Manuka urebe", horizon: "Ibiraza",
      more: "Si ikipe yo koga gusa", strong: "Inyuramo zikomeye.", together: "Dukomeye twishyize hamwe.",
      welcome: "Niba urimo gushaka injyana yawe cyangwa kwiteza imbere, ufite aho uba mu muhanda wacu. KIVU AQUASTORM ni umuryango wubakiye ku gutinyuka, kwiyemeza no gufashanya.",
      know: "Tumenye neza", make: "Gira igitonyanga natwe", next: "Ikiturangira:",
      seeEvents: "Reba ibirori byose", from: "Ku nkengero z’ikidendezi", latest: "Amakuru mashya",
      stories: "Ibihe by’ikipe, amakuru n’inkuru ziherutse.", allStories: "Inkuru zose",
      stronger: "Umugezi ukomeye, hamwe", powered: "Twifashishwa", community: "n’umuryango wacu.",
      partners: "Turashimira abafatanyabikorwa bafasha abatoza bacu kugera kure.",
      yourLogo: "IKIMENYETSO CYAWE", become: "Ba umufatanyabikorwa", lane: "Uruhari rwawe rurategereje",
      splash: "Witeguye gutera", splashEnd: "isumo?", place: "Shaka aho uri",
    },
  },
};

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => localStorage.getItem("aquastorm-language") || "en");

  useEffect(() => {
    localStorage.setItem("aquastorm-language", language);
    document.documentElement.lang = language === "rw" ? "rw" : language;
  }, [language]);

  const value = useMemo(() => ({ language, setLanguage, t: translations[language] || translations.en }), [language]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}
