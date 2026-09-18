import { neon } from "@neondatabase/serverless";
import {
  INITIAL_PROJECTS,
  INITIAL_SERVICES,
  INITIAL_METRICS,
  INITIAL_TESTIMONIALS,
} from "../lib/constants/initial-data";

async function main() {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    console.error("DATABASE_URL is not set. Please set DATABASE_URL environment variable.");
    process.exit(1);
  }

  const sql = neon(databaseUrl);
  console.log("Seeding SharpWave database on Neon PostgreSQL...");

  // Create tables
  await sql`
    CREATE TABLE IF NOT EXISTS projects (
      id VARCHAR(64) PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      slug VARCHAR(255) UNIQUE NOT NULL,
      category VARCHAR(128) NOT NULL,
      description TEXT NOT NULL,
      image_url VARCHAR(512) NOT NULL,
      year VARCHAR(16) NOT NULL DEFAULT '2026',
      featured BOOLEAN NOT NULL DEFAULT true,
      sort_order INT NOT NULL DEFAULT 0,
      tags TEXT[] DEFAULT ARRAY[]::TEXT[],
      created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS services (
      id VARCHAR(64) PRIMARY KEY,
      index_num VARCHAR(16) NOT NULL,
      title VARCHAR(255) NOT NULL,
      short_description TEXT NOT NULL,
      full_description TEXT NOT NULL,
      deliverables TEXT[] DEFAULT ARRAY[]::TEXT[],
      icon_key VARCHAR(64) NOT NULL,
      sort_order INT NOT NULL DEFAULT 0,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS metrics (
      id VARCHAR(64) PRIMARY KEY,
      label VARCHAR(128) NOT NULL,
      value INT NOT NULL,
      suffix VARCHAR(32) NOT NULL DEFAULT '+',
      description VARCHAR(255),
      sort_order INT NOT NULL DEFAULT 0,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS testimonials (
      id VARCHAR(64) PRIMARY KEY,
      client_name VARCHAR(255) NOT NULL,
      client_role VARCHAR(255) NOT NULL,
      company VARCHAR(255) NOT NULL,
      quote TEXT NOT NULL,
      avatar_url VARCHAR(512),
      sort_order INT NOT NULL DEFAULT 0,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
    )
  `;

  // Seed projects
  for (const p of INITIAL_PROJECTS) {
    await sql`
      INSERT INTO projects (id, title, slug, category, description, image_url, year, featured, sort_order, tags)
      VALUES (${p.id}, ${p.title}, ${p.slug}, ${p.category}, ${p.description}, ${p.image_url}, ${p.year}, ${p.featured}, ${p.sort_order}, ${p.tags})
      ON CONFLICT (id) DO UPDATE SET
        title = EXCLUDED.title,
        slug = EXCLUDED.slug,
        category = EXCLUDED.category,
        description = EXCLUDED.description,
        image_url = EXCLUDED.image_url,
        year = EXCLUDED.year,
        featured = EXCLUDED.featured,
        sort_order = EXCLUDED.sort_order,
        tags = EXCLUDED.tags
    `;
  }

  // Seed services
  for (const s of INITIAL_SERVICES) {
    await sql`
      INSERT INTO services (id, index_num, title, short_description, full_description, deliverables, icon_key, sort_order)
      VALUES (${s.id}, ${s.index}, ${s.title}, ${s.short_description}, ${s.full_description}, ${s.deliverables}, ${s.icon_key}, ${s.sort_order})
      ON CONFLICT (id) DO UPDATE SET
        index_num = EXCLUDED.index_num,
        title = EXCLUDED.title,
        short_description = EXCLUDED.short_description,
        full_description = EXCLUDED.full_description,
        deliverables = EXCLUDED.deliverables,
        icon_key = EXCLUDED.icon_key,
        sort_order = EXCLUDED.sort_order
    `;
  }

  // Seed metrics
  for (const m of INITIAL_METRICS) {
    await sql`
      INSERT INTO metrics (id, label, value, suffix, description, sort_order)
      VALUES (${m.id}, ${m.label}, ${m.value}, ${m.suffix}, ${m.description || ""}, ${m.sort_order})
      ON CONFLICT (id) DO UPDATE SET
        label = EXCLUDED.label,
        value = EXCLUDED.value,
        suffix = EXCLUDED.suffix,
        description = EXCLUDED.description,
        sort_order = EXCLUDED.sort_order
    `;
  }

  // Seed testimonials
  for (const t of INITIAL_TESTIMONIALS) {
    await sql`
      INSERT INTO testimonials (id, client_name, client_role, company, quote, avatar_url, sort_order)
      VALUES (${t.id}, ${t.client_name}, ${t.client_role}, ${t.company}, ${t.quote}, ${t.avatar_url}, ${t.sort_order})
      ON CONFLICT (id) DO UPDATE SET
        client_name = EXCLUDED.client_name,
        client_role = EXCLUDED.client_role,
        company = EXCLUDED.company,
        quote = EXCLUDED.quote,
        avatar_url = EXCLUDED.avatar_url,
        sort_order = EXCLUDED.sort_order
    `;
  }

  console.log("SharpWave database successfully seeded!");
}

main().catch((err) => {
  console.error("Seed error:", err);
  process.exit(1);
});
