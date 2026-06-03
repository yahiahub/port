"use client"

import { useState, useEffect } from "react"
import { Search, ArrowRight } from "lucide-react"
import { Input, Button, Card, CardContent } from "@/components/ui"
import { useDebounce } from "@/hooks"
import Link from "next/link"

interface SearchItem {
  title: string
  href: string
  description: string
  type: "page" | "project" | "post"
}

const pages: SearchItem[] = [
  { title: "Home", href: "/", description: "Go to homepage", type: "page" },
  { title: "About", href: "/about", description: "About Mohammed Yahia", type: "page" },
  { title: "Services", href: "/services", description: "STEM education services", type: "page" },
  { title: "Portfolio", href: "/portfolio", description: "View projects", type: "page" },
  { title: "Blog", href: "/blog", description: "Read articles", type: "page" },
  { title: "Contact", href: "/contact", description: "Get in touch", type: "page" },
]

export default function SearchPage() {
  const [query, setQuery] = useState("")
  const debouncedQuery = useDebounce(query, 200)
  const [results, setResults] = useState<SearchItem[]>(pages)

  useEffect(() => {
    if (!debouncedQuery) {
      setResults(pages)
      return
    }
    const q = debouncedQuery.toLowerCase()
    setResults(
      pages.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q)
      )
    )
  }, [debouncedQuery])

  return (
    <div className="pt-20 min-h-screen">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            placeholder="Search pages, projects, articles..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-12 h-14 text-lg"
            autoFocus
          />
        </div>

        <div className="mt-8 space-y-2">
          {results.length === 0 ? (
            <p className="text-center text-muted-foreground py-12">
              No results found for &ldquo;{debouncedQuery}&rdquo;
            </p>
          ) : (
            results.map((item) => (
              <Link key={item.href} href={item.href}>
                <Card className="hover:border-primary/30 transition-all duration-300">
                  <CardContent className="flex items-center justify-between p-4">
                    <div>
                      <span className="text-xs text-muted-foreground uppercase tracking-wider">
                        {item.type}
                      </span>
                      <h3 className="font-medium">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted-foreground" />
                  </CardContent>
                </Card>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
