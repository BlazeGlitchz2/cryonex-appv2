import type { CSSProperties } from "react";
import type { SubjectCode } from "@/lib/types/cryonex";

export function Wordmark({ symbolOnly = false }: { symbolOnly?: boolean }) {
  return (
    <span className="cx-mark">
      <svg aria-hidden="true" viewBox="0 0 40 40" width="36" height="36" fill="none">
        <path d="M35 7A18 18 0 1 0 35 33L28 26A8.6 8.6 0 1 1 28 14Z" fill="#2056d8" />
        <path d="M18 17h21l-7 7H18z" fill="currentColor" />
      </svg>
      {!symbolOnly && <span>Cryonex</span>}
    </span>
  );
}

const paper: Record<SubjectCode, [string, string]> = {
  english_0500: ["#dcf0df","#146144"],
  math_0580: ["#ffdfcd","#963617"],
  combined_0653: ["#e4dff7","#573589"],
  ict_0417: ["#d7e9ff","#1c4aaf"],
  biology_0610: ["#e8efb9","#425c0c"],
  physics_0625: ["#dce4ff","#204ab1"],
  chemistry_0620: ["#ffe8b3","#88460e"],
  business_0450: ["#ffdcdc","#90333d"],
  french_0520: ["#d1efe7","#0e6058"],
  urdu_0539: ["#f8dfc8","#85402a"],
  arabic_sa: ["#d5eade","#135945"],
  asl_ar: ["#e8dcfa","#6a3093"],
};
const nightPaper: Record<SubjectCode, [string, string]> = {
  english_0500: ["#163b31","#9ee4c5"],
  math_0580: ["#472f2b","#ffb995"],
  combined_0653: ["#372c51","#d6c1ff"],
  ict_0417: ["#193b56","#a5d6ff"],
  biology_0610: ["#2c391d","#d3e891"],
  physics_0625: ["#223962","#b4ceff"],
  chemistry_0620: ["#44351f","#ffda97"],
  business_0450: ["#452930","#ffb4b9"],
  french_0520: ["#153b3c","#91e4df"],
  urdu_0539: ["#442f24","#fcc6ae"],
  arabic_sa: ["#1c3930","#b0e1c7"],
  asl_ar: ["#3c294e","#e1b6ff"],
};
export function subjectInk(code: SubjectCode): CSSProperties {
  const [backgroundColor, color] = paper[code] ?? ["#dce4ff","#204ab1"];
  const [night, ink] = nightPaper[code] ?? nightPaper.physics_0625;
  return {
    backgroundColor: `light-dark(${backgroundColor}, ${night})`,
    color: `light-dark(${color}, ${ink})`,
  };
}

/** Ink illustrations drawn on the same 120 × 100 plate for shelves and study plans. */
export function SubjectPlate({ code }: { code: SubjectCode }) {
  const art = () => {
    switch (code) {
      case "physics_0625": return <>
        {[0, 60,120].map(a => <ellipse key={a} transform={`rotate(${a} 60 50)`} cx="60" cy="50" rx="51" ry="18" />)}
        <circle cx="60" cy="50" r="9" fill="currentColor" />
        <circle cx="18" cy="40" r="5" fill="currentColor" />
      </>;
      case "biology_0610": return <>
        <path d="M18 88Q48 67 67 12M38 68Q68 55 88 41M48 55Q45 41 32 36" />
        <path d="M54 44Q47 16 86 6Q82 40 54 44ZM54 60Q68 29 107 35Q97 62 54 60ZM41 54Q12 54 16 19Q42 29 41 54ZM33 73Q61 52 88 83Q58 99 33 73Z" fill="currentColor" />
      </>;
      case "math_0580": return <>
        <circle cx="51" cy="54" r="37" /><path d="M51 54 88 9 111 75Z" fill="currentColor" fillOpacity=".23"/>
        <path d="M5 8 110 75M12 77 98 24" strokeDasharray="3 5" /><circle cx="51" cy="54" r="4" fill="currentColor" />
      </>;
      case "combined_0653": return <>
        {[0,1,2,3,4,5].map(i => <ellipse key={i} cx={30+i*12} cy={50} rx="19" ry="39" transform={`rotate(20 ${30+i*12} 50)`}/>)}
      </>;
      case "chemistry_0620": return <>
        <path d="M42 10H76M49 10V40L22 78Q16 90 33 90H88Q103 90 97 78L69 40V10" />
        <path d="M35 61Q46 52 62 60T86 63L97 80Q102 89 87 89H32Q16 89 22 78Z" fill="currentColor"/>
        <circle cx="57" cy="43" r="4"/><circle cx="90" cy="26" r="9"/><circle cx="102" cy="9" r="3"/>
      </>;
      case "ict_0417": return <>
        <rect x="28" y="18" width="64" height="64" rx="7" /><rect x="40" y="30" width="40" height="40" rx="3" fill="currentColor" />
        {[0,1,2,3,4].map(i => <path key={i} d={`M${38+11*i} 7v11M${38+11*i} 82v11M17 ${28+11*i}h11M92 ${28+11*i}h11`}/>)}
      </>;
      case "business_0450": return <>
        <path d="M12 88H108M19 75V54H34V75ZM49 75V40H64V75ZM79 75V24H94V75Z" fill="currentColor"/>
        <path d="M13 43 48 26 57 30 93 8M78 7 93 8 89 19" />
      </>;
      case "english_0500": return <>
        <path d="M20 61Q20 15 60 15V28Q40 32 40 47A17 17 0 1 1 20 61ZM65 61Q65 15 105 15V28Q85 32 85 47A17 17 0 1 1 65 61Z" fill="currentColor"/>
      </>;
      case "french_0520": return <>
        <path d="M12 13H97V65H53L29 84V65H12Z"/><path d="M43 27 29 39 43 51M62 27 48 39 62 51M78 27 92 39 78 51" strokeWidth="5"/>
      </>;
      case "urdu_0539": case "arabic_sa": case "asl_ar": return <>
        <path d="M22 17H98V83H22Z" opacity=".3" strokeDasharray="3 6" />
        <text textAnchor="middle" x="60" y="65" fontSize="60" stroke="none" fill="currentColor">{code === "urdu_0539" ? "پ" : code === "arabic_sa" ? "ض" : "غ"}</text>
      </>;
    }
  };
  return (
    <svg viewBox="0 0 120 100" aria-hidden="true" className="subject-plate" stroke="currentColor" strokeWidth="2.5"
      strokeLinejoin="round" strokeLinecap="round" fill="none">
      {art()}
    </svg>
  );
}
