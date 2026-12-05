// Puce du Resume : un chevron de terminal au lieu de l'étoile du design d'origine.
export function Prompt({ size = 26 }) {
  return (
    <svg className="prompt" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 6l7 6-7 6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13 18h7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

const paths = {
  camera: (<><rect x="6" y="18" width="52" height="36" rx="6" /><path d="M22 18l5-8h10l5 8" /><circle cx="32" cy="36" r="10" /></>),
  headphones: (<><path d="M10 40v-6a22 22 0 0144 0v6" /><rect x="6" y="38" width="12" height="18" rx="4" /><rect x="46" y="38" width="12" height="18" rx="4" /><path d="M22 46h6l3-6 4 12 3-6h4" /></>),
  ball: (<><circle cx="32" cy="32" r="24" /><path d="M32 22l9 7-3 11H26l-3-11z" /><path d="M32 22V8M41 29l13-4M38 40l8 11M26 40l-8 11M23 29l-13-4" /></>),
};

export function HobbyIcon({ name }) {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="currentColor"
      strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}
