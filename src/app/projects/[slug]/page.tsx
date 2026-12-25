import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ExternalLink } from "lucide-react";
import { notFound } from "next/navigation";
import { Container } from "@/components/common/Container";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { getProjectBySlug, projects } from "@/data/projects";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project not found | James Ryan A. Lopez" };
  }

  return {
    title: `${project.name} | Projects`,
    description: project.description,
  };
}

function ProjectListSection({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  return (
    <section>
      <h2 className="font-heading text-2xl font-semibold">{title}</h2>
      {items.length > 0 ? (
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-black/70">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : (
        <p className="mt-3 text-sm leading-6 text-black/55">
          Details are not available in the project materials reviewed so far.
        </p>
      )}
    </section>
  );
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const relatedProjects = projects.filter(
    (candidate) =>
      candidate.id !== project.id &&
      candidate.category.some((category) => project.category.includes(category)),
  );

  return (
    <>
      <main className="page-enter min-h-screen bg-[var(--light-bg)] text-[var(--dark-text)]">
        <Navbar />
        <section className="pb-20 pt-36 md:pb-28 md:pt-44">
          <Container>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm font-medium hover:text-[var(--gold-dark)]"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              All projects
            </Link>
            <div className="mt-9 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
              <div>
                <ul className="flex flex-wrap gap-2">
                  {project.category.map((category) => (
                    <li
                      key={category}
                      className="rounded-full bg-[var(--gold-primary)]/20 px-3 py-1 text-xs font-medium"
                    >
                      {category}
                    </li>
                  ))}
                </ul>
                <h1 className="mt-5 font-heading text-4xl font-semibold sm:text-5xl md:text-6xl">
                  {project.name}
                </h1>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-black/65">
                  {project.longDescription}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--dark-bg)] px-5 py-3 text-sm font-semibold text-white hover:bg-black/80"
                >
                  <ExternalLink size={16} aria-hidden="true" />
                  GitHub repository
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-black/20 px-5 py-3 text-sm font-semibold hover:border-[var(--gold-dark)]"
                  >
                    Live site
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>

            <div className="relative mt-12 aspect-[16/8] overflow-hidden rounded-2xl bg-[#e9e4d8]">
              {project.thumbnail ? (
                <Image
                  src={project.thumbnail}
                  alt={`${project.name} project preview`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 1200px"
                  className="object-cover"
                />
              ) : (
                <div
                  role="img"
                  aria-label={`${project.name} screenshot not provided`}
                  className="flex h-full items-center justify-center bg-gradient-to-br from-[#f3f0e9] to-[#e9e4d8] px-5 text-center"
                >
                  <div>
                    <p className="font-heading text-3xl font-semibold text-black/55 sm:text-5xl">
                      {project.name}
                    </p>
                    <p className="mt-3 text-sm text-black/45">
                      Project screenshot not provided
                    </p>
                  </div>
                </div>
              )}
            </div>

            {project.gallery.length > 0 && (
              <section className="mt-12">
                <h2 className="font-heading text-2xl font-semibold">
                  Screenshots
                </h2>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {project.gallery.map((image, index) => (
                    <div
                      key={image}
                      className="relative aspect-[4/3] overflow-hidden rounded-xl bg-black/5"
                    >
                      <Image
                        src={image}
                        alt={`${project.name} screenshot ${index + 1}`}
                        fill
                        sizes="(max-width: 640px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              </section>
            )}

            <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_0.65fr]">
              <div className="space-y-10">
                <section>
                  <h2 className="font-heading text-2xl font-semibold">
                    Project overview
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-black/70">
                    {project.longDescription}
                  </p>
                  {project.role && (
                    <p className="mt-4 text-sm text-black/60">
                      <span className="font-semibold text-black">
                        Context:
                      </span>{" "}
                      {project.role}
                    </p>
                  )}
                </section>
                <ProjectListSection
                  title="Objectives"
                  items={project.objectives}
                />
                <ProjectListSection
                  title="Main features"
                  items={project.features}
                />
                <ProjectListSection
                  title="Challenges"
                  items={project.challenges}
                />
                <ProjectListSection
                  title="Solutions"
                  items={project.solutions}
                />
                <section>
                  <h2 className="font-heading text-2xl font-semibold">
                    Development process
                  </h2>
                  {Array.isArray(project.developmentProcess) ? (
                    <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-black/70">
                      {project.developmentProcess.map((step) => (
                        <li key={step.title}>
                          <span className="font-semibold text-black">
                            {step.title}:
                          </span>{" "}
                          {step.description}
                        </li>
                      ))}
                    </ol>
                  ) : (
                    <p className="mt-3 text-sm leading-6 text-black/55">
                      {project.developmentProcess ??
                        "Development process details are not available in the project materials reviewed so far."}
                    </p>
                  )}
                </section>
              </div>
              <aside className="h-fit rounded-2xl border border-black/10 bg-white p-6">
                <h2 className="font-heading text-xl font-semibold">
                  Technologies
                </h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <li
                      key={technology}
                      className="rounded-full bg-black/5 px-3 py-2 text-sm text-black/70"
                    >
                      {technology}
                    </li>
                  ))}
                </ul>
              </aside>
            </div>

            {relatedProjects.length > 0 && (
              <section className="mt-20 border-t border-black/10 pt-12">
                <h2 className="font-heading text-3xl font-semibold">
                  Related projects
                </h2>
                <div className="mt-7 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                  {relatedProjects.map((relatedProject, index) => (
                    <ProjectCard
                      key={relatedProject.id}
                      project={relatedProject}
                      index={index}
                    />
                  ))}
                </div>
              </section>
            )}
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
