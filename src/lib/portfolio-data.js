import { getSupabaseClient } from "@/lib/supabase";

async function getRows(table) {
  const { data, error } = await getSupabaseClient().from(table).select("*");

  if (error) {
    throw new Error(`Failed to fetch ${table}: ${error.message}`);
  }

  return data;
}

async function getBySlug(table, slug) {
  const { data, error } = await getSupabaseClient()
    .from(table)
    .select("*")
    .eq("slug", slug)
    .single();

  if (error?.code === "PGRST116") {
    return null;
  }

  if (error) {
    throw new Error(`Failed to fetch ${table} item "${slug}": ${error.message}`);
  }

  return data;
}

export function getProjects() {
  return getRows("projects");
}

export function getProjectBySlug(slug) {
  return getBySlug("projects", slug);
}

export function getSkills() {
  return getRows("skills");
}

export function getSkillBySlug(slug) {
  return getBySlug("skills", slug);
}
