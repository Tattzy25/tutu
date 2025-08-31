import { supabase } from "../../supabase"

export async function toggleLike(userId: string, designId: string) {
  if (!supabase) throw new Error("Supabase client not initialized")
  const { data: existingLike, error: checkError } = await supabase
    .from("likes")
    .select("*")
    .eq("user_id", userId)
    .eq("design_id", designId)
    .maybeSingle()
  if (checkError) throw checkError
  if (existingLike) {
    const { error: deleteError } = await supabase.from("likes").delete().eq("id", existingLike.id)
    if (deleteError) throw deleteError
    await supabase.rpc("decrement_like_count", { design_id: designId })
    return { liked: false }
  } else {
    const { data, error } = await supabase
      .from("likes")
      .insert([
        {
          user_id: userId,
          design_id: designId,
        },
      ])
      .select()
      .single()
    if (error) throw error
    await supabase.rpc("increment_like_count", { design_id: designId })
    return { liked: true, data }
  }
}

export async function checkIfUserLiked(userId: string, designId: string) {
  if (!supabase) throw new Error("Supabase client not initialized")
  const { data, error } = await supabase
    .from("likes")
    .select("*")
    .eq("user_id", userId)
    .eq("design_id", designId)
    .maybeSingle()
  if (error) throw error
  return { liked: !!data }
}
