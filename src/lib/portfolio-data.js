import { getSupabaseClient } from "@/lib/supabase";
import { keahlian as keahlianLokal } from "@/components/data/keahlian";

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

export async function getSkills() {
  const skills = await getRows("skills");

  if (skills.length > 0) {
    return { skills, usingLocalFallback: false };
  }

  return { skills: keahlianLokal, usingLocalFallback: true };
}

export async function getSkillBySlug(slug) {
  const skill = await getBySlug("skills", slug);
  return skill ?? keahlianLokal.find((item) => item.slug === slug) ?? null;
}
