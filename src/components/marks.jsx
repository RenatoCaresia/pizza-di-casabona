import React from "react";

const lines = {
  bag: (
    <>
      <path d="M4.5 8h15l1 12h-17z" />
      <path d="M8.5 9V6a3.5 3.5 0 0 1 7 0v3" />
    </>
  ),
  pin: (
    <>
      <path d="M19.5 9.8c0 5.2-7.5 11.2-7.5 11.2S4.5 15 4.5 9.8a7.5 7.5 0 1 1 15 0Z" />
      <circle cx="12" cy="9.5" r="2.6" />
    </>
  ),
  chat: (
    <>
      <path d="M20.8 11.5a8.7 8.7 0 0 1-12.7 7.8l-4.8 1.3 1.3-4.7a8.7 8.7 0 1 1 16.2-4.4Z" />
      <path d="M8.5 7.5c-1.4 2.4 2.3 7.4 5.7 8.1 1 .2 1.7-.4 1.9-1.7l-2.3-1.2-.8.9a9 9 0 0 1-3.2-3.2l.8-.8-1-2.2Z" />
    </>
  ),
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.9" r=".65" fill="currentColor" />
    </>
  ),
  menu: (
    <>
      <path d="M3 7h18M3 12h14M3 17h18" />
    </>
  ),
  close: <path d="m5 5 14 14M19 5 5 19" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 6v6l3.8 2.5" />
    </>
  ),
  phone: (
    <path d="m7 3 3 4-2.2 2.7a16 16 0 0 0 6.5 6.5L17 14l4 3c-.4 3-2 4.2-4.2 3.6C10.8 19 5 13.2 3.4 7.2 2.8 5 4 3.4 7 3Z" />
  ),
  book: (
    <>
      <path d="M3 4.7c3.8-1.1 6.9-.7 9 1.2 2.5-1.7 5.5-2.3 9-1.2v14.8c-3.8-.8-6.5-.4-9 1.1-2.5-1.5-5.4-1.9-9-1.1Z" />
      <path d="M12 5.9v14.7" />
    </>
  ),
  camera: (
    <>
      <path d="M3 7h4l1.8-2.4h6.4L17 7h4v12H3z" />
      <circle cx="12" cy="12.7" r="3.2" />
    </>
  ),
};
export function Icon({ name, size = 20 }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {lines[name]}
    </svg>
  );
}

