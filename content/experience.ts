// Career history for the home page sequencer; one entry per role, newest first
export type Job = {
  company: string;
  role: string;
  start: number;
  end: number | "present";
  cto: boolean;
  result: string;
  highlights?: string[];
};

export const timeline = { from: 2005, to: 2026 } as const;

export const experience: Job[] = [
  { company: "CYPHER Learning", role: "Lead Senior Software Engineer", start: 2024, end: "present", cto: false, result: "Leads a team of 10 across the US, Romania and India on an AI learning platform with about 2M monthly users.", highlights: ["Works on CYPHER Agent, the platform's AI that builds courses from a company's own content.", "Full stack: Ruby on Rails back end, React and React Native front ends, shipped through AWS and Azure pipelines.", "Rebuilt the iOS and Android release process, cutting engineering time and cost per release by more than 45%.", "The platform serves 700+ enterprise customers in more than 50 languages."] },
  { company: "HempTemps & Vulcan Squad", role: "CTO", start: 2023, end: 2024, cto: true, result: "Ran platform strategy and engineering for a workforce management product.", highlights: ["Helped grow the company to a valuation above $5M before it dissolved.", "Built a cloud-native platform on Node.js, TypeScript and React, with microservices on GCP and automated deployments.", "Hired, onboarded and mentored the engineering team, and ran its agile process."] },
  { company: "City Furniture", role: "Senior Software Engineer and AI Lead Advocate", start: 2021, end: 2023, cto: false, result: "Halved product enrichment time, doubled the catalog and helped lift online sales 60%.", highlights: ["Led the Akeneo PIM rollout across the e-commerce platform and its API microservices.", "Doubled the SKU and attribute count in 12 months.", "Built Next.js and Node.js services on AWS with Jenkins CI/CD.", "Subject expert for internal apps and private npm packages; mentored and onboarded engineers."] },
  { company: "Boca Code", role: "Lead Mobile Engineer, Senior Instructor", start: 2019, end: 2022, cto: false, result: "Mentored more than 150 engineers across 12 cohorts.", highlights: ["Grew cohorts from 4 to 15 students, adding more than $1M in revenue.", "Led client web and mobile projects and shipped apps to the App Store and Google Play."] },
  { company: "Legacy Research", role: "Full-stack and Mobile Engineer", start: 2018, end: 2021, cto: false, result: "Took the company from no mobile apps to more than seven.", highlights: ["Turned a company with no mobile presence into a revenue-generating portfolio of apps.", "Owned App Store and Google Play releases, and push notifications with Airship and Firebase.", "Scaled Node.js APIs and MongoDB on AWS."] },
  { company: "Asoftio", role: "CTO and co-owner", start: 2017, end: 2018, cto: true, result: "Built marketing systems for more than 20,000 users." },
  { company: "ICP Miami & Mexico", role: "CTO and co-owner", start: 2014, end: 2017, cto: true, result: "Grew annual sales from under $500K to $3M.", highlights: ["Led the company's move online with a custom e-commerce and member platform.", "Automated its marketing workflows."] },
  { company: "Tira.D.Toss", role: "Co-owner", start: 2012, end: 2013, cto: true, result: "Co-owned and ran a Peruvian-Japanese restaurant in Doral, Florida." },
  { company: "Carnival Cruise Lines", role: "SME and Intranet Administrator", start: 2005, end: 2011, cto: false, result: "Moved the intranet for more than 7,000 employees to SharePoint.", highlights: ["Oversaw system deployments and QA and UAT testing.", "Linked technical support and data management, and ran internal web pages and domain security."] },
];
