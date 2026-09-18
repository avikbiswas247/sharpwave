export interface NavItem {
  label: string;
  href: string;
  targetId: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "WORK", href: "#portfolio", targetId: "portfolio" },
  { label: "SERVICES", href: "#services", targetId: "services" },
  { label: "ABOUT", href: "#about", targetId: "about" },
  { label: "PROCESS", href: "#process", targetId: "process" },
  { label: "CONTACT", href: "#contact", targetId: "contact" },
];

export const SOCIAL_LINKS = [
  { label: "LINKEDIN", href: "https://linkedin.com" },
  { label: "TWITTER", href: "https://twitter.com" },
  { label: "INSTAGRAM", href: "https://instagram.com" },
  { label: "DRIBBBLE", href: "https://dribbble.com" },
];

export const LEGAL_LINKS = [
  { label: "PRIVACY POLICY", href: "#privacy" },
  { label: "TERMS OF SERVICE", href: "#terms" },
];
