"use client"

import { cn } from "@/lib/utils"


const Footer = () => {

  return (
    <footer
      className={cn(
        "w-full border-t transition-colors absolute bottom-0"
      )}
    >
      <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-6">
        <p className="text-shadow-accent">Footer</p>

        <button
        >
        </button>
      </div>
    </footer>
  )
}

export default Footer