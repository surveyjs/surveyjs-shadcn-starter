"use client"

import { Check, Copy } from "lucide-react"
import { useState } from "react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import registry from "@/registry.json"

// The one registry item, at the address `shadcn build` publishes it under the homepage.
const command = `npx shadcn@latest add ${registry.homepage}/r/${registry.items[0].name}.json`

export function InstallCommand({ className }: { className?: string }) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    await navigator.clipboard.writeText(command)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div
      className={cn(
        "flex h-8 min-w-0 items-center gap-1 rounded-lg border bg-muted/50 pl-3 font-mono text-xs",
        className
      )}
    >
      <code className="min-w-0 truncate" title={command}>
        {command}
      </code>
      <Button
        variant="ghost"
        size="icon-sm"
        onClick={copy}
        aria-label={copied ? "Copied" : "Copy install command"}
      >
        {copied ? <Check /> : <Copy />}
      </Button>
    </div>
  )
}
