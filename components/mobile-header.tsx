"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { useEffect, useRef } from "react"
import { ThemeToggle } from "@/components/theme-toggle"
import { navItems, socialLinks, isActive } from "@/components/nav-data"

export function MobileHeader() {
  const pathname = usePathname()
  const navRef = useRef<HTMLElement>(null)

  // Keep the current page's word in view when the row is wider than the screen
  useEffect(() => {
    navRef.current?.querySelector("[data-active]")?.scrollIntoView({ block: "nearest", inline: "nearest" })
  }, [pathname])

  return (
    <div className="lg:hidden sticky top-0 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-3">
          <Image
            src="/images/profile.png"
            alt="Kunal Shrivastav"
            width={56}
            height={56}
            priority
            className="h-14 w-14 rounded-full object-cover object-[50%_30%]"
          />
          <div>
            <h1 className="text-lg font-bold text-foreground">kunal shrivastav</h1>
            <div className="flex space-x-2 mt-1">
              {socialLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  title={link.title}
                  rel="noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  <i className={`${link.icon} text-sm`}></i>
                </a>
              ))}
            </div>
          </div>
        </div>
        <ThemeToggle />
      </div>

      {/* Windows Phone pivot-style nav: one row of large light words that scrolls sideways */}
      <nav
        ref={navRef}
        className="flex gap-5 overflow-x-auto whitespace-nowrap px-4 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {navItems.map((item) => {
          const active = isActive(pathname, item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              data-tilt
              data-active={active || undefined}
              aria-current={active ? "page" : undefined}
              className={`py-1 text-2xl font-light tracking-tight transition-colors ${
                active ? "text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {item.label}
            </Link>
          )
        })}
      </nav>
    </div>
  )
}

