"use client"

import * as React from "react"
import { Moon, Sun, Check, Monitor, Palette } from "lucide-react"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { cn } from "@/lib/utils"

function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState(false)

  React.useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  return isMobile
}

export function ModeToggle() {
  const { setTheme, theme } = useTheme()
  const [mounted, setMounted] = React.useState(false)
  const isMobile = useIsMobile()

  React.useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <Button variant="ghost" size="icon" className="h-9 w-9 px-0">
        <span className="sr-only">Toggle theme</span>
      </Button>
    )
  }

  const ThemeOptions = () => (
    <div className="space-y-4 p-1">
      <div className="grid grid-cols-2 gap-2">
        <button
          onClick={() => setTheme("light")}
          className={cn(
            "flex items-center justify-center gap-2 rounded-md border-2 p-2.5 transition-all hover:bg-accent/50",
            theme === "light" ? "border-primary bg-accent/30" : "border-muted"
          )}
        >
          <Sun className="h-4 w-4" />
          <span className="text-xs font-semibold">Light</span>
          {theme === "light" && <Check className="h-3 w-3 text-primary ml-auto" strokeWidth={3} />}
        </button>
        <button
          onClick={() => setTheme("system")}
          className={cn(
            "flex items-center justify-center gap-2 rounded-md border-2 p-2.5 transition-all hover:bg-accent/50",
            theme === "system" ? "border-primary bg-accent/30" : "border-muted"
          )}
        >
          <Monitor className="h-4 w-4" />
          <span className="text-xs font-semibold">System</span>
          {theme === "system" && <Check className="h-3 w-3 text-primary ml-auto" strokeWidth={3} />}
        </button>
      </div>

      <div className="space-y-2.5">
        <div className="flex items-center gap-2 px-1">
          <Palette className="h-3.5 w-3.5 text-muted-foreground/70" />
          <span className="text-[10px] font-bold text-muted-foreground/70 uppercase tracking-widest">
            Dark Variants
          </span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {/* Classic Dark */}
          <button
            onClick={() => setTheme("dark")}
            className={cn(
              "group relative flex flex-col items-center gap-2 rounded-lg border-2 p-2.5 transition-all hover:bg-accent/50",
              theme === "dark" ? "border-primary bg-accent/30" : "border-muted"
            )}
          >
            <div 
              className="w-full space-y-1.5 rounded-md p-2 shadow-sm border border-white/5"
              style={{ backgroundColor: 'oklch(0.15 0.01 260)' }}
            >
              <div className="h-1.5 w-[70%] rounded-full opacity-20" style={{ backgroundColor: 'oklch(0.96 0.005 260)' }} />
              <div className="h-1.5 w-full rounded-full opacity-20" style={{ backgroundColor: 'oklch(0.96 0.005 260)' }} />
              <div className="flex gap-1.5 pt-1">
                <div className="h-3 w-3 rounded-full" style={{ backgroundColor: 'oklch(0.74 0.17 200)' }} />
                <div className="h-1.5 w-full self-center rounded-full opacity-20" style={{ backgroundColor: 'oklch(0.96 0.005 260)' }} />
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-bold uppercase tracking-tight">Classic</span>
              {theme === "dark" && <Check className="h-3 w-3 text-primary" strokeWidth={3} />}
            </div>
          </button>

          {/* Emerald Dark */}
          <button
            onClick={() => setTheme("emerald")}
            className={cn(
              "group relative flex flex-col items-center gap-2 rounded-lg border-2 p-2.5 transition-all hover:bg-accent/50",
              theme === "emerald" ? "border-primary bg-accent/30" : "border-muted"
            )}
          >
            <div 
              className="w-full space-y-1.5 rounded-md p-2 shadow-sm border border-emerald-500/10"
              style={{ backgroundColor: 'oklch(0.14 0.005 142)' }}
            >
              <div className="h-1.5 w-[70%] rounded-full opacity-20" style={{ backgroundColor: 'oklch(0.98 0 0)' }} />
              <div className="h-1.5 w-full rounded-full opacity-20" style={{ backgroundColor: 'oklch(0.98 0 0)' }} />
              <div className="flex gap-1.5 pt-1">
                <div className="h-3 w-3 rounded-full" style={{ backgroundColor: 'oklch(64.668% 0.14167 162.019)' }} />
                <div className="h-1.5 w-full self-center rounded-full opacity-20" style={{ backgroundColor: 'oklch(0.98 0 0)' }} />
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-bold uppercase tracking-tight">Emerald</span>
              {theme === "emerald" && <Check className="h-3 w-3 text-primary" strokeWidth={3} />}
            </div>
          </button>
        </div>
      </div>
    </div>
  )

  const Trigger = (
    <Button variant="ghost" size="icon" className="h-9 w-9 px-0 hover:bg-accent hover:text-accent-foreground relative">
      <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
      <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
      {(theme === "dark" || theme === "emerald") && (
        <span className={cn(
          "absolute top-2 right-2 h-1.5 w-1.5 rounded-full ring-1 ring-background",
          theme === "emerald" ? "bg-[#10b981]" : "bg-primary"
        )} />
      )}
      <span className="sr-only">Toggle theme</span>
    </Button>
  )

  if (isMobile) {
    return (
      <Sheet>
        <SheetTrigger asChild>
          {Trigger}
        </SheetTrigger>
        <SheetContent side="bottom" className="rounded-t-[20px] p-6 pb-10 border-t bg-background shadow-2xl">
          <SheetHeader className="mb-6">
            <SheetTitle className="text-xl font-bold flex items-center gap-2">
              <Palette className="h-5 w-5 text-primary" />
              Customize Appearance
            </SheetTitle>
          </SheetHeader>
          <ThemeOptions />
        </SheetContent>
      </Sheet>
    )
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        {Trigger}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-72 p-3 shadow-xl rounded-xl border-border bg-popover/95 backdrop-blur-sm">
        <ThemeOptions />
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
