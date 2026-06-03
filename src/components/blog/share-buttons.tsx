"use client"

import { Link2, Check, Globe, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui"
import { useState } from "react"

export function ShareButtons({ title }: { title: string }) {
  const [copied, setCopied] = useState(false)
  const url = typeof window !== "undefined" ? window.location.href : ""

  const copyLink = async () => {
    await navigator.clipboard.writeText(url)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const shareTwitter = () => {
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`, "_blank")
  }

  const shareLinkedin = () => {
    window.open(`https://linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, "_blank")
  }

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-muted-foreground mr-2">Share:</span>
      <Button variant="outline" size="icon" onClick={shareTwitter} aria-label="Share on Twitter">
        <MessageCircle className="h-4 w-4" />
      </Button>
      <Button variant="outline" size="icon" onClick={shareLinkedin} aria-label="Share on LinkedIn">
        <Globe className="h-4 w-4" />
      </Button>
      <Button variant="outline" size="icon" onClick={copyLink} aria-label="Copy link">
        {copied ? <Check className="h-4 w-4 text-green-500" /> : <Link2 className="h-4 w-4" />}
      </Button>
    </div>
  )
}
