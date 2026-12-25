import { ExternalLink, MoveUpRight } from "lucide-react";
import Link from "next/link";
import { profile } from "@/data/profile";
import { Container } from "@/components/common/Container";

export function Footer() {
  return (
    <footer className="bg-[var(--dark-bg)] py-12 text-[var(--white-text)]">
      <Container>
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-heading text-2xl font-semibold">
              Your friendly chaos creator.
            </p>
            <p className="mt-2 text-sm text-[var(--muted-text)]">
              Building, learning, and making ideas real.
            </p>
          </div>
          <div className="flex flex-col gap-5 sm:items-end">
            <nav aria-label="Footer navigation" className="flex gap-5 text-sm">
              <Link href="/about" className="hover:text-[var(--gold-light)]">
                About
              </Link>
              <Link href="/skills" className="hover:text-[var(--gold-light)]">
                Skills
              </Link>
              <Link href="/projects" className="hover:text-[var(--gold-light)]">
                Projects
              </Link>
              <Link href="/contact" className="hover:text-[var(--gold-light)]">
                Contact
              </Link>
            </nav>
            <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
              <a
                href={profile.githubProfile}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 hover:text-[var(--gold-light)]"
              >
                <ExternalLink size={16} aria-hidden="true" />
                GitHub
                <MoveUpRight size={14} aria-hidden="true" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="hover:text-[var(--gold-light)]"
              >
                {profile.email}
              </a>
            </div>
          </div>
        </div>
        <div className="mt-10 border-t border-white/15 pt-5 text-xs text-[var(--muted-text)]">
          © {new Date().getFullYear()} {profile.displayName}
        </div>
      </Container>
    </footer>
  );
}
