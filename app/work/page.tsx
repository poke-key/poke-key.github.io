import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ThemeToggle } from "@/components/theme-toggle"
import Image from "next/image"

export default function WorkPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Sidebar />
      <div className="hidden lg:block fixed top-4 right-8 z-50">
        <ThemeToggle />
      </div>
      <main className="ml-0 lg:ml-64 p-8">
        <section className="max-w-4xl">
          <h2 className="text-2xl font-bold mb-6 text-foreground">work history</h2>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-4">
                  <Image
                    src="/Seal_of_the_United_States_Department_of_the_Treasury.svg.webp"
                    alt="U.S. Department of the Treasury Seal"
                    width={48}
                    height={48}
                    className="rounded-lg object-contain"
                  />
                  <div>
                    <CardTitle>Cybersecurity Software Engineer</CardTitle>
                    <CardDescription className="text-primary font-medium">
                      U.S. Department of the Treasury, Treasury Common Services Center (TCSC) • December 2026 – Present
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Full Stack Software Engineer</CardTitle>
                <CardDescription className="text-primary font-medium">Nubroad LLC</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Working on full-stack development projects, contributing to both frontend and backend systems.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
    </div>
  )
}
