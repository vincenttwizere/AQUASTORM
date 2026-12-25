import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import PageHero from "../components/PageHero.jsx";
import Photo from "../components/Photo.jsx";
import { galleryItems } from "../data/gallery.js";
import { translateText, useLanguage } from "../i18n.jsx";

export default function Gallery() {
  const { language } = useLanguage();
  const tx = (text) => translateText(text, language);
  const [activeIndex, setActiveIndex] = useState(null);
  const closeRef = useRef(null);
  const previousRef = useRef(null);
  const nextRef = useRef(null);
  const triggerRef = useRef(null);
  const isOpen = activeIndex !== null;

  function closeLightbox() {
    setActiveIndex(null);
    triggerRef.current?.focus();
  }

  useEffect(() => {
    if (!isOpen) return undefined;
    closeRef.current?.focus();
    function onKeyDown(event) {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowRight") setActiveIndex((index) => (index + 1) % galleryItems.length);
      if (event.key === "ArrowLeft") setActiveIndex((index) => (index - 1 + galleryItems.length) % galleryItems.length);
      if (event.key === "Tab") {
        const focusable = [closeRef.current, previousRef.current, nextRef.current];
        const currentIndex = focusable.indexOf(document.activeElement);
        const nextIndex = event.shiftKey
          ? (currentIndex <= 0 ? focusable.length - 1 : currentIndex - 1)
          : (currentIndex === focusable.length - 1 ? 0 : currentIndex + 1);
        if (currentIndex < 0 || (event.shiftKey && currentIndex === 0) || (!event.shiftKey && currentIndex === focusable.length - 1)) {
          event.preventDefault();
          focusable[nextIndex]?.focus();
        }
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  return (
    <>
      <PageHero eyebrow={tx("Gallery")} title={<>{tx("Moments in")}<br /><span>{tx("the making.")}</span></>} description={tx("A glimpse of the grit, the joy, and the good stuff in between.")} />
      <section className="gallery-section section-wrap">
        <div className="gallery-note"><span className="eyebrow">{tx("From our lanes")}</span><p>{tx("Images shown are illustrative placeholders. Replace with team-approved photography.")}</p></div>
        <div className="gallery-grid">{galleryItems.map((item, index) => <button className={`gallery-tile gallery-tile-${index + 1}`} type="button" key={item.id} onClick={(event) => { triggerRef.current = event.currentTarget; setActiveIndex(index); }} aria-label={`${tx("View photo")}: ${tx(item.caption)}`}><Photo id={item.image} alt={tx(item.alt)} width={1000} /><span className="gallery-caption">{tx(item.caption)}<span aria-hidden="true">↗</span></span></button>)}</div>
      </section>
      {isOpen && <div className="lightbox" role="dialog" aria-modal="true" aria-label={tx("Photo viewer")} onClick={(event) => { if (event.target === event.currentTarget) closeLightbox(); }}>
        <button ref={closeRef} type="button" className="lightbox-close" onClick={closeLightbox} aria-label={tx("Close photo viewer")}><X size={23} /></button>
        <button ref={previousRef} type="button" className="lightbox-nav lightbox-prev" onClick={() => setActiveIndex((activeIndex - 1 + galleryItems.length) % galleryItems.length)} aria-label={tx("Previous photo")}><ArrowLeft /></button>
        <figure><Photo id={galleryItems[activeIndex].image} alt={tx(galleryItems[activeIndex].alt)} width={1600} loading="eager" /><figcaption>{tx(galleryItems[activeIndex].caption)}</figcaption></figure>
        <button ref={nextRef} type="button" className="lightbox-nav lightbox-next" onClick={() => setActiveIndex((activeIndex + 1) % galleryItems.length)} aria-label={tx("Next photo")}><ArrowRight /></button>
      </div>}
    </>
  );
}
