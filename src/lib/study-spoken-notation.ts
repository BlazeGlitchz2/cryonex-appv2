const units: Record<string, string> = {
  "N m": "newton metres", "N/m": "newtons per metre", "N/kg": "newtons per kilogram",
  "m/s²": "metres per second squared", "m/s": "metres per second", "g/mol": "grams per mole",
  "cm²": "square centimetres", "m²": "square metres", "cm³": "cubic centimetres", "m³": "cubic metres",
  N: "newtons", J: "joules", W: "watts", "kJ": "kilojoules", "kW": "kilowatts",
  cm: "centimetres", m: "metres", mm: "millimetres", s: "seconds", g: "grams", kg: "kilograms", mol: "moles",
};

// Read common notation from the published lessons; never send raw TeX to TTS.
export function speakNotation(text: string): string {
  return text
    .replace(/\$(.*?)\$/g, "$1")
    .replace(/\\(?:text|mathrm)\{([^{}]*)\}/g, " $1")
    .replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, " $1 divided by $2 ")
    .replace(/\\sqrt\{([^{}]+)\}/g, " square root of $1 ")
    .replace(/\\(?:times|cdot)|×/g, " times ").replace(/\\div|÷/g, " divided by ")
    .replace(/\\Sigma/g, "sum of ").replace(/\\approx|≈/g, " is about ")
    .replace(/\\Delta/g, "change in ").replace(/\\pi\b|π/g, " pi ").replace(/\\theta\b/g, " theta ")
    .replace(/\\eta\b/g, " efficiency ").replace(/\\le\b/g, " less than or equal to ")
    .replace(/\\to\b|→/g, " gives ").replace(/\^?\{?\\circ\}?|°/g, " degrees ")
    .replace(/_\{?\s*ACW\}?/g, " anticlockwise").replace(/_\{?\s*CW\}?/g, " clockwise")
    .replace(/\^\{?2\}?(?!\d)/g, "²").replace(/\^\{?3\}?(?!\d)/g, "³")
    .replace(/\\[,; ]|[{}$]/g, " ").replace(/\s+/g, " ")
    .replace(/(\d)\s*(N m|N\/m|N\/kg|m\/s²?|g\/mol|cm[²³]?|mm|m[²³]?|kg|kJ|kW|mol|[NJWsg])(?![a-zA-Z])/g,
      (_, n: string, unit: string) => n + " " + units[unit])
    .replace(/½/g, " one half ").replace(/√/g, " square root of ").replace(/Δ/g, " change in ").replace(/⁴/g, " to the fourth ").replace(/⁵/g, " to the fifth ").replace(/⁷/g, " to the seventh ")
    .replace(/Mg²⁺/g, "magnesium two plus").replace(/Cl⁻/g, "chloride minus")
    .replace(/Al³⁺/g, "aluminium three plus").replace(/O²⁻/g, "oxide two minus")
    .replace(/Pb²⁺/g, "lead two plus").replace(/Na⁺/g, "sodium plus").replace(/2e⁻/g, "two electrons")
    .replace(/MgCl₂/g, "M G C L two").replace(/Al₂O₃/g, "A L two O three")
    .replace(/⁻/g, " minus ").replace(/⁺/g, " plus ").replace(/²/g, " squared ").replace(/³/g, " cubed ")
    .replace(/(\d)\^(-?\d+)/g, "$1 to the power of $2").replace(/___+/g, " blank ")
    .replace(/=/g, " equals ").replace(/\+/g, " plus ").replace(/−|(?<=\d)-(?=\d)/g, " minus ")
    .replace(/\s+/g, " ").replace(/ ([.,;!?])/g, "$1").trim();
}
