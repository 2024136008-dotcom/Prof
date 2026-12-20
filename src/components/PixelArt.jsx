// Decorative artwork only: no project screenshots, copy, or authorship data.
const defaults = { 'aria-hidden': true, focusable: false, fill: 'none', shapeRendering: 'crispEdges' };

export function PixelIcon({ kind = 'star', className = '' }) {
  if (['chat', 'city', 'star', 'cloud', 'flower'].includes(kind)) {
    return <span aria-hidden="true" className={`pixel-icon pixel-art pixel-art-${kind} ${className}`} />;
  }
  const outline = { stroke: 'var(--pixel-ink)', strokeWidth: 2, strokeLinejoin: 'miter' };
  const line = { stroke: 'var(--accent)', strokeWidth: 2 };
  let drawing;
  switch (kind) {
    case 'chat':
      drawing = <>
        <path d="M24 24h30v3h4v21h-8v8h-4v-4h-4v-4H24v-3h-4V28h4Z" fill="var(--mint)" {...outline} />
        <path d="M8 6h30v3h4v21h-4v3H22l-8 8h-4V33H4V10h4Z" fill="var(--white)" {...outline} />
        <path d="M12 15h21M12 22h14M29 34h20M34 41h15" {...line} />
      </>;
      break;
    case 'city':
      drawing = <>
        <path d="M5 57V24h17V7h23v20h13v30Z" fill="var(--lavender)" {...outline} />
        <path d="M22 57V7h23v50" fill="var(--white)" {...outline} />
        <path d="M11 31h5v6h-5zm0 12h5v6h-5zm18-28h5v6h-5zm0 12h5v6h-5zm0 12h5v6h-5zm8-24h4v6h-4zm0 12h4v6h-4zm13 7h4v6h-4zm0 12h4v6h-4Z" fill="var(--accent)" />
        <path d="M29 51h11v6H29Z" fill="var(--peach)" />
      </>;
      break;
    case 'gallery':
      drawing = <>
        <path d="M13 8h44v38H13Z" fill="var(--lavender)" {...outline} />
        <path d="M5 18h43v39H5Z" fill="var(--white)" {...outline} />
        <path d="M10 23h33v27H10Z" fill="var(--butter)" {...outline} />
        <path d="m12 47 11-12 7 6 6-7 6 13Z" fill="var(--mint)" {...outline} />
        <path d="M32 27h6v6h-6Z" fill="var(--peach)" />
      </>;
      break;
    case 'code':
      drawing = <><path d="M23 13h-6v6h-6v7H5v12h6v7h6v6h6M41 13h6v6h6v7h6v12h-6v7h-6v6h-6M37 13h-5v13h-5v12h-5v13" stroke="var(--accent)" strokeWidth="4" /></>;
      break;
    case 'mobile':
      drawing = <><path d="M19 5h26v4h4v46h-4v4H19v-4h-4V9h4Z" fill="var(--white)" {...outline} /><path d="M21 14h22v32H21Z" fill="var(--lavender)" {...outline} /><path d="M28 51h8M28 9h8" {...line} /></>;
      break;
    case 'cube':
      drawing = <><path d="m8 18 24-12 24 12v28L32 58 8 46Z" fill="var(--lavender)" {...outline} /><path d="m8 18 24 12 24-12M32 30v28M20 12l24 12" {...outline} /><path d="m34 33 18-9v19l-18 9Z" fill="var(--accent)" opacity=".18" /></>;
      break;
    case 'server':
      drawing = <><path d="M8 9h48v19H8ZM8 36h48v19H8Z" fill="var(--white)" {...outline} /><path d="M15 16h7v6h-7Zm0 27h7v6h-7Z" fill="var(--accent)" /><path d="M30 19h17M30 46h17M32 28v8" {...outline} /></>;
      break;
    case 'search':
      drawing = <><path d="M16 5h21v5h7v7h5v20h-5v7h-7v5H16v-5H9v-7H4V17h5v-7h7Z" fill="var(--white)" {...outline} /><path d="m40 43 8-3 13 15-7 7Z" fill="var(--lavender)" {...outline} /><path d="M17 20h5v-5h10" {...line} /></>;
      break;
    default:
      drawing = <><path d="M27 4h10v12h5v6h12v10H43v6h-6v16H27V42h-6v-6H8V26h13v-6h6Z" fill="var(--butter)" {...outline} /></>;
  }
  return <svg {...defaults} className={`pixel-icon ${className}`} viewBox="0 0 64 64">{drawing}</svg>;
}

export function HeroArt() {
  return <div className="hero-art" aria-hidden="true">
    <span className="hero-art-window pixel-art pixel-art-hero" />
  </div>;
}

export const projectIcon = id => ({ fluento: 'chat', simus: 'city', hobbist: 'gallery' }[id] || 'star');
