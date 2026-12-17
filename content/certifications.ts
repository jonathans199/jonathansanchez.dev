// Certifications for /certifications, /experience and the home page's Person data; add one entry per certification
export type Certification = {
  name: string;
  issuer: string;
  about: string; // one line on what the certification covers
  year?: number;
  url?: string; // public credential link, e.g. Credly or the issuer's verify page
};

export const certifications: Certification[] = [
  { name: "AWS Certified Developer – Associate", issuer: "Amazon Web Services", about: "Validates building, deploying and debugging applications on AWS, from serverless functions to managed databases." },
  { name: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", about: "Validates a working knowledge of the AWS cloud: its core services, security, pricing and architecture." },
  { name: "Full-Stack Web Development", issuer: "Wyncode Academy", about: "An intensive full-stack program covering Ruby on Rails, React, UX/UI design and agile methods." },
  { name: "Project Management Certification", issuer: "Florida International University", about: "Project management fundamentals, earned alongside a BS in Management Information Systems." },
  { name: "MCSA: Microsoft Certified Systems Administrator", issuer: "Microsoft", about: "Validates installing, configuring and administering Microsoft Windows Server environments." },
  { name: "MCP: Microsoft Certified Professional", issuer: "Microsoft", about: "Microsoft's core professional credential, validating hands-on expertise with Microsoft technologies." },
  { name: "Microsoft Office Master", issuer: "Microsoft", about: "The highest Microsoft Office Specialist level, earned across several expert-level Office exams." },
  { name: "CompTIA A+", issuer: "CompTIA", about: "The industry standard for IT support: hardware, operating systems, troubleshooting and security basics." },
  { name: "CompTIA Network+", issuer: "CompTIA", about: "Validates designing, configuring and troubleshooting wired and wireless networks." },
  { name: "ITIL", issuer: "ITIL", about: "A globally recognized framework for IT service management: aligning IT services with business needs." },
];

/** Dated certifications newest first, then undated ones in file order. */
export const sortedCertifications = [...certifications].sort((a, b) => (b.year ?? 0) - (a.year ?? 0));
