import type { Metadata } from "next";
import {
  Braces,
  Code2,
  Database,
  Smartphone,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/common/Container";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { skillCategories } from "@/data/skills";

export const metadata: Metadata = {
  title: "Skills | James Ryan A. Lopez",
  description:
    "Programming languages, web and Android technologies, databases, and developer tools listed in James Ryan A. Lopez's resume.",
};

const categoryIcons: Record<string, LucideIcon> = {
  "programming-languages": Braces,
  "web-development": Code2,
  "android-development": Smartphone,
  "databases-and-services": Database,
  "developer-tools": Wrench,
};

export default function SkillsPage() {
  return (
    <>
      <main className="dark-page dark-page--skills page-enter min-h-screen text-[var(--white-text)]">
        <Navbar />
        <section className="pb-20 pt-36 md:pb-28 md:pt-44">
          <Container>
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--gold-primary)]">
                My toolkit
              </p>
              <h1 className="mt-6 font-heading text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
                Skills that fuel my passion.
              </h1>
              <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-white/60">
                A snapshot of the languages, platforms, and tools listed in my
                resume. This is a list of technologies, not a proficiency
                ranking.
              </p>
            </div>

            <div className="mt-16 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {skillCategories.map((category) => {
                const Icon = categoryIcons[category.id];

                return (
                  <article
                    key={category.id}
                    className="polish-card scroll-reveal rounded-2xl border border-white/10 bg-white/[0.06] p-6 transition-colors hover:border-[var(--gold-dark)]/60 hover:bg-white/[0.09]"
                  >
                    <div className="flex items-start gap-4">
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[var(--gold-primary)]/10 text-[var(--gold-primary)]">
                        <Icon size={21} aria-hidden="true" />
                      </span>
                      <div>
                        <h2 className="font-heading text-xl font-semibold">
                          {category.title}
                        </h2>
                        <p className="mt-2 text-sm leading-6 text-white/55">
                          {category.description}
                        </p>
                      </div>
                    </div>
                    <ul
                      aria-label={`${category.title} technologies`}
                      className="mt-6 grid grid-cols-2 gap-3"
                    >
                      {category.technologies.map((technology) => (
                        <li
                          key={technology.name}
                          className="flex min-h-12 items-center gap-3 rounded-xl border border-white/10 bg-black/20 px-3 py-2"
                        >
                          <span
                            aria-hidden="true"
                            className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-white/10 font-heading text-[10px] font-bold text-[var(--gold-light)]"
                          >
                            {technology.mark}
                          </span>
                          <span className="text-sm text-white/85">
                            {technology.name}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