const botanical = (
  <>
    <path d="M21 83Q42 69 70 23M40 64Q19 59 21 36Q45 40 40 64ZM48 52Q50 32 71 33Q68 54 48 52ZM59 39Q50 19 61 11Q75 26 59 39ZM31 72Q13 76 9 60Q26 54 31 72ZM38 67Q56 56 67 67Q52 83 38 67Z" />
    <path d="M22 39 39 62M49 51l19-16M59 35l2-20M12 62l17 8M42 67l21 1" />
  </>
);
const art = {
  basil: botanical,
  tomato: (
    <>
      <path d="M45 37Q29 21 18 35C0 58 24 84 47 80C72 85 93 55 75 36Q63 24 49 37" />
      <path d="m45 37-15 3 10 4-9 9 15-8 8 10-2-13 17 1-15-7 5-6-13 6 2-11-4 6zM47 32Q46 17 61 14" />
      <path d="M23 45q-10 15 4 25m-3-8 5 8m35 0 7-8" />
    </>
  ),
  flour: (
    <>
      <path d="m32 26-7-12q7-4 14 0 8-5 17 0 7-4 12 0l-9 12m-26-1h25l3 7q8 15 13 37 1 12-13 13H29q-12-1-10-12 2-19 13-38z" />
      <path d="m31 30 29-2m-28 6 13-2m-18 36 3-9m33 8-3-11" />
    </>
  ),
  clock: (
    <>
      <circle cx="47" cy="49" r="31" />
      <circle cx="47" cy="49" r="27" />
      <path d="M47 27v22l14 10M46 20v4m26 25h-4M46 73v4m-23-28h-4" />
      <circle cx="47" cy="49" r="2" />
    </>
  ),
  oven: (
    <>
      <path d="M10 69V55a36 36 0 0 1 72 0v14ZM25 68V56a21 21 0 0 1 42 0v12M5 72h84M12 78h69" />
      <path d="m24 31 9 12m7-23 3 14m15-13-5 14m16-6-8 11m15 2-12 6M21 47l-9-2m0 14 11 1m44-2 13-1M32 64q14-10 29-1z" />
    </>
  ),
  peel: (
    <>
      <path d="m22 71 10-16q-5-10 2-20l11-13q7-6 17 1l8 7q7 7 0 16L57 61q-7 6-16 1L29 78q-4 5-8 1t1-8Z" />
      <path d="m40 48 17-22m-9 30 18-23M24 75l3-3" />
    </>
  ),
  truffle: (
    <>
      <path d="M16 55c-7-23 26-47 47-35 18 6 27 28 16 45-12 16-55 22-63-10z" />
      <path d="m27 46 7-8 9 4-3 9-9 1Zm20 6 5-8 10 3-2 9-7 3Zm12-23 6 5-6 4-7-4Zm-24 34 7-5 9 6-9 6Zm28 0 8-6 2 5-8 5Zm-40-7 2-4 3 6M43 26l6-2 4 4-5 4Z" />
    </>
  ),
  bottle: (
    <>
      <path d="M36 12h18v6H36zm3 7v18q1 5-6 11-5 5-5 13v18q0 4 5 4h24q5 0 5-4V61q0-8-5-13-7-6-6-11V19M29 58h32M29 76h32M34 51l4-6" />
      <path d="M39 66q3-8 11-4-2 9-11 4Z" />
    </>
  ),
  jar: (
    <>
      <path d="M26 23h40v8H26zM29 31v6q-6 4-6 12v28q0 4 5 4h36q5 0 5-4V49q0-8-6-12v-6M24 47h44M24 70h44" />
      <path d="M36 61q6-14 18-9-4 13-18 9ZM32 25v4m7-4v4m7-4v4m7-4v4m7-4v4" />
    </>
  ),
  bread: (
    <>
      <path d="M9 61q-1-19 28-36 25-16 40-5 15 12-1 32-18 20-48 24Q10 78 9 61Z" />
      <path d="M28 40q5 7 5 20m7-29q8 7 8 20m6-26q9 5 10 16M13 64q9 13 37-2" />
    </>
  ),
};
export function Drawing({ name = "basil", className = "" }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 92 92"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {art[name] || botanical}
    </svg>
  );
}
export function Seal() {
  return (
    <svg
      className="seal"
      role="img"
      aria-label="36ª posição no 50 Top Pizza Latin America 2026"
      viewBox="0 0 140 140"
    >
      <defs>
        <path
          id="seal-ring"
          d="M70,70m-54,0a54,54 0 1,1 108,0a54,54 0 1,1 -108,0"
        />
      </defs>
      <circle className="seal-paper" cx="70" cy="70" r="68" />
      <g fill="none" stroke="currentColor">
        <circle cx="70" cy="70" r="65" />
        <circle cx="70" cy="70" r="45" />
        <circle cx="70" cy="70" r="42" strokeDasharray="1 3" />
      </g>
      <text fill="currentColor" className="seal-rim">
        <textPath href="#seal-ring" textLength="338" lengthAdjust="spacing">
          50 TOP PIZZA · LATIN AMERICA ·{" "}
        </textPath>
      </text>
      <text
        x="70"
        y="78"
        textAnchor="middle"
        className="seal-rank"
        fill="currentColor"
      >
        36ª
      </text>
      <text
        x="70"
        y="96"
        textAnchor="middle"
        className="seal-year"
        fill="currentColor"
      >
        2026
      </text>
    </svg>
  );
}
