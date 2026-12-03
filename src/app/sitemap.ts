import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { projects } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/projects",
    "/vulnerability-research",
    "/security-lab",
    "/security-posture",
    "/about",
    "/contact",
  ].map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.7,
  }));

  // Case-study pages that actually exist under app/projects/. Deliberately an
  // explicit list rather than deriving it: `caseStudy` only gates the button on
  // ProjectCard, and it is false for endopima-kenya even though that page
  // exists, while ncompress has no page at all. Deriving from that flag would
  // drop a live URL and publish a 404.
  //
  // Note: /projects/portfolio is not covered here and never was -- that entry
  // lives in the separate `portfolioProject` export rather than in `projects[]`,
  // so it has never been emitted into the sitemap.
  const CASE_STUDY_SLUGS = [
    "orbitdesk",
    "chokepoint",
    "android-reset-lab",
    "android-device-management-tool",
    "endopima-kenya",
  ];

  const projectRoutes = projects
    .filter((p) => CASE_STUDY_SLUGS.includes(p.slug))
    .map((p) => ({
      url: `${site.url}/projects/${p.slug}`,
      changeFrequency: "monthly" as const,
      priority: p.slug === "chokepoint" ? 0.9 : 0.6,
    }));

  return [...routes, ...projectRoutes];
}
