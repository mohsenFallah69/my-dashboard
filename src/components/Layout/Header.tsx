"use client"

import { Moon, Sun } from "lucide-react"
import { cn } from "@/lib/utils"
import { useTheme, useSetToggleTheme } from '@/store/useTheme';

const Header = () => {
  const theme = useTheme();
  const setToggleTheme = useSetToggleTheme();
  const dark = theme == 'dark'

  return (
    <header className="w-full border-b transition-colors">
      <div className="mx-auto flex h-[64px] max-w-3xl items-center justify-between px-6">
        <p className="text-shadow-accent">داشبورد</p>

        <button
          onClick={setToggleTheme}
          aria-label="Toggle dark mode"
          className={cn(
            "relative flex h-7 w-14 items-center rounded-full border transition-colors",
            dark ? "border-stone-700 bg-stone-800" : "border-stone-300 bg-stone-100"
          )}
          dir="ltr"
        >
          <span
            className={cn(
              "absolute flex h-5.5 w-5.5 items-center justify-center rounded-full bg-emerald-700 text-stone-50 transition-transform",
              dark ? "translate-x-[29px]" : "translate-x-1"
            )}
          >
            {dark ? <Moon className="h-3 w-3" /> : <Sun className="h-3 w-3" />}
          </span>
        </button>
      </div>
    </header>
  )
}

export default Header