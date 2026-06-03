export interface User {
  id: string
  email: string
  name: string
  avatar_url: string | null
  role: "admin" | "user"
  created_at: string
  updated_at: string
}

export interface Project {
  id: string
  title: string
  slug: string
  description: string
  content: string
  thumbnail: string | null
  images: string[]
  gallery: string[]
  video_demo: string | null
  github_link: string | null
  external_link: string | null
  technologies: string[]
  challenges: string | null
  results: string | null
  featured: boolean
  category_id: string | null
  published: boolean
  published_at: string | null
  created_at: string
  updated_at: string
  category?: Category | null
  tags?: Tag[]
}

export interface BlogPost {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  featured_image: string | null
  category_id: string | null
  author_id: string
  published: boolean
  draft: boolean
  scheduled: boolean
  scheduled_at: string | null
  seo_title: string | null
  seo_description: string | null
  canonical_url: string | null
  reading_time: number
  view_count: number
  created_at: string
  updated_at: string
  published_at: string | null
  category?: BlogCategory | null
  tags?: Tag[]
  author?: User | null
}

export interface BlogCategory {
  id: string
  name: string
  slug: string
  description: string | null
  created_at: string
}

export interface Category {
  id: string
  name: string
  slug: string
  type: string
  description: string | null
  created_at: string
}

export interface Tag {
  id: string
  name: string
  slug: string
  created_at: string
}

export interface Service {
  id: string
  title: string
  slug: string
  description: string
  content: string | null
  icon_name: string
  image: string | null
  features: string[]
  order_index: number
  published: boolean
  created_at: string
  updated_at: string
}

export interface Message {
  id: string
  name: string
  email: string
  service: string | null
  message: string
  read: boolean
  created_at: string
}

export interface MediaItem {
  id: string
  name: string
  url: string
  type: string
  size: number
  folder: string | null
  created_at: string
}

export interface SiteSetting {
  id: string
  key: string
  value: Record<string, unknown>
  updated_at: string
}

export interface NewsletterSub {
  id: string
  email: string
  subscribed: boolean
  created_at: string
}
