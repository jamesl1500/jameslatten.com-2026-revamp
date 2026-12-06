import type { MetadataRoute } from "next";
import { experiences } from "@/lib/experience";
import { education } from "@/lib/education";
import { projects } from "@/lib/projects";
import { getPosts } from "@/lib/blog";
import { services } from "@/lib/services";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://www.jameslatten.com";
  // Bump this whenever site content actually changes — sitemap.xml is
  // regenerated at build time, so this date is otherwise frozen at last build.
  const lastModified = new Date("2026-12-05");

  const projectRoutes: MetadataRoute.Sitemap = projects.map((p) => ({
    url: `${baseUrl}/projects/${p.slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const experienceRoutes: MetadataRoute.Sitemap = experiences.map((experience) => ({
    url: `${baseUrl}/experience/${experience.slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const educationRoutes: MetadataRoute.Sitemap = education.map((entry) => ({
    url: `${baseUrl}/education/${entry.slug}`,
    lastModified,
    changeFrequency: "yearly" as const,
    priority: 0.65,
  }));

  const posts = (await getPosts()).filter((post) => !post.draft);
  const blogRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.updated ?? post.date),
    changeFrequency: "yearly" as const,
    priority: 0.7,
  }));

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: "monthly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/projects`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/experience`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/education`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: posts[0] ? new Date(posts[0].updated ?? posts[0].date) : lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    { url: `${baseUrl}/hire`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/services`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    ...services.map((service) => ({
      url: `${baseUrl}/services/${service.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    ...projectRoutes,
    ...experienceRoutes,
    ...educationRoutes,
    ...blogRoutes,
  ];
}
