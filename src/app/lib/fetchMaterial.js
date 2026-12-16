import { supabase } from "./supabaseClient";

/**
 * Fetch only the fields used by the material catalogue. Filtering in SQL
 * avoids downloading every row and then filtering it again in the browser.
 */
export async function fetchMaterials(materialType, filters = {}) {
  let query = supabase
    .from("PDF")
    .select("id,title,subject,material_type,classes,chapter_name,created_at,downloadUrl")
    .eq("material_type", materialType)
    .order("created_at", { ascending: false });

  if (filters.subject) query = query.ilike("subject", filters.subject);
  if (filters.className) query = query.contains("classes", [filters.className]);

  const { data, error } = await query;
  if (error) throw new Error(error.message || "Failed to fetch study materials.");
  return data ?? [];
}
