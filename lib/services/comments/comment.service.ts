import { supabase } from "@/lib/supabase"
import type { Comment } from "@/lib/supabase-schema"

export async function addComment(userId: string, designId: string, content: string) {
  if (!supabase) throw new Error("Supabase client not initialized")
  const { data, error } = await supabase
    .from("comments")
    .insert([
      {
        user_id: userId,
        design_id: designId,
        content,
      },
    ])
    .select()
    .single()
  if (error) throw error
  await supabase.rpc("increment_comment_count", { design_id: designId })
  return data as Comment
}

export async function getDesignComments(designId: string) {
  if (!supabase) throw new Error("Supabase client not initialized")
  const { data, error } = await supabase
    .from("comments")
    .select(`
      *,
      users (id, full_name, avatar_url)
    `)
    .eq("design_id", designId)
    .order("created_at", { ascending: false })
  if (error) throw error
  return data
}
