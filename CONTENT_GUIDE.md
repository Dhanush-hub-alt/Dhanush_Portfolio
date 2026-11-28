# Content Management Guide (`CONTENT_GUIDE.md`)

All portfolio content is centralized in `src/config/` and `src/data/` so updates never require modifying UI components.

## Source-of-Truth Policy

1. Keep all public claims strictly grounded in verified documents (resume, official certificates, published repositories).
2. Leave optional fields (`duration`, `repositoryUrl`, `liveDemoUrl`, `verificationUrl`, `certificateFile`) `undefined` when unavailable—the UI automatically hides unverified links rather than rendering broken placeholders.

## Where to Edit Content

- **Personal Profile, Contact Links, Biography, Highlight Metrics:** `src/config/portfolio.ts`
- **Navigation Items:** `src/config/navigation.ts`
- **Technical Skills & Categories:** `src/data/skills.ts`
- **Projects & Conceptual Architecture Nodes:** `src/data/projects.ts`
- **Internships, Trainings & Engineering Journey:** `src/data/experience.ts`
- **Education Timeline:** `src/data/education.ts`
- **Achievements:** `src/data/achievements.ts`
- **Certifications:** `src/data/certifications.ts`
- **Ask DK Assistant Grounded Knowledge:** Automatically reads from the modules above via `src/data/assistant-knowledge.ts` and `src/lib/assistant/knowledge-base.ts`.

## Replacing Original Media

- **Profile Photo:** Place the updated image in `public/images/profile/` and update `PROFILE.profilePhotoPath` in `src/config/portfolio.ts`.
- **Resume PDF:** Place the exact PDF in `public/documents/` and update `PROFILE.resumePath` and `PROFILE.resumeFileName` in `src/config/portfolio.ts`.
