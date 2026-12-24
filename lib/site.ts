export const site = {
  name: "AIM Solution",
  tagline: "ATM infrastructure, maintenance, supply, renovation, and cash handling.",
  description:
    "AIM Solution provides ATM maintenance, equipment supply, site renovation, and cash handling solutions for banks, financial institutions, ATM operators, and corporate clients.",
  contact: {
    emailLabel: "Email to be confirmed",
    phoneLabel: "Phone number to be confirmed",
    addressLabel: "Office address to be confirmed",
    mapLabel: "Map location to be confirmed",
    socialLabel: "Social profiles to be confirmed",
  },
  formNotice:
    "No mailbox is connected yet. A successful submission is checked on this website and is not delivered to a real inbox.",
} as const;

export const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  {
    href: "/services",
    label: "Services",
    children: [
      { href: "/services", label: "All Services" },
      { href: "/services/atm-maintenance", label: "ATM Maintenance" },
      { href: "/services/atm-sales-supply", label: "ATM Sales & Supply" },
      { href: "/services/atm-site-renovation", label: "ATM Site Renovation" },
      { href: "/services/cash-handling-machines", label: "Cash Handling Machines" },
      { href: "/services/mobile-assembling-unit", label: "Mobile Assembling Unit" },
    ],
  },
  { href: "/industries", label: "Industries" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact Us" },
] as const;

export const footerQuickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/industries", label: "Industries" },
  { href: "/projects", label: "Projects" },
  { href: "/expertise", label: "Our Expertise" },
  { href: "/contact", label: "Contact Us" },
  { href: "/request-a-quote", label: "Request a Quote" },
] as const;

export const quoteServices = [
  "ATM Maintenance",
  "ATM Sales & Supply",
  "ATM Site Renovation",
  "Cash Handling Machines",
  "Mobile Assembling Unit",
  "Other Services",
] as const;

export type QuoteService = (typeof quoteServices)[number];
