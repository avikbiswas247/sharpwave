import { getDb } from "@/lib/db";
import { INITIAL_SERVICES, type Service } from "@/lib/constants/initial-data";

export async function getServices(): Promise<Service[]> {
  const sql = getDb();
  if (!sql) {
    return INITIAL_SERVICES;
  }

  try {
    const rows = await sql`
      SELECT id, index_num, title, short_description, full_description, deliverables, icon_key, sort_order
      FROM services
      ORDER BY sort_order ASC
    `;

    if (!rows || rows.length === 0) {
      return INITIAL_SERVICES;
    }

    return rows.map((row: Record<string, unknown>) => ({
      id: String(row.id),
      index: String(row.index_num || "01"),
      title: String(row.title),
      short_description: String(row.short_description),
      full_description: String(row.full_description || row.short_description),
      deliverables: Array.isArray(row.deliverables) ? (row.deliverables as string[]) : [],
      icon_key: (row.icon_key as Service["icon_key"]) || "development",
      sort_order: Number(row.sort_order || 0),
    }));
  } catch (error) {
    console.warn("Failed to query services from PostgreSQL, using fallback data:", error);
    return INITIAL_SERVICES;
  }
}
