"use client"

import { Moon, Sun } from "lucide-react"
import { useSetToggleTheme, useTheme } from '@/store/useTheme';
import { Link } from "react-router";

const Header = () => {
  const theme = useTheme()
  const setToggleTheme = useSetToggleTheme();

  return (
    <header className="w-full border-b transition-colors">
      <div className="mx-auto flex h-[64px] max-w-3xl items-center justify-between px-6">
        <Link className="text-shadow-accent" to='/'>خانه</Link>

        <span>به سامانه ی داده کاوش خوش آمدید</span>

        <button
          onClick={setToggleTheme}
          aria-label="Toggle dark mode"
          className="relative flex h-7 w-14 items-center rounded-full border transition-colors
             border-stone-300 bg-stone-100 dark:border-stone-700 dark:bg-stone-800"
          dir="ltr"
        >
          <span
            className=
              "absolute flex h-5.5 w-5.5 items-center justify-center rounded-full bg-emerald-700 text-stone-50 transition-transform translate-x-1 dark:translate-x-[29px]"
              >
            {theme === 'dark' ? <Moon className="h-3 w-3" /> : <Sun className="h-3 w-3" />}
          </span>
        </button>
      </div>
    </header>
  )
}

export default Header