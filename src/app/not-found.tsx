import { ArrowLeft, FolderGit2, Home } from "lucide-react";
import { Badge, ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";

export default function NotFound() {
  return (
    <section className="flex min-h-[72vh] items-center py-20">
      <Container>
        <div className="surface-elevated mx-auto max-w-2xl rounded-2xl p-8 sm:p-12 text-center">
          <Badge tone="crimson">HTTP 404 • Route Not Found</Badge>
          <h1 className="mt-5 font-display text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-5xl">
            404 — Lost in the code.
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[var(--muted-foreground)] sm:text-base">
            The requested portfolio route does not exist or has moved. Return to the homepage or
            explore verified projects directly.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <ButtonLink href="/" variant="primary" size="lg">
              <Home className="h-4 w-4" aria-hidden="true" />
              <span>Return Home</span>
            </ButtonLink>
            <ButtonLink href="/projects" variant="outline" size="lg">
              <FolderGit2 className="h-4 w-4" aria-hidden="true" />
              <span>Browse Projects</span>
            </ButtonLink>
            <ButtonLink href="/resume" variant="ghost" size="lg">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>View Resume</span>
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
