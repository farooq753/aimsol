import { images } from "@/lib/images";

export type ServiceItem = {
  slug: string;
  href: string;
  title: string;
  shortTitle: string;
  summary: string;
  hero: string;
  image: (typeof images)[keyof typeof images];
  intro: string[];
  capabilities: { title: string; description: string }[];
  benefits: string[];
  forthcoming?: boolean;
};

export const services: ServiceItem[] = [
  {
    slug: "atm-maintenance",
    href: "/services/atm-maintenance",
    title: "ATM Maintenance Services",
    shortTitle: "ATM Maintenance",
    summary:
      "Preventive and corrective maintenance, repair, installation, relocation, and technical support for ATM fleets.",
    hero: "Keep ATM networks available with structured technical maintenance.",
    image: images.maintenance,
    intro: [
      "ATM Maintenance & Technical Services cover the practical work required to keep machines available, secure, and ready for customer use.",
      "AIM Solution supports banks, financial institutions, ATM operators, and corporate clients with inspection, repair, hardware replacement, installation, relocation, and ongoing technical support.",
    ],
    capabilities: [
      {
        title: "Preventive Maintenance",
        description:
          "Scheduled inspection and servicing intended to reduce avoidable faults and keep machines in working order.",
      },
      {
        title: "Corrective Maintenance",
        description:
          "Response work after a fault is reported, focused on restoring the machine to a usable condition.",
      },
      {
        title: "ATM Repair",
        description:
          "Repair of mechanical, electrical, and operational faults identified during inspection or a service call.",
      },
      {
        title: "Technical Troubleshooting",
        description:
          "Structured diagnosis of hardware, connectivity, and machine-behaviour issues before parts are replaced.",
      },
      {
        title: "Hardware Replacement",
        description:
          "Replacement of failed or worn components with suitable ATM hardware and spare parts.",
      },
      {
        title: "ATM Installation",
        description:
          "Physical installation and commissioning of machines at prepared ATM sites.",
      },
      {
        title: "ATM Relocation",
        description:
          "Careful decommissioning, movement, and reinstallation of machines when a site changes.",
      },
      {
        title: "Technical Support",
        description:
          "Ongoing technical assistance for operators who need a clear point of contact for ATM issues.",
      },
    ],
    benefits: [
      "A single service path covering inspection, repair, and support.",
      "Work planned around site access and operational requirements.",
      "Clear distinction between preventive care and corrective repair.",
      "Support that can sit alongside supply, renovation, and cash equipment needs.",
    ],
  },
  {
    slug: "atm-sales-supply",
    href: "/services/atm-sales-supply",
    title: "ATM Sales & Supply",
    shortTitle: "ATM Sales & Supply",
    summary:
      "New and refurbished ATM machines, hardware, spare parts, procurement, deployment, and upgrades.",
    hero: "Source, prepare, and deploy ATM equipment for banking operations.",
    image: images.sales,
    intro: [
      "ATM Machines Sales & Supply covers equipment selection, procurement, and handover for organisations that need machines, hardware, or spare parts.",
      "AIM Solution can support new machines, refurbished machines, ATM hardware, spare parts, equipment procurement, installation and deployment, and ATM upgrades.",
    ],
    capabilities: [
      {
        title: "New ATM Machines",
        description:
          "Supply of new ATM machines matched to the intended site and operating requirements.",
      },
      {
        title: "Refurbished ATM Machines",
        description:
          "Supply of refurbished machines where a prepared, previously used unit is the appropriate option.",
      },
      {
        title: "ATM Hardware",
        description:
          "Hardware associated with ATM operation, including components required for installation or replacement.",
      },
      {
        title: "ATM Spare Parts",
        description:
          "Spare parts to support maintenance programmes and keep machines serviceable.",
      },
      {
        title: "Equipment Procurement",
        description:
          "Procurement support that gathers the machines, hardware, and parts required for a project.",
      },
      {
        title: "Installation & Deployment",
        description:
          "Delivery, installation, and deployment of supplied equipment at the client site.",
      },
      {
        title: "ATM Upgrades",
        description:
          "Upgrade work that refreshes existing machines or supporting hardware where replacement is not required.",
      },
    ],
    benefits: [
      "Equipment supply connected to installation and later maintenance.",
      "Options for new, refurbished, upgrade, and spare-part requirements.",
      "Procurement organised around the site and the operating brief.",
      "A quote path for machines, parts, or a combined supply-and-deploy request.",
    ],
  },
  {
    slug: "atm-site-renovation",
    href: "/services/atm-site-renovation",
    title: "ATM Site Renovation",
    shortTitle: "ATM Site Renovation",
    summary:
      "Booth renovation, bank site works, civil, electrical, lighting, air conditioning, and security infrastructure.",
    hero: "Prepare and renew ATM sites so machines can operate in a finished environment.",
    image: images.renovation,
    intro: [
      "ATM Site Renovation & Development covers the physical setting of an ATM: the booth, the bank site, and the services that make the location usable.",
      "AIM Solution supports ATM booth renovation, bank site renovation, civil works, interior and exterior development, flooring and ceiling, electrical works, lighting, air conditioning, CCTV and security infrastructure, and complete ATM site development.",
    ],
    capabilities: [
      {
        title: "ATM Booth Renovation",
        description:
          "Renewal of booth finishes, layout, and presentation so the ATM setting is fit for public use.",
      },
      {
        title: "Bank Site Renovation",
        description:
          "Renovation work on bank sites that host ATM or related customer-facing equipment.",
      },
      {
        title: "Civil Works",
        description:
          "Civil preparation required before finishes, services, and equipment installation can proceed.",
      },
      {
        title: "Interior & Exterior Development",
        description:
          "Interior and exterior development of the ATM setting, including presentation and access.",
      },
      {
        title: "Flooring & Ceiling",
        description:
          "Flooring and ceiling works that complete the enclosed ATM environment.",
      },
      {
        title: "Electrical Works",
        description:
          "Electrical works required to power machines, lighting, and supporting site systems.",
      },
      {
        title: "Lighting Installation",
        description:
          "Lighting installation for booths, ATM rooms, and related customer areas.",
      },
      {
        title: "Air Conditioning",
        description:
          "Air conditioning provision to support equipment and a usable site environment.",
      },
      {
        title: "CCTV & Security Infrastructure",
        description:
          "CCTV and security infrastructure associated with ATM site protection.",
      },
      {
        title: "Complete ATM Site Development",
        description:
          "Coordinated development of a complete ATM site, from preparation through finished handover.",
      },
    ],
    benefits: [
      "Site works planned around the machine, access, and customer environment.",
      "Renovation and complete site development available as distinct scopes.",
      "Services, lighting, climate, and security treated as part of the site, not afterthoughts.",
      "A practical route from inspection to a finished ATM location.",
    ],
  },
  {
    slug: "cash-handling-machines",
    href: "/services/cash-handling-machines",
    title: "Cash Handling Machines",
    shortTitle: "Cash Handling Machines",
    summary:
      "Counting, sorting, detection, authentication, cash processing, and related installation and maintenance.",
    hero: "Equip cash operations with counting, sorting, detection, and processing machines.",
    image: images.cash,
    intro: [
      "Cash Handling Machines & Equipment support organisations that count, sort, detect, authenticate, and process currency.",
      "AIM Solution supplies and supports cash counting machines, banknote sorting machines, currency detection machines, cash processing equipment, currency authentication machines, cash management equipment, and installation and maintenance.",
    ],
    capabilities: [
      {
        title: "Cash Counting Machines",
        description:
          "Machines used to count banknotes in banking, cash office, and corporate cash environments.",
      },
      {
        title: "Banknote Sorting Machines",
        description:
          "Sorting machines that separate notes according to the operating process of the cash team.",
      },
      {
        title: "Currency Detection Machines",
        description:
          "Detection equipment used as part of a controlled cash-checking process.",
      },
      {
        title: "Cash Processing Equipment",
        description:
          "Equipment that supports higher-volume cash processing workflows.",
      },
      {
        title: "Currency Authentication Machines",
        description:
          "Authentication machines used to support checks on the genuineness of currency.",
      },
      {
        title: "Cash Management Equipment",
        description:
          "Related cash management equipment that supports organised cash operations.",
      },
      {
        title: "Installation & Maintenance",
        description:
          "Installation and maintenance of cash handling machines after supply.",
      },
    ],
    benefits: [
      "Cash equipment considered together with installation and later maintenance.",
      "Coverage from counting and sorting through detection and authentication.",
      "Support for banks, cash management businesses, and corporate cash operations.",
      "A quote path for equipment only, or for supply with installation.",
    ],
  },
  {
    slug: "mobile-assembling-unit",
    href: "/services/mobile-assembling-unit",
    title: "Mobile Assembling Unit",
    shortTitle: "Mobile Assembling Unit",
    summary:
      "Service details are forthcoming. This page is a labeled placeholder until the service information is supplied.",
    hero: "Service details are forthcoming.",
    image: images.installation,
    forthcoming: true,
    intro: [
      "Mobile Assembling Unit has been added to the AIM Solution website. The service details have not been supplied yet.",
      "This page is a labeled placeholder. It does not list capabilities, locations, clients, response times, certifications, or project claims. The page will be updated when those details are provided.",
    ],
    capabilities: [],
    benefits: [],
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
