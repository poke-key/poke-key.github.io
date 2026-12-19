import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ThemeToggle } from "@/components/theme-toggle"
import Image from "next/image"

function ResourceLink({
  href,
  icon,
  label,
}: {
  href: string
  icon: string
  label: string
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
    >
      <i className={`${icon} text-[11px] text-muted-foreground`}></i>
      {label}
    </a>
  )
}

export default function CompetitionsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Sidebar />
      <div className="hidden lg:block fixed top-4 right-8 z-50">
        <ThemeToggle />
      </div>
      <main className="ml-0 lg:ml-64 p-8">
        <section className="max-w-4xl">
          <h2 className="text-2xl font-bold mb-6 text-foreground">competitions</h2>
          <div className="space-y-4">
            <Card>
              <CardHeader className="p-4 pb-2">
                <div className="flex items-start gap-3">
                  <a href="https://www.anduril.com/" target="_blank" rel="noreferrer" className="shrink-0 transition-opacity hover:opacity-80">
                    <Image
                      src="/anduril-logo.png"
                      alt="Anduril logo"
                      width={48}
                      height={48}
                      className="rounded-md object-contain bg-black shrink-0"
                    />
                  </a>
                  <div>
                    <CardTitle className="text-base">Anduril AI Grand Prix</CardTitle>
                    <p className="text-xs text-muted-foreground mt-1">January 2026 – August 2026</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="px-4 pb-4 pt-2 space-y-3">
                <ul className="text-sm text-muted-foreground list-disc pl-4 space-y-1">
                  <li>Co-led a team of 8 building autonomous drone software for a competitive AI challenge.</li>
                  <li>Developed computer vision and path-planning for simulated autonomous navigation.</li>
                  <li>Set up simulator infrastructure and testing workflows to speed up development.</li>
                  <li>Coordinated technical plans and task distribution across the team.</li>
                  <li>Integrated MAVLink for drone command, telemetry, and interoperability.</li>
                </ul>
                <p className="text-xs text-muted-foreground">
                  <span className="font-medium text-foreground">team: </span>
                  Kunal Shrivastav, Ram Rao, Samyak Kakatur, Yat Chun Wong, Trung Nguyen, Sameer Faisal, Ryan Yang,
                  David Vayntrub
                </p>
                <div className="flex flex-wrap gap-2">
                  <ResourceLink
                    href="https://www.youtube.com/watch?v=fClIBrkBfA4"
                    icon="fab fa-youtube"
                    label="demo"
                  />
                  <ResourceLink
                    href="https://github.com/busted-bois"
                    icon="fab fa-github"
                    label="github"
                  />
                </div>
                <div className="flex flex-wrap gap-3">
                  <div className="relative w-full max-w-[260px] overflow-hidden rounded-md border border-border aspect-video">
                    <iframe
                      src="https://www.youtube.com/embed/fClIBrkBfA4"
                      title="Anduril AI Grand Prix demo"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="absolute inset-0 h-full w-full"
                    />
                  </div>
                  <div className="relative w-full max-w-[360px] overflow-hidden rounded-md aspect-[1920/835]">
                    <Image
                      src="/images/anduril-ai-grand-prix-team.jpeg"
                      alt="Anduril AI Grand Prix team"
                      fill
                      className="object-cover object-left-bottom"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="p-4 pb-2">
                <div className="flex items-start gap-3">
                  <a href="https://www.paradigm.xyz/" target="_blank" rel="noreferrer" className="shrink-0 transition-opacity hover:opacity-80">
                    <Image
                      src="/fay-paradigm-logo.png"
                      alt="Frontiers Paradigm logo"
                      width={48}
                      height={48}
                      className="rounded-md object-contain bg-black shrink-0"
                    />
                  </a>
                  <div>
                    <CardTitle className="text-base">Frontiers Paradigm Hackathon</CardTitle>
                    <p className="text-xs text-muted-foreground mt-1">August 2025</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="px-4 pb-4 pt-2 space-y-3">
                <p className="text-sm text-muted-foreground">
                  Open source decentralized vehicle marketplace with smart contracts for vehicle registration &amp; data
                  monetization, implementing HD wallet derivation in Rust for cryptographically signed condition
                  reports and trustless automotive transactions. Vehicle-Net is interacted with on a full-stack Web3
                  application with Next.js frontend &amp; Rust CLI, enabling vehicle owners to list GPS/diagnostic data
                  products on-chain with streaming payments and buyers to verify authentic vehicle data through Ethereum
                  blockchain verification.
                </p>
                <p className="text-xs text-muted-foreground">
                  <span className="font-medium text-foreground">team: </span>
                  Kunal Shrivastav, Samyak Kakatur, Yat Chun Wong
                </p>
                <div className="flex flex-wrap gap-2">
                  <ResourceLink
                    href="https://github.com/poke-key/vehicle-net"
                    icon="fab fa-github"
                    label="github"
                  />
                  <ResourceLink
                    href="https://docs.google.com/presentation/d/1HiPIfRf1jkPTRuoiwn7gXN0eGIoMOU_uSsRnSz6m32w/edit"
                    icon="fas fa-file-powerpoint"
                    label="slides"
                  />
                </div>
                <div className="relative w-full max-w-[240px] overflow-hidden rounded-md aspect-[900/762]">
                  <Image
                    src="/images/frontiers-hackathon-team.jpeg"
                    alt="Frontiers Paradigm Hackathon team"
                    fill
                    className="object-cover"
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="p-4 pb-2">
                <div className="flex items-start gap-3">
                  <a href="https://lac.tf/" target="_blank" rel="noreferrer" className="shrink-0 transition-opacity hover:opacity-80">
                    <Image
                      src="/lactf-logo.png"
                      alt="LA CTF logo"
                      width={96}
                      height={48}
                      className="h-12 w-24 rounded-md object-contain bg-[#0b1220] px-1.5 shrink-0"
                    />
                  </a>
                  <div>
                    <CardTitle className="text-base">LA CTF 2025</CardTitle>
                    <p className="text-xs text-muted-foreground mt-1">February 2025</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="px-4 pb-4 pt-2 space-y-3">
                <p className="text-sm text-muted-foreground">
                  Led and mentored a team of 4 students, solving 20+ challenges across cryptography, web exploitation,
                  binary exploitation, reverse engineering, and forensics using Ghidra, pwntools, and Wireshark.
                </p>
                <p className="text-xs text-muted-foreground">
                  <span className="font-medium text-foreground">team: </span>
                  Kunal Shrivastav, Ram Rao, Samyak Kakatur, Yat Chun Wong
                </p>
                <div className="relative w-full max-w-[220px] overflow-hidden rounded-md aspect-[4/3]">
                  <Image
                    src="/images/la-ctf-2025-team.jpeg"
                    alt="LA CTF 2025 team"
                    fill
                    className="object-cover object-bottom"
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
    </div>
  )
}
