// Certifications for /experience; add one line per new certification, newest first is sorted automatically
export type Certification = {
  name: string;
  issuer: string;
  year?: number;
  url?: string; // public credential link, e.g. Credly or the issuer's verify page
};

export const certifications: Certification[] = [
  { name: "AWS Certified Developer – Associate", issuer: "Amazon Web Services" },
  { name: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services" },
  { name: "Full-Stack Web Development", issuer: "Wyncode Academy", year: 2017 },
  { name: "Project Management Certification", issuer: "Florida International University" },
  { name: "MCSA: Microsoft Certified Systems Administrator", issuer: "Microsoft" },
  { name: "MCP: Microsoft Certified Professional", issuer: "Microsoft" },
  { name: "Microsoft Office Master", issuer: "Microsoft" },
  { name: "CompTIA A+", issuer: "CompTIA" },
  { name: "CompTIA Network+", issuer: "CompTIA" },
  { name: "ITIL", issuer: "ITIL" },
];

/** Dated certifications newest first, then undated ones in file order. */
export const sortedCertifications = [...certifications].sort((a, b) => (b.year ?? 0) - (a.year ?? 0));
