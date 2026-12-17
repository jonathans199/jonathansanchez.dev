// Content for /fractional-cto. Roles are listed without dates and alphabetically, on purpose
export type CtoRole = { company: string; role: string; about?: string; href?: string };

export const ctoRoles: CtoRole[] = [
  { company: "Asoftio", role: "CTO and co-owner", about: "Built marketing systems for more than 20,000 users." },
  { company: "Bundle IQ", role: "Interim CTO", about: "An AI knowledge platform that turns files, docs, email and video into answers you can trust." },
  { company: "FavePage", role: "Fractional CTO", about: "A social recommendation app for sharing favorite things with people you know and trust." },
  { company: "Forcoda", role: "Fractional CTO" },
  { company: "HempTemps & Vulcan Squad", role: "CTO", about: "Workforce platform. Set the platform strategy, built the product, and hired and mentored the team behind it.", href: "/projects/hemptemps-employment-platform" },
  { company: "ICP Miami & Mexico", role: "CTO and co-owner", about: "Heavy equipment parts distributor. Grew annual sales from under $500K to $3M." },
];

export const proof = [
  { value: "$3M", text: "Annual sales at ICP, up from under $500K." },
  { value: "150+", text: "Engineers mentored at Boca Code, across 12 cohorts." },
  { value: "45%+", text: "Less engineering time and operating cost for mobile releases at CYPHER Learning." },
  { value: "2×", text: "The catalog at City Furniture, with product enrichment time cut in half." },
];

export const aiWork = [
  { title: "A law firm that can ask its own files", text: "A retrieval-based AI assistant for a law firm, built with LangChain." },
  { title: "Interim CTO at Bundle IQ", text: "An AI knowledge platform: files, docs, email and video turned into cited answers." },
  { title: "AI Lead Advocate at City Furniture", text: "Senior Software Engineer and the company's AI lead advocate." },
];

// Jonathan's offer; each section stays hidden until it has entries
export const services: string[] = [];
export const engagements: { name: string; text: string }[] = [];
