// Only these finite, ordered tasks have a machine-checkable key. No substring
// matching, answer extraction from prose, or evaluation of user-supplied code.
type Format = "math" | "chem" | "words" | "arabic";
interface Field { label: string; accepted: string[]; marks: number; format: Format }
const field = (label: string, choices: string, marks = 1, format: Format = "math"): Field =>
  ({ label, accepted: choices.split("|"), marks, format });
const words = (name: string, choices: string) => field(name, choices, 1, "words");
const arabic = (name: string, choices: string) => field(name, choices, 1, "arabic");

export const answerChecks: Readonly<Record<string, readonly Field[]>> = {
  "math-ch3-angles-v1": [
    field("Exterior angle", "36°|36|36 degrees"),
    field("Division for the number of sides", "360/36|360°/36°|360/(180-144)"),
    field("Sides", "10|10 sides"),
  ],
  "math-ch3-angles-v2": [
    field("Calculation", "(8-2)*180|6*180|180*6|180*(8-2)|(8-2)*180°|6*180°"),
    field("Angle sum", "1080°|1080 degrees"),
  ],
  "math-ch3-circles-v1": [
    field("Radius with unit", "5 m|500 cm"),
    field("Area calculation in metres", "3.142*5^2|3.142*5*5|3.142*25|25*3.142|5^2*3.142|5*5*3.142"),
    field("Area in m² to one decimal place", "78.6 m²|78.6 m^2|78.6 square metres|78.6 square meters"),
  ],
  "math-ch5-fractions-v1": [
    field("Fraction of price paid", "80%|0.8|0.80|4/5|8/10"),
    field("Calculation", "480/0.8|480/0.80|480/(4/5)|480*5/4|480*100/80|480/80*100|480*1.25"),
    field("Original price in dollars", "$600|600|600 dollars|USD 600|600 USD"),
  ],
  "math-ch5-stdform-v1": [
    field("Product before normalising", "35*10^7|35e7"),
    field("Product in standard form", "3.5*10^8|3.5e8", 2),
  ],
  "math-ch5-stdform-v2": [field("Number in standard form", "4.2*10^-4|4.2e-4|4.2*10^(-4)", 2)],
  "bio-ch4-molecules-v2": [
    words("Proteins", "Amino acids|amino acid"),
    words("Fats", "Fatty acids and glycerol|glycerol and fatty acids|fatty acids + glycerol|glycerol + fatty acids|glycerol and three fatty acids|three fatty acids and glycerol"),
  ],
  "chem-ch4-formulae-v1": [field("Formula", "Al2(SO4)3", 2, "chem")],
  "chem-ch4-formulae-v2": [field("Balanced equation",
    "Mg + 2HCl → MgCl2 + H2|2HCl + Mg → MgCl2 + H2|Mg + 2HCl → H2 + MgCl2|2HCl + Mg → H2 + MgCl2|Mg(s) + 2HCl(aq) → MgCl2(aq) + H2(g)", 2, "chem")],
  "chem-ch5-calc-v1": [
    field("Volume in dm³", "0.025 dm³|0.025 dm^3|0.025 L|0.025 litres"),
    field("Amount of NaOH", "0.005 mol|0.005 moles|5 mmol|5*10^-3 mol"),
    field("Mass calculation in grams", "0.005*58.5|58.5*0.005|5*10^-3*58.5"),
    field("Mass of NaCl in grams", "0.2925 g|0.2925 grams"),
  ],
  "chem-ch5-calc-v2": [
    field("Calculation for volume", "0.25*24|24*0.25|24/4"),
    field("Volume with unit", "6 dm³|6 dm^3|6 L|6 litres|6 liters|6000 cm³|6000 cm^3"),
  ],
  "comb-p2-work-v1": [
    field("Work against gravity", "2400 J|2.4 kJ|2400 joules"),
    field("Power calculation in watts", "2400/12|(300*8)/12|300*8/12"),
    field("Useful power", "200 W|200 watts|0.2 kW"),
  ],
  "comb-p2-work-v2": [
    field("SI unit of work", "J|joule|joules|joule (J)|N m|N*m"),
    field("SI unit of power", "W|watt|watts|watt (W)|J/s|joules per second"),
  ],
  "comb-b45-bio-v2": [
    words("Reactants", "carbon dioxide + water|water + carbon dioxide|carbon dioxide and water|water and carbon dioxide"),
    words("Products", "glucose + oxygen|oxygen + glucose|oxygen and glucose|glucose and oxygen"),
  ],
  "comb-c34-chem-v2": [
    field("Sum of relative masses", "40+12+3*16|40+12+(3*16)|40+12+16*3|40+12+48|40+12+16+16+16|12+40+3*16"),
    field("Relative formula mass", "100"),
  ],
  "fr-verbs-partitifs-v1": [words("pain", "du|du pain"), words("eau", "de l’|de l’eau"), words("café, after pas", "de|de café|pas de café")],
  "fr-aliments-corps-v1": [words("dos", "au|au dos"),words("gorge", "à la|à la gorge"),words("yeux", "aux|aux yeux")],
  "fr-demonstratifs-v1": [words("repas", "ce|ce repas"),words("hôtel","cet|cet hôtel"),words("eau","cette|cette eau"),words("légumes","ces|ces légumes")],
  "ar-shart-tafdeel-v1": [arabic("المفضل", "الصبر"),arabic("اسم التفضيل", "أجمل"),arabic("المفضل عليه", "التسرع")],
  "ar-shart-tafdeel-v2": [arabic("أداة الشرط", "إنْ"),arabic("فعل الشرط", "تخلصْ"),arabic("جواب الشرط", "تنلْ|تنل رضا الله")],
  "ar-alif-layyinah-v2": [arabic("تصحيح الكلمة الأولى","أعيا"),arabic("تصحيح الكلمة الثانية","استدعى")],
};

