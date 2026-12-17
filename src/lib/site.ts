export const site = {
  name: "Jonathan Sanchez",
  url: "https://www.jonathansanchez.dev",
  title: "Jonathan Sanchez, engineering leader",
  description:
    "Engineering leader who builds teams and ships products. Former CTO and business co-owner, from workforce software to heavy equipment.",
  social: [
    { label: "GitHub", href: "https://github.com/jonathans199" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/jonathansanchez199/" },
    { label: "Medium", href: "https://medium.com/@jonathans199" },
  ],
};

export const nav = [
  { href: "/projects", label: "Work" },
  { href: "/experience", label: "Experience" },
  { href: "/fractional-cto", label: "Fractional CTO", wideOnly: true },
  { href: "/tech", label: "Tech", desktopOnly: true },
  { href: "/blog", label: "Blog", desktopOnly: true },
];

export const footerNav = [
  ...nav.map(({ href, label }) => ({ href, label })),
  { href: "/collaborations", label: "Collaborations" },
  { href: "/community", label: "Community" },
  { href: "/projects/react-native-image-gallery-swiper", label: "Packages" },
  { href: "/drum-machine", label: "Drum machine" },
  { href: "/privacy-policy", label: "Privacy policy" },
];

export const SCHEME_KEY = "scheme";
export const schemes = [
  { id: "blue-coral", label: "Blue and coral", a: "#5aa9ff", b: "#ff7d5c" },
  { id: "pink-cyan", label: "Pink and cyan", a: "#ff5fa2", b: "#3fd6e0" },
  { id: "teal-coral", label: "Teal and coral", a: "#2fd6c3", b: "#ff6f61" },
] as const;
export type SchemeId = (typeof schemes)[number]["id"];
export const DEFAULT_SCHEME: SchemeId = "blue-coral";

// Runs in <head> before paint so a saved scheme never flashes the default
export const schemeScript = `(function(){try{var s=localStorage.getItem(${JSON.stringify(SCHEME_KEY)});if(${JSON.stringify(schemes.map((s) => s.id))}.indexOf(s)>-1)document.documentElement.setAttribute("data-scheme",s)}catch(e){console.error("Saved color scheme is unavailable",e)}})()`;
