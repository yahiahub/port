import { NextResponse } from "next/server"
import { createServerSupabaseClient } from "@/lib/supabase/server"

export async function GET(request: Request) {
  try {
    const supabase = await createServerSupabaseClient()
    const { searchParams } = new URL(request.url)
    const category = searchParams.get("category")
    const tag = searchParams.get("tag")
    const search = searchParams.get("search")
    const page = parseInt(searchParams.get("page") || "1")
    const limit = parseInt(searchParams.get("limit") || "12")
    const offset = (page - 1) * limit

    let query = supabase
      .from("blog_posts")
      .select("*, category:blog_categories(*), tags:blog_post_tags(tag:tags(*)), author:users(*)", { count: "exact" })
      .eq("published", true)
      .eq("draft", false)
      .order("published_at", { ascending: false })
      .range(offset, offset + limit - 1)

    if (category) query = query.eq("category_id", category)
    if (search) query = query.ilike("title", `%${search}%`)

    const { data, count, error } = await query
    if (error) throw error

    return NextResponse.json({ data, total: count, page })
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch posts" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const supabase = await createServerSupabaseClient()

    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user || user.user_metadata?.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const { data, error } = await supabase.from("blog_posts").insert({ ...body, author_id: user.id }).select().single()

    if (error) throw error
    return NextResponse.json({ data }, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create post" }, { status: 500 })
  }
}