// Do not apply a manual-review policy to user-imported or Physics exercises.
const included = new Set([
  "eng-reading",
  "eng-vocab",
  "eng-figurative",
  "eng-grammar",
  "eng-writing",
  "math-ch3-angles",
  "math-ch3-circles",
  "math-ch5-fractions",
  "math-ch5-stdform",
  "ict-ch4-networks",
  "ict-ch5-micro",
  "ict-ch18-db",
  "bus-ch4-objectives",
  "bus-ch5-hrm",
  "bus-ch6-org",
  "bio-ch4-molecules",
  "bio-ch5-enzymes",
  "bio-ch6-plant",
  "bio-ch7-human",
  "chem-ch3-bonding",
  "chem-ch4-formulae",
  "chem-ch5-calc",
  "comb-p2-work",
  "comb-b45-bio",
  "comb-c34-chem",
  "fr-verbs-partitifs",
  "fr-aliments-corps",
  "fr-demonstratifs",
  "fr-writing-repas",
  "urdu-tafheem",
  "urdu-mazmoon",
  "ar-reading-salman",
  "ar-hal-tamyeez",
  "ar-shart-tafdeel",
  "ar-alif-layyinah",
  "ar-tabeer",
  "asl-lesson9",
  "asl-lesson10"
]);
export function practiceMode(id: string) {
  if (Object.hasOwn(answerChecks,id)) return "fixed";
  if (/-v[12]$/.test(id) && included.has(id.slice(0,-3))) return "self";
  return "standard";
}
export function minimumAttemptLength(id: string) {
  return practiceMode(id) === "fixed" ? 1 : 8;
}
function normalise(raw:string, format:Format) {
  const value = raw.trim().normalize("NFC").replace(/[’‘]/g,"'").replace(/\s+/g," ");
  if (format === "arabic") return value.replace(/[\u0640\u064B-\u0652\u0670]/gu,"");
  if (format === "words") return value.toLowerCase();
  if (format === "chem") return value.replace(/[₀-₉]/g, c => String(c.charCodeAt(0)-8320))
    .replace(/->|⟶/g,"→").replace(/\s+/g,"");
  return value.replace(/([0-9])²/g,"$1^2").replace(/10([⁻⁺⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (_,digits:string) => "10^"+digits.normalize('NFKC'))
    .replace(/([mc]m|m|dm)([²³])/g,(_,unit:string,n:string)=>unit+"^"+n.normalize('NFKC'))
    .replace(/([mc]m|dm|m)([23])$/g,"$1^$2")
    .replace(/[−–]/g,"-").replace(/[×·]|(?<=\d)\s*[xX]\s*(?=\d)/g,"*")
    .replace(/÷/g,"/").replace(/(?<=\d)E(?=[+-]?\d)/g,"e")
    .replace(/(\d+)\.(\d*?[1-9])?0+\b/g,(_,whole:string,frac?:string)=>frac ? whole+"."+frac : whole)
    .replace(/(?<=\d)\s+(?=\d)/g,"_").replace(/\s+/g,"");
}

export function checkFields(id: string, attempt: string) {
  const fields = answerChecks[id];
  if (!Object.hasOwn(answerChecks,id)) return null;
  const source = attempt.trim();
  const lines = source.split(/\r?\n|;|؛/).map(v=>v.trim());
  if(id === "comb-b45-bio-v2" && lines.length===1) {
    const sides = source.split(/→|->|⟶/);
    if(sides.length===2) lines.splice(0,1,...sides);
  }
  if (lines.length !== fields.length) return null;
  return fields.map(({label,accepted,format,marks},index)=>{
    const prefix = label + ":";
    const literal = lines[index].startsWith(prefix) ? lines[index].slice(prefix.length) : lines[index];
    const given = normalise(literal,format);
    const precisionOK = id !== "math-ch3-circles-v1" || index !== 2 || /^\s*\d+\.\d(?!\d)/.test(literal);
    const matches = precisionOK && Boolean(given) && accepted.some(option=>normalise(option,format)===given);
    return {label, matches, marks};
  });
}

export interface SelfCheck {
  review: "self-check";
  verdict: "Self-check";
  fixRule: string;
  reason: string;
  checkAgain: string[];
  marksAwarded: null;
  maxMarks: null;
  loggedToLedger: false;
  primaryErrorTag: null;
  rubricTicks: [];
  commandWordAlert: null;
  missingUnitsAlert: null;
}

export function selfCheck(reason:string, checkAgain:string[]=[]):SelfCheck {
  return {review:"self-check", verdict:"Self-check", fixRule:reason, reason, checkAgain, marksAwarded:null, maxMarks:null, loggedToLedger:false,
    primaryErrorTag:null, rubricTicks:[], commandWordAlert:null, missingUnitsAlert:null};
}
