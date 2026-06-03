import { createServerSupabaseClient } from "@/lib/supabase/server"
import { ServiceGrid } from "@/components/services"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Services",
  description: "STEM education, robotics training, curriculum development, and consulting services.",
}

export default async function ServicesPage() {
  const supabase = await createServerSupabaseClient()

  const { data: services } = await supabase
    .from("services")
    .select("*")
    .eq("published", true)
    .order("order_index", { ascending: true })

  return (
    <div className="pt-20">
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="font-heading text-3xl font-extrabold sm:text-4xl">
              Services & <span className="text-gradient">Expertise</span>
            </h1>
            <p className="mt-4 text-muted-foreground">
              Comprehensive STEM education and robotics services
            </p>
          </div>
          {services && services.length > 0 ? (
            <div className="mt-16">
              <ServiceGrid services={services} />
            </div>
          ) : (
            <p className="mt-16 text-center text-muted-foreground py-12">
              Services coming soon. Check back later!
            </p>
          )}
        </div>
      </section>
    </div>
  )
}
