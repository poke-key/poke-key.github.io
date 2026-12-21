"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import Image from "next/image"
import { MobileHeader } from "@/components/mobile-header"
import { navItems, socialLinks, isActive } from "@/components/nav-data"

export function Sidebar() {
  const pathname = usePathname()

  return (
    <>
    <MobileHeader />
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 bg-background/70 backdrop-blur-md border-r border-border hidden lg:block">
      <div className="flex h-full flex-col p-6">
        <header className="mb-8">
          <div className="mb-4">
            <Image
              src="/images/profile.png"
              alt="Kunal Shrivastav"
              width={112}
              height={112}
              priority
              className="h-28 w-28 rounded-full object-cover object-[50%_30%]"
            />
          </div>

          <h1 className="text-xl font-bold text-foreground mb-4">kunal shrivastav</h1>

          <div className="flex space-x-3">
            {socialLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                title={link.title}
                rel="noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <i className={`${link.icon} text-lg`}></i>
              </a>
            ))}
          </div>
        </header>

        <nav className="flex-1">
          <ul className="space-y-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  data-tilt
                  className={`block border-l-4 py-1.5 pl-3 text-2xl font-light tracking-tight transition-colors ${
                    isActive(pathname, item.href)
                      ? "border-primary text-primary"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

      </div>
    </aside>
    </>
  )
}
