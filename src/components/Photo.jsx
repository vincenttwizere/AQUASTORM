import { useState } from "react";

export function photoUrl(id, width = 900) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80`;
}

export default function Photo({ id, alt, className = "", width = 900, loading = "lazy" }) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  if (failed) {
    return <span className={`photo-fallback ${className}`} role={alt ? "img" : undefined} aria-label={alt || undefined} aria-hidden={alt ? undefined : "true"}>Image unavailable</span>;
  }
  return <img className={`photo-image${loaded ? " is-loaded" : ""}${className ? ` ${className}` : ""}`} src={photoUrl(id, width)} alt={alt} loading={loading} onLoad={() => setLoaded(true)} onError={() => setFailed(true)} />;
}
