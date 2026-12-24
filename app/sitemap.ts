import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { services } from "@/content/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "/",
    "/about",
    "/services",
    "/industries",
    "/projects",
    "/expertise",
    "/contact",
    "/request-a-quote",
    ...services.map((service) => service.href),
    ...projects.map((project) => `/projects/${project.slug}`),
  ];

  return routes.map((path) => ({
    url: path,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
