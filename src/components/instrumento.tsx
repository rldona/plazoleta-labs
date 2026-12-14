import type { ReactNode } from "react";

/** Carcasa ilustrada. La pantalla conserva el osciloscopio interactivo de Labs. */
export function Instrumento({ children }: { children: ReactNode }) {
  return (
    <div className="instrumento" aria-hidden>
      <svg viewBox="0 0 760 550" fill="none" stroke="#17151c" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round">
        <defs>
          <pattern id="tinta" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
            <circle cx="4" cy="4" r="1.6" stroke="none" fill="#17151c" />
          </pattern>
          <path id="destello" d="M0-51Q5-5 46 0Q5 5 0 51Q-5 5-46 0Q-5-5 0-51Z" />
        </defs>
        <circle cx="393" cy="271" r="261" fill="#ff4a17" stroke="none" />
        <path d="M185 102a261 261 0 0 1 437 278L379 513Z" fill="url(#tinta)" stroke="none" />
        <path d="M71 200l-43-24m33 58-43-3m678 145 38 16m-60 12 23 25" stroke="var(--fg)" />
        <g transform="rotate(-6 380 275)">
          <path d="M151 408v43h83v-43m275 0v43h83v-43" fill="#17151c" />
          <rect x="113" y="115" width="560" height="324" rx="42" fill="#17151c"/>
          <rect x="107" y="106" width="556" height="320" rx="38" fill="#ffcf35"/>
          <rect x="92" y="91" width="556" height="320" rx="38" fill="#fff4d9"/>
          <rect x="113" y="112" width="426" height="278" rx="28" fill="#ffcf35"/>
          <rect x="123" y="122" width="407" height="259" rx="22" fill="#17151c"/>
          <circle cx="594" cy="145" r="14" fill="#ff4a17"/>
          {[217,302].map((y,i) => <g key={y} transform={`translate(594 ${y}) rotate(${i ? 42 : -35})`}>
            <circle cy="4" r="32" fill="#17151c"/><circle r="30" fill={i ? "#ff4a17" : "#94bfff"}/>
            <path d="M0-25v21" strokeWidth="8"/>
          </g>)}
          <path d="M571 357h46m-46 14h46" />
        </g>
        <use href="#destello" transform="translate(627 77)" fill="#ffcf35"/>
        <use href="#destello" transform="translate(95 428) scale(.8)" fill="#fff4d9"/>
        <use href="#destello" transform="translate(169 58) scale(.49)" fill="#ffcf35"/>
        <use href="#destello" transform="translate(701 150) scale(.5)" fill="#fff4d9"/>
      </svg>
      <div className="pantalla">{children}</div>
    </div>
  );
}
