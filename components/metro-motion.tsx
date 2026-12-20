"use client"

import { useEffect } from "react"
import { usePathname, useRouter } from "next/navigation"

// Windows Phone 8.1-style motion that CSS alone can't do:
//  - turnstile-out: the current page swings away before an internal navigation
//  - pointer tilt: tiles tip toward the point you press, then spring back
// The turnstile-in and feather-in entrance animations are pure CSS (globals.css).

const TILT_TARGETS = ".wp-tile, [data-tilt]"
const OUT_DURATION_MS = 170
const MAX_TILT_DEG = 7

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches

export function MetroMotion() {
  const router = useRouter()
  const pathname = usePathname()

  // Turnstile-out on internal link clicks. Runs in the capture phase so it sees the
  // click before Next's <Link>, which skips navigating when defaultPrevented is set.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const link = (e.target as Element | null)?.closest?.("a")
      if (!link || link.target || link.hasAttribute("download")) return

      const url = new URL(link.href, window.location.href)
      if (url.origin !== window.location.origin) return
      if (url.pathname === window.location.pathname) return // same page or hash link

      const main = document.querySelector("main")
      if (!main || prefersReducedMotion()) return

      e.preventDefault()
      main.classList.add("wp-turnstile-out")
      window.setTimeout(() => router.push(url.pathname + url.search + url.hash), OUT_DURATION_MS)
      // If the next page is slow to arrive, don't leave the old one hidden forever.
      window.setTimeout(() => main.classList.remove("wp-turnstile-out"), 1500)
    }
    document.addEventListener("click", onClick, true)
    return () => document.removeEventListener("click", onClick, true)
  }, [router])

  // Pointer tilt
  useEffect(() => {
    let active: HTMLElement | null = null

    const release = () => {
      if (!active) return
      active.style.transition = "transform 300ms cubic-bezier(0.1, 0.9, 0.2, 1)"
      active.style.transform = ""
      active = null
    }

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0 || prefersReducedMotion()) return
      const el = (e.target as Element | null)?.closest?.<HTMLElement>(TILT_TARGETS)
      if (!el) return

      const r = el.getBoundingClientRect()
      // -1..1 from the centre of the element
      const dx = ((e.clientX - r.left) / r.width) * 2 - 1
      const dy = ((e.clientY - r.top) / r.height) * 2 - 1
      // Pressing near the centre pushes the whole tile down; near an edge tips it.
      const edge = Math.max(Math.abs(dx), Math.abs(dy))
      const scale = 1 - 0.04 * (1 - edge)

      active = el
      el.style.transition = "transform 100ms ease-out"
      el.style.transform = `perspective(800px) rotateX(${-dy * MAX_TILT_DEG}deg) rotateY(${dx * MAX_TILT_DEG}deg) scale(${scale})`
    }

    document.addEventListener("pointerdown", onDown)
    window.addEventListener("pointerup", release)
    window.addEventListener("pointercancel", release)
    window.addEventListener("blur", release)
    return () => {
      document.removeEventListener("pointerdown", onDown)
      window.removeEventListener("pointerup", release)
      window.removeEventListener("pointercancel", release)
      window.removeEventListener("blur", release)
    }
  }, [])

  // Drop a stuck press state when the route changes underneath it.
  useEffect(() => {
    document.querySelectorAll<HTMLElement>(TILT_TARGETS).forEach((el) => (el.style.transform = ""))
  }, [pathname])

  return null
}
