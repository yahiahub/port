"use client"

import { useState } from "react"

interface RichTextEditorProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
}

export function RichTextEditor({ value, onChange, placeholder = "Write your content here..." }: RichTextEditorProps) {
  const [isFocused, setIsFocused] = useState(false)

  return (
    <div className={`rounded-lg border transition-colors ${isFocused ? "border-primary" : "border-border"}`}>
      <div className="flex flex-wrap gap-1 border-b border-border p-2">
        {[
          { label: "B", tag: "b", style: "font-bold" },
          { label: "I", tag: "i", style: "italic" },
          { label: "U", tag: "u", style: "underline" },
        ].map((btn) => (
          <button
            key={btn.label}
            type="button"
            className="flex h-8 w-8 items-center justify-center rounded text-sm hover:bg-surface transition-colors"
            style={{ fontWeight: btn.style === "font-bold" ? "bold" : "normal" }}
            onClick={() => {
              const textarea = document.getElementById("rte-textarea") as HTMLTextAreaElement
              if (textarea) {
                const start = textarea.selectionStart
                const end = textarea.selectionEnd
                const selected = value.substring(start, end)
                const before = value.substring(0, start)
                const after = value.substring(end)
                onChange(`${before}<${btn.tag}>${selected}</${btn.tag}>${after}`)
              }
            }}
          >
            {btn.label}
          </button>
        ))}
      </div>
      <textarea
        id="rte-textarea"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        placeholder={placeholder}
        className="min-h-[300px] w-full bg-transparent p-4 text-sm outline-none resize-y font-mono"
      />
    </div>
  )
}
