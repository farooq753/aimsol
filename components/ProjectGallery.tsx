"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { IllustrativeImage } from "@/components/IllustrativeImage";
import { projectCategories, projects } from "@/content/projects";

export function ProjectGallery({ limit }: { limit?: number }) {
  const [category, setCategory] = useState<string>("All");
  const filtered = useMemo(() => {
    const list =
      category === "All" ? projects : projects.filter((project) => project.category === category);
    return typeof limit === "number" ? list.slice(0, limit) : list;
  }, [category, limit]);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Project categories">
        {["All", ...projectCategories].map((item) => (
          <button
            key={item}
            type="button"
            role="tab"
            aria-selected={category === item}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              category === item
                ? "bg-corporate text-white"
                : "bg-white text-ink ring-1 ring-line hover:ring-corporate"
            }`}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>
      {filtered.length === 0 ? (
        <p className="mt-8 rounded-3xl bg-white p-8 text-muted">
          No placeholder projects are listed in this category yet.
        </p>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((project) => (
            <article
              key={project.slug}
              className="overflow-hidden rounded-3xl border border-line bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <IllustrativeImage
                src={project.image.src}
                alt={project.image.alt}
                className="[&>div]:aspect-[4/3]"
                caption={false}
              />
              <div className="p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-corporate">
                  {project.category}
                </p>
                <h3 className="mt-2 text-xl font-semibold text-ink">{project.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{project.summary}</p>
                <Link
                  href={`/projects/${project.slug}`}
                  className="mt-4 inline-flex text-sm font-semibold text-corporate hover:text-electric"
                >
                  View placeholder details
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
