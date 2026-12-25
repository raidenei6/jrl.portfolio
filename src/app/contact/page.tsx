import type { Metadata } from "next";
import { ExternalLink, Mail } from "lucide-react";
import { Container } from "@/components/common/Container";
import { ContactForm } from "@/components/contact/ContactForm";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Contact | James Ryan A. Lopez",
  description:
    "Contact James Ryan A. Lopez by email or GitHub, or send a message using the contact form.",
};

export default function ContactPage() {
  return (
    <>
      <main className="light-page light-page--contact page-enter min-h-screen text-[var(--dark-text)]">
        <Navbar />
        <section className="pb-20 pt-36 md:pb-28 md:pt-44">
          <Container>
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--gold-dark)]">
                Contact
              </p>
              <h1 className="mt-5 font-heading text-4xl font-semibold leading-tight sm:text-5xl md:text-6xl">
                Got a project in mind? Let’s talk.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-black/60">
                Have a question or want to connect? Reach me by email or GitHub.
              </p>
            </div>

            <div className="mt-12 grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
              <aside className="space-y-4">
                <a
                  href={`mailto:${profile.email}`}
                  className="polish-card scroll-reveal flex items-center gap-4 rounded-2xl border border-black/10 bg-white p-5 transition-colors hover:border-[var(--gold-dark)]"
                >
                  <span className="flex size-11 items-center justify-center rounded-full bg-[var(--gold-primary)]/15 text-[var(--gold-dark)]">
                    <Mail size={20} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs uppercase tracking-wider text-black/50">
                      Email
                    </span>
                    <span className="mt-1 block break-all text-sm font-medium">
                      {profile.email}
                    </span>
                  </span>
                </a>
                <a
                  href={profile.githubProfile}
                  target="_blank"
                  rel="noreferrer"
                  className="polish-card scroll-reveal flex items-center justify-between gap-4 rounded-2xl border border-black/10 bg-white p-5 transition-colors hover:border-[var(--gold-dark)]"
                >
                  <span className="min-w-0">
                    <span className="block text-xs uppercase tracking-wider text-black/50">
                      GitHub
                    </span>
                    <span className="mt-1 block text-sm font-medium">
                      github.com/raidenei6
                    </span>
                  </span>
                  <ExternalLink size={18} aria-hidden="true" />
                  <span className="sr-only">Opens in a new tab</span>
                </a>
              </aside>

              <div className="polish-card scroll-reveal rounded-2xl border border-black/10 bg-white p-6 sm:p-8">
                <h2 className="font-heading text-2xl font-semibold">
                  Send a message
                </h2>
                <p className="mt-2 mb-7 text-sm leading-6 text-black/55">
                  Send a message directly to my inbox. Enter your email so I
                  can reply.
                </p>
                <ContactForm />
              </div>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
