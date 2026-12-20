export const navItems = [
  { href: "/", label: "home" },
  { href: "/projects", label: "projects" },
  { href: "/competitions", label: "competitions" },
  { href: "/resume", label: "resume" },
]

export const socialLinks = [
  { href: "https://www.linkedin.com/in/kunal-shrivastav/", title: "LinkedIn", icon: "fab fa-linkedin" },
  { href: "https://github.com/poke-key", title: "GitHub", icon: "fab fa-github" },
  { href: "https://www.instagram.com/president_50kunal.shrivastav/", title: "Instagram", icon: "fab fa-instagram" },
  { href: "https://x.com/poke_key123", title: "Twitter", icon: "fab fa-twitter" },
  { href: "https://www.youtube.com/channel/UCLh39eJgGBdkxXTrGqlbSYQ", title: "YouTube", icon: "fab fa-youtube" },
]

export function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/"
  return pathname === href || pathname.startsWith(`${href}/`)
}
