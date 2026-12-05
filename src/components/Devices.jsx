// Cadres d'appareils en CSS pur : les captures deviennent des visuels "pub".

export function Browser({ src, url, alt = "", className = "" }) {
  return (
    <figure className={`browser ${className}`}>
      <div className="browser-bar">
        <i /><i /><i />
        {url && <span>{url}</span>}
      </div>
      <img src={src} alt={alt || url} loading="lazy" />
    </figure>
  );
}

export function Laptop({ src, url, alt = "", className = "" }) {
  return (
    <figure className={`laptop ${className}`}>
      <div className="laptop-screen">
        <Browser src={src} url={url} alt={alt} />
      </div>
      <div className="laptop-base" />
    </figure>
  );
}

export function Phone({ src, alt = "", className = "" }) {
  return (
    <figure className={`phone ${className}`}>
      <div className="phone-notch" />
      <img src={src} alt={alt} loading="lazy" />
    </figure>
  );
}
