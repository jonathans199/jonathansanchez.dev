// Technologies that get their own page; add one entry and /tech/<slug> builds itself
export const TECH_KINDS = ["AI", "Languages", "Frontend", "Mobile", "Backend", "Data", "Cloud and tooling", "Commerce and CMS", "Design"] as const;
export type TechKind = (typeof TECH_KINDS)[number];

export type Tech = { name: string; slug: string; kind: TechKind; icon?: string };

const i = (f: string) => `/img/tech-icons/${f}.svg`;

export const tech: Tech[] = [
  { name: "TypeScript", slug: "typescript", kind: "Languages", icon: i("typescript-plain") },
  { name: "Swift", slug: "swift", kind: "Languages", icon: i("apple-original") },
  { name: "Kotlin", slug: "kotlin", kind: "Languages", icon: i("android-plain") },
  { name: "PHP", slug: "php", kind: "Languages" },
  { name: "React", slug: "react", kind: "Frontend", icon: i("react-original") },
  { name: "Next.js", slug: "nextjs", kind: "Frontend", icon: i("nextjs-plain") },
  { name: "Vue", slug: "vue", kind: "Frontend", icon: i("vuejs-original") },
  { name: "Tailwind CSS", slug: "tailwind-css", kind: "Frontend", icon: i("tailwindcss-original") },
  { name: "Redux", slug: "redux", kind: "Frontend" },
  { name: "React Native", slug: "react-native", kind: "Mobile", icon: i("reactnative-original") },
  { name: "Expo", slug: "expo", kind: "Mobile", icon: i("expo-original") },
  { name: "Cordova", slug: "cordova", kind: "Mobile" },
  { name: "Node.js", slug: "nodejs", kind: "Backend", icon: i("nodejs-plain") },
  { name: "Express", slug: "express", kind: "Backend", icon: i("express-original") },
  { name: "GraphQL", slug: "graphql", kind: "Backend" },
  { name: "tRPC", slug: "trpc", kind: "Backend" },
  { name: "Ruby on Rails", slug: "ruby-on-rails", kind: "Backend", icon: i("rails-plain") },
  { name: "Prisma", slug: "prisma", kind: "Backend" },
  { name: "MongoDB", slug: "mongodb", kind: "Data", icon: i("mongodb-plain") },
  { name: "PostgreSQL", slug: "postgresql", kind: "Data", icon: i("postgresql-plain") },
  { name: "Firebase", slug: "firebase", kind: "Data", icon: i("firebase-plain") },
  { name: "AWS", slug: "aws", kind: "Cloud and tooling", icon: i("amazonwebservices-plain-wordmark") },
  { name: "Google Cloud", slug: "google-cloud", kind: "Cloud and tooling", icon: i("googlecloud-plain") },
  { name: "Vercel", slug: "vercel", kind: "Cloud and tooling" },
  { name: "Turborepo", slug: "turborepo", kind: "Cloud and tooling" },
  { name: "Shopify Plus", slug: "shopify-plus", kind: "Commerce and CMS" },
  { name: "Stripe", slug: "stripe", kind: "Commerce and CMS" },
  { name: "WordPress", slug: "wordpress", kind: "Commerce and CMS" },
  { name: "Illustrator", slug: "illustrator", kind: "Design" },
  { name: "Photoshop", slug: "photoshop", kind: "Design" },
];
