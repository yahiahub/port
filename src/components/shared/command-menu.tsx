"use client"

import { useEffect, useState, useCallback } from "react"
import { useRouter } from "next/navigation"
import { Search, FileText, FolderKanban, Briefcase, Mail, Home, ExternalLink } from "lucide-react"
import { Dialog, DialogContent } from "@/components/ui"
import { cn } from "@/lib/utils"
import { NAV_ITEMS } from "@/lib/constants"
import { useDebounce } from "@/hooks"

interface SearchResult {
  label: string
  href: string
  icon: typeof Home
  description?: string
}

const staticResults: SearchResult[] = [
  { label: "Home", href: "/", icon: Home, description: "Go to homepage" },
  { label: "Portfolio", href: "/portfolio", icon: FolderKanban, description: "View projects" },
  { label: "Blog", href: "/blog", icon: FileText, description: "Read articles" },
  { label: "Services", href: "/services", icon: Briefcase, description: "View services" },
  { label: "Contact", href: "/contact", icon: Mail, description: "Get in touch" },
  { label: "About", href: "/about", icon: Home, description: "Learn about me" },
]

export function CommandMenu() {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [selectedIndex, setSelectedIndex] = useState(0)
  const debouncedQuery = useDebounce(query, 200)
  const [results, setResults] = useState<SearchResult[]>(staticResults)

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((prev) => !prev)
      }
    }
    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [])

  useEffect(() => {
    if (!debouncedQuery) {
      setResults(staticResults)
      return
    }
    const q = debouncedQuery.toLowerCase()
    setResults(
      staticResults.filter(
        (r) =>
          r.label.toLowerCase().includes(q) ||
          r.description?.toLowerCase().includes(q)
      )
    )
  }, [debouncedQuery])

  useEffect(() => {
    setSelectedIndex(0)
  }, [results])

  const handleSelect = useCallback(
    (result: SearchResult) => {
      setOpen(false)
      setQuery("")
      router.push(result.href)
    },
    [router]
  )

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault()
      setSelectedIndex((i) => Math.min(i + 1, results.length - 1))
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      setSelectedIndex((i) => Math.max(i - 1, 0))
    } else if (e.key === "Enter" && results[selectedIndex]) {
      e.preventDefault()
      handleSelect(results[selectedIndex])
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="top-[15%] max-w-lg translate-y-0 p-0 gap-0 overflow-hidden">
        <div className="flex items-center gap-3 border-b border-border px-4 py-3">
          <Search className="h-5 w-5 text-muted-foreground shrink-0" />
          <input
            autoFocus
            placeholder="Search pages..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
          <kbd className="hidden sm:inline-flex items-center gap-1 rounded border border-border px-1.5 py-0.5 text-[10px] text-muted-foreground font-mono">
            ESC
          </kbd>
        </div>
        <div className="max-h-72 overflow-y-auto p-2">
          {results.length === 0 && (
            <p className="py-6 text-center text-sm text-muted-foreground">
              No results found.
            </p>
          )}
          {results.map((result, i) => {
            const Icon = result.icon
            return (
              <button
                key={result.href}
                onClick={() => handleSelect(result)}
                className={cn(
                  "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors",
                  i === selectedIndex
                    ? "bg-primary/10 text-primary"
                    : "text-foreground/70 hover:bg-surface/50"
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <div className="flex-1 min-w-0">
                  <span className="font-medium">{result.label}</span>
                  {result.description && (
                    <span className="ml-2 text-xs text-muted-foreground">
                      {result.description}
                    </span>
                  )}
                </div>
                <ExternalLink className="h-3 w-3 text-muted-foreground" />
              </button>
            )
          })}
        </div>
      </DialogContent>
    </Dialog>
  )
}
