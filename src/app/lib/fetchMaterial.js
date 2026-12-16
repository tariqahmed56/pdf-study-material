import { supabase } from "./supabaseClient";

/**
 * Fetch only the fields used by the material catalogue. Database and network
 * failures are returned to the page so a failed Supabase request does not
 * crash the entire React Server Component render.
 */
export async function fetchMaterials(materialType, filters = {}) {
  try {
    let query = supabase
      .from("PDF")
      .select("id,title,subject,material_type,classes,chapter_name,created_at,downloadUrl")
      .eq("material_type", materialType)
      .order("created_at", { ascending: false });

    if (filters.subject) query = query.ilike("subject", filters.subject);
    if (filters.className) query = query.contains("classes", [filters.className]);

    const { data, error } = await query;

    if (error) {
      console.error("Study material query failed:", {
        materialType,
        message: error.message,
        code: error.code,
        details: error.details,
      });
      return { data: [], error: true };
    }

    return { data: data ?? [], error: false };
  } catch (error) {
    console.error("Study material request failed:", {
      materialType,
      message: error instanceof Error ? error.message : String(error),
    });
    return { data: [], error: true };
  }
}
