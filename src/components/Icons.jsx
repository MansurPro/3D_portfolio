// One stroke family: 1.75px, square caps, 20px grid. Brand marks are filled.
const S = ({ children, className = "size-5" }) => (
  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="square" className={className} aria-hidden="true">
    {children}
  </svg>
);

export const Mail = (p) => <S {...p}><path d="M2.5 4.5h15v11h-15z" /><path d="m3 5 7 6 7-6" /></S>;
export const Download = (p) => <S {...p}><path d="M10 3v10M5.5 8.5 10 13l4.5-4.5M3.5 16.5h13" /></S>;
export const Arrow = (p) => <S {...p}><path d="M6 14 14 6M7.5 6H14v6.5" /></S>;
export const Plus = (p) => <S {...p}><path d="M10 4v12" className="origin-center [transform-box:fill-box] transition-transform duration-300 group-open:rotate-90 group-open:opacity-0" /><path d="M4 10h12" /></S>;
export const Copy = (p) => <S {...p}><path d="M7 7h9.5v9.5H7z" /><path d="M13 7V3.5H3.5V13H7" /></S>;
export const Check = (p) => <S {...p}><path d="m4 10.5 4 4 8-9" /></S>;

export const GitHub = ({ className = "size-5" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
  </svg>
);
export const LinkedIn = ({ className = "size-5" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
  </svg>
);
