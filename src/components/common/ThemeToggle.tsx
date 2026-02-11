"use client"

import * as React from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
} from "@/components/ui/dropdown-menu"

export function ModeToggle() {
  const { setTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)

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

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="h-9 w-9 px-0">
          <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          <span className="sr-only">Toggle theme</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => setTheme("light")}>
          Light
        </DropdownMenuItem>
        
        <DropdownMenuSub>
            <DropdownMenuSubTrigger className="gap-2">
                <span>Dark</span>
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent className="w-[300px] p-2">
                <div className="grid grid-cols-2 gap-2">
                     <div className="cursor-pointer space-y-2" onClick={() => setTheme("dark")}>
                        <div className="items-center rounded-md border-2 border-muted p-1 hover:border-accent">
                            <div className="space-y-2 rounded-sm bg-[#09090b] p-2">
                                <div className="space-y-2 rounded-md bg-[#27272a] p-2 shadow-sm">
                                    <div className="h-2 w-[80px] rounded-lg bg-[#38bdf8]" />
                                    <div className="h-2 w-[100px] rounded-lg bg-[#27272a]" />
                                </div>
                                <div className="flex items-center space-x-2 rounded-md bg-[#27272a] p-2 shadow-sm">
                                    <div className="h-4 w-4 rounded-full bg-[#38bdf8]" />
                                    <div className="h-2 w-[100px] rounded-lg bg-[#27272a]" />
                                </div>
                                <div className="flex items-center space-x-2 rounded-md bg-[#27272a] p-2 shadow-sm">
                                    <div className="h-4 w-4 rounded-full bg-[#38bdf8]" />
                                    <div className="h-2 w-[100px] rounded-lg bg-[#27272a]" />
                                </div>
                            </div>
                        </div>
                        <span className="block w-full text-center text-sm font-normal text-muted-foreground">Original</span>
                    </div>

                    <div className="cursor-pointer space-y-2" onClick={() => setTheme("emerald")}>
                        <div className="items-center rounded-md border-2 border-muted p-1 hover:border-accent">
                             <div className="space-y-2 rounded-sm bg-[#1e201e] p-2">
                                <div className="space-y-2 rounded-md bg-[#2a302a] p-2 shadow-sm">
                                    <div className="h-2 w-[80px] rounded-lg bg-[#14a800]" />
                                    <div className="h-2 w-[100px] rounded-lg bg-[#2a302a]" />
                                </div>
                                <div className="flex items-center space-x-2 rounded-md bg-[#2a302a] p-2 shadow-sm">
                                    <div className="h-4 w-4 rounded-full bg-[#14a800]" />
                                    <div className="h-2 w-[100px] rounded-lg bg-[#2a302a]" />
                                </div>
                                <div className="flex items-center space-x-2 rounded-md bg-[#2a302a] p-2 shadow-sm">
                                    <div className="h-4 w-4 rounded-full bg-[#14a800]" />
                                    <div className="h-2 w-[100px] rounded-lg bg-[#2a302a]" />
                                </div>
                            </div>
                        </div>
                         <span className="block w-full text-center text-sm font-normal text-muted-foreground">Emerald</span>
                    </div>
                </div>
            </DropdownMenuSubContent>
        </DropdownMenuSub>

        <DropdownMenuItem onClick={() => setTheme("system")}>
          System
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
