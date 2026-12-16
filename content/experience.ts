// Career history for the home page sequencer; one entry per role, newest first
export type Job = {
  company: string;
  role: string;
  start: number;
  end: number | "present";
  cto: boolean;
  result: string;
  image?: string;
};

export const timeline = { from: 2005, to: 2026 } as const;

export const experience: Job[] = [
  { company: "CYPHER Learning", role: "Lead Senior Software Engineer", start: 2024, end: "present", cto: false, result: "Cut engineering time and operating costs for mobile releases by more than 45%." },
  { company: "HempTemps & Vulcan Squad", role: "CTO", start: 2023, end: 2024, cto: true, result: "Ran platform strategy and engineering for a workforce management product." },
  { company: "City Furniture", role: "Senior Software Engineer and AI Lead Advocate", start: 2021, end: 2023, cto: false, result: "Halved product enrichment time and doubled the catalog." },
  { company: "Boca Code", role: "Lead Mobile Engineer, Senior Instructor", start: 2019, end: 2022, cto: false, result: "Mentored more than 150 engineers across 12 cohorts." },
  { company: "Legacy Research", role: "Full-stack and Mobile Engineer", start: 2018, end: 2021, cto: false, result: "Took the company from no mobile apps to more than seven." },
  { company: "Asoftio", role: "CTO and co-owner", start: 2017, end: 2018, cto: true, result: "Built marketing systems for more than 20,000 users." },
  { company: "ICP Miami & Mexico", role: "CTO and co-owner", start: 2014, end: 2017, cto: true, result: "Grew annual sales from under $500K to $3M." },
  { company: "Tira.D.Toss", role: "Co-owner", start: 2012, end: 2013, cto: true, result: "Co-owned and ran a Peruvian-Japanese restaurant in Doral, Florida.", image: "/img/tira-d-toss.webp" },
  { company: "Carnival Cruise Lines", role: "SME and Intranet Administrator", start: 2005, end: 2011, cto: false, result: "Moved the intranet for more than 7,000 employees to SharePoint." },
];
