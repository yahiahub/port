import { createServerSupabaseClient } from "@/lib/supabase/server"
import { notFound } from "next/navigation"
import { ArrowLeft, CheckCircle2 } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui"
import type { Metadata } from "next"

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const supabase = await createServerSupabaseClient()
  const { data } = await supabase.from("services").select("title, description").eq("slug", slug).single()
  if (!data) return { title: "Service Not Found" }
  return { title: data.title, description: data.description }
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params
  const supabase = await createServerSupabaseClient()
  const { data: service } = await supabase.from("services").select("*").eq("slug", slug).single()

  if (!service) notFound()

  return (
    <div className="pt-20">
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link href="/services" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-8 transition-colors">
            <ArrowLeft className="h-4 w-4" /> Back to Services
          </Link>
          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 mb-6">
            <span className="text-2xl font-bold text-primary">{service.title[0]}</span>
          </div>
          <h1 className="font-heading text-3xl font-extrabold sm:text-4xl mb-4">{service.title}</h1>
          <p className="text-lg text-muted-foreground mb-8">{service.description}</p>
          {service.features && service.features.length > 0 && (
            <div className="mb-8">
              <h2 className="font-heading text-xl font-bold mb-4">What&apos;s Included</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {(service.features as string[])?.map((feature: string) => (
                  <div key={feature} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          {service.content && (
            <div className="prose prose-sm dark:prose-invert max-w-none mb-8" dangerouslySetInnerHTML={{ __html: service.content }} />
          )}
          <Button size="lg" asChild>
            <Link href="/contact">Get Started</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
