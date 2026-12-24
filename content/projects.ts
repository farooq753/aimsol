import { images } from "@/lib/images";

export const projectCategories = [
  "ATM Installation",
  "ATM Maintenance",
  "ATM Booth Renovation",
  "Banking Site Development",
  "Cash Handling Machine Installation",
] as const;

export type ProjectCategory = (typeof projectCategories)[number];

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  summary: string;
  image: (typeof images)[keyof typeof images];
  overview: string;
  scope: string[];
};

export const projects: Project[] = [
  {
    slug: "placeholder-atm-installation",
    title: "Placeholder: ATM Installation",
    category: "ATM Installation",
    summary:
      "Placeholder gallery item for ATM installation. Real project information has not been supplied.",
    image: images.installation,
    overview:
      "This page is a placeholder. It does not describe a completed AIM Solution project, client, location, or outcome. It exists so the portfolio structure can be reviewed until real project information is provided.",
    scope: [
      "Illustrative category: ATM installation",
      "Related service: ATM Maintenance and ATM Sales & Supply",
      "Status: awaiting real project information",
    ],
  },
  {
    slug: "placeholder-atm-maintenance",
    title: "Placeholder: ATM Maintenance",
    category: "ATM Maintenance",
    summary:
      "Placeholder gallery item for ATM maintenance. Real project information has not been supplied.",
    image: images.maintenance,
    overview:
      "This page is a placeholder. It does not describe a completed AIM Solution project, client, location, or outcome. It exists so the portfolio structure can be reviewed until real project information is provided.",
    scope: [
      "Illustrative category: ATM maintenance",
      "Related service: ATM Maintenance Services",
      "Status: awaiting real project information",
    ],
  },
  {
    slug: "placeholder-atm-booth-renovation",
    title: "Placeholder: ATM Booth Renovation",
    category: "ATM Booth Renovation",
    summary:
      "Placeholder gallery item for ATM booth renovation. Real project information has not been supplied.",
    image: images.booth,
    overview:
      "This page is a placeholder. It does not describe a completed AIM Solution project, client, location, or outcome. It exists so the portfolio structure can be reviewed until real project information is provided.",
    scope: [
      "Illustrative category: ATM booth renovation",
      "Related service: ATM Site Renovation",
      "Status: awaiting real project information",
    ],
  },
  {
    slug: "placeholder-banking-site-development",
    title: "Placeholder: Banking Site Development",
    category: "Banking Site Development",
    summary:
      "Placeholder gallery item for banking site development. Real project information has not been supplied.",
    image: images.site,
    overview:
      "This page is a placeholder. It does not describe a completed AIM Solution project, client, location, or outcome. It exists so the portfolio structure can be reviewed until real project information is provided.",
    scope: [
      "Illustrative category: banking site development",
      "Related service: ATM Site Renovation",
      "Status: awaiting real project information",
    ],
  },
  {
    slug: "placeholder-cash-handling-installation",
    title: "Placeholder: Cash Handling Machine Installation",
    category: "Cash Handling Machine Installation",
    summary:
      "Placeholder gallery item for cash handling machine installation. Real project information has not been supplied.",
    image: images.cash,
    overview:
      "This page is a placeholder. It does not describe a completed AIM Solution project, client, location, or outcome. It exists so the portfolio structure can be reviewed until real project information is provided.",
    scope: [
      "Illustrative category: cash handling machine installation",
      "Related service: Cash Handling Machines",
      "Status: awaiting real project information",
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
