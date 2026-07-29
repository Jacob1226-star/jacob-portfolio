import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.PUBLIC_SUPABASE_URL || "https://placeholder.supabase.co";
const supabaseAnonKey = import.meta.env.PUBLIC_SUPABASE_ANON_KEY || "placeholder";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Increment and get view count for a given page slug
export async function getViewCount(slug: string): Promise<number> {
  try {
    const { data, error } = await supabase
      .from("page_views")
      .select("count")
      .eq("slug", slug)
      .single();

    if (error || !data) {
      // First view — insert
      await supabase.from("page_views").insert({ slug, count: 1 });
      return 1;
    }
    return data.count;
  } catch {
    return 0;
  }
}

// Increment view count
export async function incrementViewCount(slug: string): Promise<void> {
  try {
    const { data } = await supabase
      .from("page_views")
      .select("count")
      .eq("slug", slug)
      .single();

    if (data) {
      await supabase
        .from("page_views")
        .update({ count: data.count + 1 })
        .eq("slug", slug);
    } else {
      await supabase.from("page_views").insert({ slug, count: 1 });
    }
  } catch {
    // Silently fail — view counts are non-critical
  }
}
