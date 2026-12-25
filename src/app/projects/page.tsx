import type { Metadata } from "next";
import { Container } from "@/components/common/Container";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ProjectsGrid } from "@/components/projects/ProjectsGrid";

export const metadata: Metadata = {
  title: "Projects | James Ryan A. Lopez",
  description:
    "Selected web, Android, AI, and algorithms projects by James Ryan A. Lopez.",
};

export default function ProjectsPage() {
  return (
    <>
      <main className="light-page light-page--projects page-enter min-h-screen text-[var(--dark-text)]">
        <Navbar />
        <section className="pb-20 pt-36 md:pb-28 md:pt-44">
          <Container>
            <div className="mb-12 max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--gold-dark)]">
                Selected work
              </p>
              <h1 className="mt-5 font-heading text-4xl font-semibold leading-tight sm:text-5xl md:text-6xl">
                Welcome to my realm of wild projects and awesome creations.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-black/60">
                Browse web, Android, AI, and algorithms projects. Project
                information is included only where it is documented in the
                project materials or my resume.
              </p>
            </div>
            <ProjectsGrid />
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
