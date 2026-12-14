import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ThemeToggle } from "@/components/theme-toggle"
import Image from "next/image"

export default function Home() {
  const skills = {
    languages: [
      "Python",
      "C/C++/C#",
      "Java",
      "Rust",
      "TypeScript",
      "Go",
      "CUDA",
      "Solidity",
      "Bash",
    ],
    frameworks: [
      "React.js",
      ".NET",
      "Windows Form",
      "Arduino",
      "Electron",
      "PostgreSQL",
      "shadcn/ui",
      "Docker",
      "Kubernetes",
      "Flask",
      "Web3.js",
      "Ethereum",
    ],
    tools: [
      "Git",
      "VS Code",
      "Visual Studio",
      "AWS",
      "Azure",
      "Supabase",
      "GCP",
      "Linux",
      "Jupyter Notebook",
    ],
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Sidebar />
      
      {/* Mobile header */}
      <div className="lg:hidden sticky top-0 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <Image
              src="/linkedin_pfp.jpg"
              alt="Kunal Shrivastav"
              width={40}
              height={40}
              className="rounded-full object-cover"
            />
            <div>
              <h1 className="text-lg font-bold text-foreground">kunal shrivastav</h1>
              <div className="flex space-x-2 mt-1">
                <a
                  href="https://www.linkedin.com/in/kunal-shrivastav/"
                  target="_blank"
                  title="LinkedIn"
                  rel="noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  <i className="fab fa-linkedin text-sm"></i>
                </a>
                <a
                  href="https://github.com/poke-key"
                  target="_blank"
                  title="GitHub"
                  rel="noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  <i className="fab fa-github text-sm"></i>
                </a>
                <a
                  href="https://www.instagram.com/president_50kunal.shrivastav/"
                  target="_blank"
                  title="Instagram"
                  rel="noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  <i className="fab fa-instagram text-sm"></i>
                </a>
                <a
                  href="https://x.com/poke_key123"
                  target="_blank"
                  title="Twitter"
                  rel="noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  <i className="fab fa-twitter text-sm"></i>
                </a>
              </div>
            </div>
          </div>
          <ThemeToggle />
        </div>
        
        {/* Mobile navigation */}
        <div className="px-4 pb-4">
          <nav className="flex flex-wrap gap-1 space-x-0">
            <a href="/" className="px-3 py-2 rounded-md text-sm font-medium bg-accent text-accent-foreground">
              home
            </a>
            <a href="/projects" className="px-3 py-2 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent/50">
              projects
            </a>
            <a href="/competitions" className="px-3 py-2 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent/50">
              competitions
            </a>
            <a href="/resume" className="px-3 py-2 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent/50">
              resume
            </a>
          </nav>
        </div>
      </div>

      {/* Desktop theme toggle */}
      <div className="hidden lg:block fixed top-4 right-8 z-50">
        <ThemeToggle />
      </div>
      
      <main className="ml-0 lg:ml-64 p-4 lg:p-8">
        <div className="max-w-4xl space-y-8 lg:space-y-12">
          <section className="grid gap-6 md:grid-cols-2 md:items-start">
            <div>
              <h2 className="text-2xl font-bold mb-4 text-foreground">work history</h2>
              <div className="space-y-3">
                <Card>
                  <CardHeader className="p-4">
                    <div className="flex items-start gap-3">
                      <Image
                        src="/Seal_of_the_United_States_Department_of_the_Treasury.svg.webp"
                        alt="U.S. Department of the Treasury Seal"
                        width={36}
                        height={36}
                        className="rounded-md object-contain shrink-0"
                      />
                      <div>
                        <CardTitle className="text-base">Cybersecurity Software Engineer</CardTitle>
                        <CardDescription className="text-primary font-medium">
                          U.S. Department of the Treasury, Treasury Common Services Center (TCSC)
                        </CardDescription>
                        <p className="text-xs text-muted-foreground mt-1">December 2026 – Present</p>
                      </div>
                    </div>
                  </CardHeader>
                </Card>

                <Card>
                  <CardHeader className="p-4">
                    <div className="flex items-start gap-3">
                      <Image
                        src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/nubroad_logo.jpg-b45rJm0cEb4HtnQxER8i3AQvzNjXAR.jpeg"
                        alt="Nubroad Logo"
                        width={36}
                        height={36}
                        className="rounded-md shrink-0"
                      />
                      <div>
                        <CardTitle className="text-base">Full Stack Software Engineer</CardTitle>
                        <CardDescription className="text-primary font-medium">Nubroad LLC</CardDescription>
                        <p className="text-xs text-muted-foreground mt-1">June 2024 – Present</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="px-4 pb-4 pt-0 space-y-2">
                    <div>
                      <p className="text-xs font-medium text-foreground">
                        Kubelinc <span className="text-muted-foreground font-normal">· Nov. 2025 – Present</span>
                      </p>
                      <p className="text-muted-foreground text-xs">
                        Cross-platform product ownership platform for iOS and Android with a tamper-evident audit ledger,
                        automated recall matching, and AI warranty/receipt parsing on GCP, Supabase, and FastAPI.
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-foreground">
                        SipChat <span className="text-muted-foreground font-normal">· June 2024 – Oct. 2025</span>
                      </p>
                      <p className="text-muted-foreground text-xs">
                        Cross-platform Electron messaging client integrating IMAP/Gmail APIs for SMS-over-VoIP, built with
                        React, TypeScript, and Go.
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="p-4 pb-2">
                    <div className="flex items-start gap-3">
                      <Image
                        src="/ucr-logo-vertical.png"
                        alt="UC Riverside Logo"
                        width={36}
                        height={36}
                        className="rounded-md shrink-0"
                      />
                      <div>
                        <CardTitle className="text-base">Grader</CardTitle>
                        <CardDescription className="text-primary font-medium">
                          University of California, Riverside
                        </CardDescription>
                        <p className="text-xs text-muted-foreground mt-1">Sep. 2024 – June 2025</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="px-4 pb-4 pt-0">
                    <p className="text-xs font-medium text-foreground">CS009B – Data Oriented Python for Programmers II</p>
                    <p className="text-muted-foreground text-xs">
                      Graded 8 programming assignments and 2 exams per student, providing consistent standards and
                      detailed feedback.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4 text-foreground">education</h2>
              <Card>
                <CardHeader className="p-4 pb-2">
                  <div className="flex items-start gap-3">
                    <Image
                      src="/UC_Riverside_seal.svg"
                      alt="UC Riverside Seal"
                      width={36}
                      height={36}
                      className="rounded-md object-contain shrink-0"
                    />
                    <div>
                      <CardTitle className="text-base">University of California Riverside</CardTitle>
                      <CardDescription className="text-primary font-medium">
                        Bachelor&apos;s of Science - Computer Science
                      </CardDescription>
                      <p className="text-xs text-muted-foreground mt-1">Sept. 2022 - June 2025</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="px-4 pb-4 pt-2">
                  <p className="text-xs font-medium text-foreground mb-2">relevant coursework</p>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      "Data Structures & Algorithms",
                      "Discrete Structures",
                      "x86 Assembly",
                      "Software Construction",
                      "Embedded Systems",
                      "Compiler Design",
                      "Optimization",
                      "Computer Networks",
                      "Artificial Intelligence",
                      "Computer Security",
                      "Software Engineering",
                      "GPU Programming",
                      "Operating Systems",
                    ].map((course) => (
                      <Badge key={course} variant="secondary" className="font-medium text-xs">
                        {course}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-6 text-foreground">tech stack</h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-3 text-foreground">languages</h3>
                <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
                  <div className="flex flex-col items-center gap-1 p-2">
                    <Image src="/python-logo.svg" alt="Python Logo" width={32} height={32} className="rounded" />
                    <span className="text-xs font-medium text-foreground">Python</span>
                  </div>
                  <div className="flex flex-col items-center gap-1 p-2">
                    <Image src="/csharp-logo.svg" alt="C# Logo" width={32} height={32} className="rounded" />
                    <span className="text-xs font-medium text-foreground">C#</span>
                  </div>
                  <div className="flex flex-col items-center gap-1 p-2">
                    <Image src="/cpp-logo.svg" alt="C++ Logo" width={32} height={32} className="rounded" />
                    <span className="text-xs font-medium text-foreground">C++</span>
                  </div>
                  <div className="flex flex-col items-center gap-1 p-2">
                    <Image src="/c-logo.png" alt="C Logo" width={32} height={32} className="rounded" />
                    <span className="text-xs font-medium text-foreground">C</span>
                  </div>
                  <div className="flex flex-col items-center gap-1 p-2">
                    <Image src="/java-logo.svg" alt="Java Logo" width={26} height={26} className="rounded" />
                    <span className="text-xs font-medium text-foreground">Java</span>
                  </div>
                  <div className="flex flex-col items-center gap-1 p-2">
                    <Image src="/rust-logo.svg" alt="Rust Logo" width={32} height={32} className="rounded" />
                    <span className="text-xs font-medium text-foreground">Rust</span>
                  </div>
                  <div className="flex flex-col items-center gap-1 p-2">
                    <Image src="/typescript-logo.svg" alt="TypeScript Logo" width={32} height={32} className="rounded" />
                    <span className="text-xs font-medium text-foreground">TypeScript</span>
                  </div>
                  <div className="flex flex-col items-center gap-1 p-2">
                    <Image src="/cuda-logo.svg" alt="CUDA Logo" width={32} height={32} className="rounded" />
                    <span className="text-xs font-medium text-foreground">CUDA</span>
                  </div>
                  <div className="flex flex-col items-center gap-1 p-2">
                    <Image src="/solidity-logo.svg" alt="Solidity Logo" width={20} height={20} className="rounded" />
                    <span className="text-xs font-medium text-foreground">Solidity</span>
                  </div>
                  <div className="flex flex-col items-center gap-1 p-2">
                    <Image src="/go-logo.svg" alt="Go Logo" width={36} height={36} className="rounded" />
                    <span className="text-xs font-medium text-foreground">Go</span>
                  </div>
                  <div className="flex flex-col items-center gap-1 p-2">
                    <Image src="/bash-logo.svg" alt="Bash Logo" width={26} height={26} className="rounded" />
                    <span className="text-xs font-medium text-foreground">Bash</span>
                  </div>
                  {skills.languages
                    .filter((skill) => !["C/C++/C#", "Python", "Java", "Rust", "TypeScript", "CUDA", "Solidity", "Go", "Bash"].includes(skill))
                    .map((skill, index) => (
                      <Badge key={index + 1} variant="secondary" className="font-medium">
                        {skill}
                      </Badge>
                    ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-3 text-foreground">frameworks</h3>
                <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
                  <div className="flex flex-col items-center gap-1 p-2">
                    <Image src="/react-logo.svg" alt="React Logo" width={32} height={32} className="rounded" />
                    <span className="text-xs font-medium text-foreground">React.js</span>
                  </div>
                  <div className="flex flex-col items-center gap-1 p-2">
                    <Image src="/dotnet-logo.svg" alt=".NET Logo" width={32} height={32} className="rounded" />
                    <span className="text-xs font-medium text-foreground">.NET</span>
                  </div>
                  <div className="flex flex-col items-center gap-1 p-2">
                    <Image src="/windows-form-logo.svg" alt="Windows Form Logo" width={48} height={48} className="rounded" />
                    <span className="text-xs font-medium text-foreground">Windows Form</span>
                  </div>
                  <div className="flex flex-col items-center gap-1 p-2">
                    <Image src="/arduino-logo.svg" alt="Arduino Logo" width={48} height={48} className="rounded" />
                    <span className="text-xs font-medium text-foreground">Arduino</span>
                  </div>
                  <div className="flex flex-col items-center gap-1 p-2">
                    <Image src="/electron-logo.svg" alt="Electron Logo" width={32} height={32} className="rounded" />
                    <span className="text-xs font-medium text-foreground">Electron</span>
                  </div>
                  <div className="flex flex-col items-center gap-1 p-2">
                    <Image src="/postgresql-logo.svg" alt="PostgreSQL Logo" width={32} height={32} className="rounded" />
                    <span className="text-xs font-medium text-foreground">PostgreSQL</span>
                  </div>
                  <div className="flex flex-col items-center gap-1 p-2">
                    <Image src="/shadcn-ui-logo.svg" alt="shadcn/ui Logo" width={32} height={32} className="rounded" />
                    <span className="text-xs font-medium text-foreground">shadcn/ui</span>
                  </div>
                  <div className="flex flex-col items-center gap-1 p-2">
                    <Image src="/docker-logo.svg" alt="Docker Logo" width={48} height={48} className="rounded" />
                    <span className="text-xs font-medium text-foreground">Docker</span>
                  </div>
                  <div className="flex flex-col items-center gap-1 p-2">
                    <Image src="/kubernetes-logo.svg" alt="Kubernetes Logo" width={32} height={32} className="rounded" />
                    <span className="text-xs font-medium text-foreground">Kubernetes</span>
                  </div>
                  <div className="flex flex-col items-center gap-1 p-2">
                    <Image src="/Flask-Dark.svg" alt="Flask Logo" width={32} height={32} className="rounded" />
                    <span className="text-xs font-medium text-foreground">Flask</span>
                  </div>
                  <div className="flex flex-col items-center gap-1 p-2">
                    <Image src="/web3js-logo.svg" alt="Web3.js Logo" width={32} height={32} className="rounded" />
                    <span className="text-xs font-medium text-foreground">Web3.js</span>
                  </div>
                  <div className="flex flex-col items-center gap-1 p-2">
                    <Image src="/ethereum-logo.svg" alt="Ethereum Logo" width={32} height={32} className="rounded" />
                    <span className="text-xs font-medium text-foreground">Ethereum</span>
                  </div>
                  {skills.frameworks
                    .filter((skill) => !["React.js", ".NET", "Windows Form", "Arduino", "Electron", "PostgreSQL", "shadcn/ui", "Docker", "Kubernetes", "Flask", "Web3.js", "Ethereum"].includes(skill))
                    .map((skill, index) => (
                      <Badge key={index + 1} variant="secondary" className="font-medium">
                        {skill}
                      </Badge>
                    ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-3 text-foreground">developer tools</h3>
                <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
                  <div className="flex flex-col items-center gap-1 p-2">
                    <Image src="/git-logo.svg" alt="Git Logo" width={32} height={32} className="rounded" />
                    <span className="text-xs font-medium text-foreground">Git</span>
                  </div>
                  <div className="flex flex-col items-center gap-1 p-2">
                    <Image src="/vscode-logo.svg" alt="VS Code Logo" width={32} height={32} className="rounded" />
                    <span className="text-xs font-medium text-foreground">VS Code</span>
                  </div>
                  <div className="flex flex-col items-center gap-1 p-2">
                    <Image src="/visual-studio-logo.svg" alt="Visual Studio Logo" width={32} height={32} className="rounded" />
                    <span className="text-xs font-medium text-foreground">Visual Studio</span>
                  </div>
                  <div className="flex flex-col items-center gap-1 p-2">
                    <Image src="/aws-logo.svg" alt="AWS Logo" width={48} height={48} className="rounded" />
                    <span className="text-xs font-medium text-foreground">AWS</span>
                  </div>
                  <div className="flex flex-col items-center gap-1 p-2">
                    <Image src="/azure-logo.svg" alt="Azure Logo" width={32} height={32} className="rounded" />
                    <span className="text-xs font-medium text-foreground">Azure</span>
                  </div>
                  <div className="flex flex-col items-center gap-1 p-2">
                    <Image src="/supabase-logo.svg" alt="Supabase Logo" width={32} height={32} className="rounded" />
                    <span className="text-xs font-medium text-foreground">Supabase</span>
                  </div>
                  <div className="flex flex-col items-center gap-1 p-2">
                    <Image src="/gcp-logo.svg" alt="GCP Logo" width={48} height={48} className="rounded" />
                    <span className="text-xs font-medium text-foreground">GCP</span>
                  </div>
                  <div className="flex flex-col items-center gap-1 p-2">
                    <Image src="/linux-logo.svg" alt="Linux Logo" width={32} height={32} className="rounded" />
                    <span className="text-xs font-medium text-foreground">Linux</span>
                  </div>
                  <div className="flex flex-col items-center gap-1 p-2">
                    <Image src="/jupyter-logo.svg" alt="Jupyter Notebook Logo" width={32} height={32} className="rounded" />
                    <span className="text-xs font-medium text-foreground">Jupyter Notebook</span>
                  </div>
                  {skills.tools
                    .filter((skill) => !["Git", "VS Code", "Visual Studio", "AWS", "Azure", "Supabase", "GCP", "Linux", "Jupyter Notebook"].includes(skill))
                    .map((skill, index) => (
                      <Badge key={index + 1} variant="secondary" className="font-medium">
                        {skill}
                      </Badge>
                    ))}
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}
