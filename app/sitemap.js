import { getSiteUrl } from "@/lib/constants";
import { projects } from "@/data/projects";

export default function sitemap() {
  const siteUrl = getSiteUrl();
  const now = new Date();

  const projectRoutes = projects.map((project) => ({
    url: `${siteUrl}/projects/${project.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    {
      url: siteUrl,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...projectRoutes,
  ];
}
