import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/common/Container";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "About | James Ryan A. Lopez",
  description:
    "About James Ryan A. Lopez, a Computer Science student at Bohol Island State University - Clarin Campus.",
};

const interests = [
  "Web applications",
  "Android development",
  "AI and machine learning",
  "Programming",
  "Systems and networking",
];

export default function AboutPage() {
  const highlightedProjects = projects.filter((project) =>
    ["unieclear", "mango-sense-ai"].includes(project.id),
  );

  return (
    <>
      <main className="dark-page dark-page--about page-enter min-h-screen text-[var(--white-text)]">
        <Navbar />
        <section className="pb-20 pt-36 md:pb-28 md:pt-44">
          <Container>
            <div className="max-w-4xl">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--gold-primary)]">
                About me
              </p>
              <h1 className="mt-6 font-heading text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
                Learning by making things that work.
              </h1>
              <p className="mt-8 max-w-3xl text-lg leading-8 text-white/65">
                {profile.aboutDescription}
              </p>
            </div>

            <div className="mt-16 grid gap-12 border-t border-white/15 pt-10 md:grid-cols-[0.7fr_1.3fr] md:gap-16">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--gold-primary)]">
                  What I enjoy
                </p>
                <h2 className="mt-4 font-heading text-2xl font-semibold">
                  Areas I’m exploring
                </h2>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {interests.map((interest) => (
                    <li
                      key={interest}
                      className="rounded-full border border-white/15 px-4 py-2 text-sm text-white/75"
                    >
                      {interest}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--gold-primary)]">
                  Education
                </p>
                <div className="mt-4 space-y-4">
                  {profile.education.map((entry) => (
                    <article
                      key={`${entry.qualification}-${entry.institution}`}
                      className="polish-card scroll-reveal rounded-2xl border border-white/10 bg-white/[0.05] p-6"
                    >
                      <p className="font-heading text-xl font-semibold">
                        {entry.qualification}
                      </p>
                      <p className="mt-2 text-sm text-white/65">
                        {entry.institution}
                      </p>
                      <p className="mt-3 text-xs font-medium text-[var(--gold-light)]">
                        {entry.period}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            </div>

            <section className="mt-16 border-t border-white/15 pt-10">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--gold-primary)]">
                    Selected projects
                  </p>
                  <h2 className="mt-4 font-heading text-3xl font-semibold">
                    Learning through building
                  </h2>
                </div>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 text-sm font-medium hover:text-[var(--gold-light)]"
                >
                  Browse all projects <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
              <div className="mt-7 grid gap-4 md:grid-cols-2">
                {highlightedProjects.map((project) => (
                  <Link
                    key={project.id}
                    href={`/projects/${project.slug}`}
                    className="polish-card scroll-reveal rounded-2xl border border-white/10 bg-white/[0.05] p-6 transition-colors hover:border-[var(--gold-dark)]/60"
                  >
                    <h3 className="font-heading text-xl font-semibold">
                      {project.name}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-white/60">
                      {project.description}
                    </p>
                  </Link>
                ))}
              </div>
            </section>

            <div className="mt-16 flex flex-col gap-4 border-t border-white/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-2xl text-sm leading-6 text-white/60">
                I’m looking for a position where I can apply my interests in
                programming, systems, and networking.
              </p>
              <Link
                href="/contact"
                className="polish-action inline-flex shrink-0 items-center gap-2 rounded-full bg-[var(--gold-primary)] px-5 py-3 text-sm font-semibold text-[var(--dark-text)] hover:bg-[var(--gold-light)]"
              >
                Get in touch <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
