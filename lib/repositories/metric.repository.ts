import { getDb } from "@/lib/db";
import { INITIAL_METRICS, type Metric } from "@/lib/constants/initial-data";

export async function getMetrics(): Promise<Metric[]> {
  const sql = getDb();
  if (!sql) {
    return INITIAL_METRICS;
  }

  try {
    const rows = await sql`
      SELECT id, label, value, suffix, description, sort_order
      FROM metrics
      ORDER BY sort_order ASC
    `;

    if (!rows || rows.length === 0) {
      return INITIAL_METRICS;
    }

    return rows.map((row: Record<string, unknown>) => ({
      id: String(row.id),
      label: String(row.label),
      value: Number(row.value || 0),
      suffix: String(row.suffix || "+"),
      description: row.description ? String(row.description) : undefined,
      sort_order: Number(row.sort_order || 0),
    }));
  } catch (error) {
    console.warn("Failed to query metrics from PostgreSQL, using fallback data:", error);
    return INITIAL_METRICS;
  }
}
