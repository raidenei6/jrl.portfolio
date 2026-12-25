import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Container } from "@/components/common/Container";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";

export default function Home() {
  return (
    <>
      <main id="top" className="light-page light-page--home page-enter">
        <section className="relative min-h-[720px] overflow-hidden bg-[#aaaead] pt-24 text-white md:min-h-[780px]">
          <Navbar />
          <div className="absolute inset-0">
            <Image
              src="/images/profile/camera-photo.jpg"
              alt={`${profile.displayName} holding a camera`}
              fill
              priority
              sizes="100vw"
              className="object-cover object-[center_42%] opacity-40 grayscale"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/15 to-black/5" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/20" />
          </div>
          <Container className="relative z-10 flex min-h-[630px] flex-col justify-end pb-16 md:min-h-[690px] md:pb-20">
            <div className="max-w-4xl">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.28em] text-[var(--gold-light)]">
                Computer Science · Bohol, Philippines
              </p>
              <h1 className="font-heading text-5xl font-bold leading-[0.98] tracking-[-0.05em] sm:text-7xl md:text-8xl lg:text-9xl">
                Developer
                <br />
                <span className="text-white/75">&amp; Creator</span>
              </h1>
              <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                <p className="max-w-lg text-base leading-7 text-white/85 sm:text-lg">
                  {profile.shortIntroduction}
                </p>
                <a
                  href="#about"
                  className="inline-flex w-fit items-center gap-3 text-sm font-semibold"
                >
                  Explore
                  <span className="flex size-11 items-center justify-center rounded-full border border-white/60 transition-colors hover:bg-white hover:text-black">
                    <ArrowDown size={17} aria-hidden="true" />
                  </span>
                </a>
              </div>
            </div>
          </Container>
          <div className="absolute bottom-7 right-8 z-10 hidden max-w-48 text-right text-xs leading-5 text-white/75 lg:block">
            {profile.displayName}
            <br />
            {profile.professionalTitle}
          </div>
        </section>

        <section id="about" className="py-20 md:py-28">
          <Container>
            <div className="grid gap-12 md:grid-cols-[1.3fr_0.7fr] md:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--gold-dark)]">
                  A little about me
                </p>
                <h2 className="mt-5 max-w-3xl font-heading text-3xl font-semibold leading-tight sm:text-4xl md:text-5xl">
                  Curiosity, practical problem-solving, and a love for building.
                </h2>
                <p className="mt-6 max-w-2xl text-base leading-7 text-black/65">
                  {profile.aboutDescription}
                </p>
              </div>
              <div className="border-l border-[var(--gold-primary)] pl-6">
                <p className="font-heading text-2xl font-semibold">
                  {profile.availabilityStatus}
                </p>
                <p className="mt-2 text-sm leading-6 text-black/60">
                  Bachelor of Science in Computer Science
                  <br />
                  Bohol Island State University — Clarin Campus
                </p>
                <a
                  href={`mailto:${profile.email}`}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold hover:text-[var(--gold-dark)]"
                >
                  Get in touch <ArrowRight size={16} aria-hidden="true" />
                </a>
              </div>
            </div>
          </Container>
        </section>

        <section
          id="projects"
          className="home-projects-surface bg-[#efeee9] py-20 md:py-28"
        >
          <Container>
            <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--gold-dark)]">
                  Selected work
                </p>
                <h2 className="mt-4 font-heading text-4xl font-semibold sm:text-5xl">
                  Impressive works
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-6 text-black/60">
                A selection of academic and development projects. Each
                description reflects information available in my resume and
                public project details.
              </p>
            </div>
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {projects
                .filter((project) => project.featured)
                .map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                />
                ))}
            </div>
            <div className="mt-9 flex justify-center">
              <Link
                href="/projects"
                className="polish-action inline-flex items-center gap-2 rounded-full border border-black/20 px-5 py-3 text-sm font-semibold transition-colors hover:border-[var(--gold-dark)] hover:bg-white"
              >
                Explore projects <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </Container>
        </section>

        <section id="contact" className="py-20 md:py-28">
          <Container>
            <div className="isolate relative flex flex-col gap-8 overflow-hidden border-y border-black/15 py-10 md:flex-row md:items-center md:justify-between md:py-14">
              <Image
                src="/images/decorations/get-in-touch-1600x600.png"
                alt=""
                fill
                sizes="(max-width: 768px) 1px, 1200px"
                aria-hidden="true"
                className="pointer-events-none hidden object-cover object-center md:block"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-[var(--light-bg)] via-[var(--light-bg)]/80 to-transparent md:block"
              />
              <div className="relative z-10">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--gold-dark)]">
                  That’s all for now
                </p>
                <h2 className="mt-4 max-w-xl font-heading text-4xl font-semibold leading-tight sm:text-5xl">
                  Got a project in mind? Let’s talk.
                </h2>
              </div>
              <a
                href={`mailto:${profile.email}`}
                className="contact-cta-link polish-action group relative z-10 inline-flex size-32 shrink-0 flex-col items-center justify-center rounded-full text-center text-[var(--dark-text)]"
              >
                <span
                  aria-hidden="true"
                  className="contact-cta-ring pointer-events-none absolute rounded-full border border-white/60"
                />
                <span className="relative z-10 text-[10px] font-bold uppercase tracking-[0.18em]">
                  Get in
                </span>
                <span className="relative z-10 -mt-1 font-heading text-lg font-semibold leading-none">
                  touch
                </span>
                <span
                  aria-hidden="true"
                  className="contact-cta-arrow relative z-10 mt-2 flex size-7 items-center justify-center rounded-full border border-black/15 bg-black/10"
                >
                  <ArrowRight size={14} />
                </span>
              </a>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
