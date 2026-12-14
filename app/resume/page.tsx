import { Sidebar } from "@/components/sidebar"
import { ThemeToggle } from "@/components/theme-toggle"

const RESUME_FILE_ID = "1HFu2O8MdoTeYWc4qu0afkeM2DzowC1Ss"
const RESUME_PREVIEW_URL = `https://drive.google.com/file/d/${RESUME_FILE_ID}/preview`
const RESUME_VIEW_URL = `https://drive.google.com/file/d/${RESUME_FILE_ID}/view`
const RESUME_DOWNLOAD_URL = `https://drive.google.com/uc?export=download&id=${RESUME_FILE_ID}`

export default function Resume() {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <div className="hidden lg:block fixed top-4 right-8 z-50">
        <ThemeToggle />
      </div>
      <main className="ml-0 lg:ml-64 p-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <h2 className="text-2xl font-bold text-foreground">resume</h2>
            <div className="flex flex-wrap gap-3">
              <a
                href={RESUME_VIEW_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-border px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent/50 hover:text-foreground"
              >
                <i className="fas fa-external-link-alt"></i>
                open in new tab
              </a>
              <a
                href={RESUME_DOWNLOAD_URL}
                className="inline-flex items-center gap-2 rounded-md bg-accent px-3 py-2 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent/80"
              >
                <i className="fas fa-download"></i>
                download pdf
              </a>
            </div>
          </div>

          <div className="bg-card border border-border rounded-lg shadow-sm overflow-hidden">
            <iframe
              src={RESUME_PREVIEW_URL}
              title="Kunal Shrivastav — Resume"
              allow="autoplay"
              className="w-full h-[70vh] min-h-[600px] lg:h-[calc(100vh-12rem)] border-0"
            />
          </div>

          <p className="mt-4 text-sm text-muted-foreground">
            Can&apos;t see the resume?{" "}
            <a
              href={RESUME_VIEW_URL}
              target="_blank"
              rel="noreferrer"
              className="underline hover:text-foreground transition-colors"
            >
              View it on Google Drive
            </a>
            .
          </p>
        </div>
      </main>
    </div>
  )
}
