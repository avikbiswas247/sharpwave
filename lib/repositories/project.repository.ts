import { getDb } from "@/lib/db";
import { INITIAL_PROJECTS, type Project } from "@/lib/constants/initial-data";

export async function getProjects(): Promise<Project[]> {
  const sql = getDb();
  if (!sql) {
    return INITIAL_PROJECTS;
  }

  try {
    const rows = await sql`
      SELECT id, title, slug, category, description, image_url, year, featured, sort_order, tags
      FROM projects
      ORDER BY sort_order ASC, created_at DESC
    `;

    if (!rows || rows.length === 0) {
      return INITIAL_PROJECTS;
    }

    return rows.map((row: Record<string, unknown>) => ({
      id: String(row.id),
      title: String(row.title),
      slug: String(row.slug),
      category: String(row.category),
      description: String(row.description),
      image_url: String(row.image_url),
      year: String(row.year || "2026"),
      featured: Boolean(row.featured),
      sort_order: Number(row.sort_order || 0),
      tags: Array.isArray(row.tags) ? (row.tags as string[]) : [],
    }));
  } catch (error) {
    console.warn("Failed to query projects from PostgreSQL, using fallback data:", error);
    return INITIAL_PROJECTS;
  }
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const projects = await getProjects();
  return projects.find((p) => p.slug === slug) || null;
}
