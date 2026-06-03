import { z } from "zod"

export const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  service: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
})

export const projectSchema = z.object({
  title: z.string().min(2, "Title is required"),
  slug: z.string().optional(),
  description: z.string().min(10, "Description must be at least 10 characters"),
  content: z.string().optional(),
  thumbnail: z.string().nullable().optional(),
  images: z.array(z.string()).optional(),
  gallery: z.array(z.string()).optional(),
  video_demo: z.string().nullable().optional(),
  github_link: z.string().nullable().optional(),
  external_link: z.string().nullable().optional(),
  technologies: z.array(z.string()).optional(),
  challenges: z.string().nullable().optional(),
  results: z.string().nullable().optional(),
  featured: z.boolean().optional(),
  category_id: z.string().uuid().nullable().optional(),
  tags: z.array(z.string()).optional(),
  published: z.boolean().optional(),
})

export const blogPostSchema = z.object({
  title: z.string().min(2, "Title is required"),
  slug: z.string().optional(),
  excerpt: z.string().optional(),
  content: z.string().optional(),
  featured_image: z.string().nullable().optional(),
  category_id: z.string().uuid().nullable().optional(),
  tags: z.array(z.string()).optional(),
  published: z.boolean().optional(),
  draft: z.boolean().optional(),
  scheduled: z.boolean().optional(),
  scheduled_at: z.string().nullable().optional(),
  seo_title: z.string().nullable().optional(),
  seo_description: z.string().nullable().optional(),
  canonical_url: z.string().nullable().optional(),
})

export const serviceSchema = z.object({
  title: z.string().min(2, "Title is required"),
  slug: z.string().optional(),
  description: z.string().min(10, "Description must be at least 10 characters"),
  content: z.string().optional(),
  icon_name: z.string().optional(),
  image: z.string().nullable().optional(),
  features: z.array(z.string()).optional(),
  order_index: z.number().optional(),
  published: z.boolean().optional(),
})

export const newsletterSchema = z.object({
  email: z.string().email("Invalid email address"),
})

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
})

export type ContactFormData = z.infer<typeof contactFormSchema>
export type ProjectFormData = z.infer<typeof projectSchema>
export type BlogPostFormData = z.infer<typeof blogPostSchema>
export type ServiceFormData = z.infer<typeof serviceSchema>
