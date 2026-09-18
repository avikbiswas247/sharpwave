import { getDb } from "@/lib/db";
import { INITIAL_TESTIMONIALS, type Testimonial } from "@/lib/constants/initial-data";

export async function getTestimonials(): Promise<Testimonial[]> {
  const sql = getDb();
  if (!sql) {
    return INITIAL_TESTIMONIALS;
  }

  try {
    const rows = await sql`
      SELECT id, client_name, client_role, company, quote, avatar_url, sort_order
      FROM testimonials
      ORDER BY sort_order ASC
    `;

    if (!rows || rows.length === 0) {
      return INITIAL_TESTIMONIALS;
    }

    return rows.map((row: Record<string, unknown>) => ({
      id: String(row.id),
      client_name: String(row.client_name),
      client_role: String(row.client_role),
      company: String(row.company),
      quote: String(row.quote),
      avatar_url: String(row.avatar_url || ""),
      sort_order: Number(row.sort_order || 0),
    }));
  } catch (error) {
    console.warn("Failed to query testimonials from PostgreSQL, using fallback data:", error);
    return INITIAL_TESTIMONIALS;
  }
}
