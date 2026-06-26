"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

const navItems = [
  { label: "Нүүр", href: "#home" },
  { label: "Тоглогчид", href: "#roster" },
  { label: "Хуваарь", href: "#schedule" },
  { label: "Мэдээ", href: "#news" },
  { label: "Холбоо барих", href: "#contact" },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-8">
        <a href="#home" className="flex items-center gap-2">
          <span className="flex size-9 items-center justify-center rounded-sm bg-primary font-heading text-lg font-bold text-primary-foreground">
            ТЧ
          </span>
          <span className="font-heading text-xl font-bold uppercase tracking-wide">
            Тэнгэр Чоно
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-heading text-sm font-medium uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button className="font-heading uppercase tracking-wider">Тасалбар авах</Button>
        </div>

        <button
          type="button"
          aria-label="Цэс нээх"
          className="text-foreground md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-border/60 bg-background md:hidden">
          <div className="flex flex-col gap-1 px-4 py-4">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-sm px-2 py-3 font-heading text-sm font-medium uppercase tracking-widest text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
            <Button className="mt-2 font-heading uppercase tracking-wider">Тасалбар авах</Button>
          </div>
        </nav>
      )}
    </header>
  )
}
