import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Brand from "@/components/layout/Brand";
import Footer from "@/components/layout/Footer";
import { CaseStudyMenu } from "@/components/layout/CaseStudyMenu";
import StudyIndex, { type FeaturedStudy, type MoreStudy } from "@/components/case-study/StudyIndex";
import { CASE_STUDIES } from "@/content/case-studies";
import { FEATURED_STUDIES, MORE_STUDIES } from "@/content/featured-studies";
import { WORK } from "@/content/work";
import { SITE } from "@/content/profile";

export const metadata: Metadata = {
  title: "Case studies",
  description:
    "The problems, the calls I made and what I dropped. Scout, FRED, reaktr, FRREDSS, ResView and this site.",
  alternates: { canonical: "/work" },
  openGraph: { type: "website", url: `${SITE.url}/work`, title: "Case studies · Aunsh Bandivadekar" },
};

/* A shade of each product that reads on this site's paper, for the row marks. */
const INK: Record<string, string> = {
  scout: "#2e6b47",
  fred: "#7a5c24",
  reaktr: "#0b6e61",
};

/* This site has no work card, so it sits on its own paper. */
const PAPER_BG = "#e8e5dd";

function common(slug: string) {
  const s = CASE_STUDIES.find((c) => c.slug === slug)!;
  const meta = (label: string) => s.meta.find((m) => m.label === label)?.value ?? "";
  return {
    study: s,
    base: {
      slug,
      name: s.title + (s.titleSuffix ?? ""),
      // "2023 to 2025. Used in UC Davis courses" → "2023 to 2025"
      year: meta("Year").split(".")[0],
      // The role's first clause: "Led the frontend from 2024: the rebuild…" → "Led the frontend from 2024"
      role: meta("Role").split(/[.:]/)[0],
      shot: s.hero,
      toneBg: WORK.find((w) => w.caseStudy === slug)?.tone.bg ?? PAPER_BG,
    },
  };
}

const FEATURED: FeaturedStudy[] = FEATURED_STUDIES.map((f) => {
  const { study, base } = common(f.slug);
  const shots = [study.hero, ...study.chapters.flatMap((c) => c.shots)];
  return {
    ...base,
    shot: { domain: study.domain, ...shots.find((x) => x.src.endsWith(`/${f.shot}.jpg`))! },
    headline: f.headline,
    problem: f.problem,
    decision: f.decision,
    ink: INK[f.slug],
  };
});

const MORE: MoreStudy[] = MORE_STUDIES.map((slug) => {
  const { study, base } = common(slug);
  return { ...base, tagline: study.tagline };
});

export default function CaseStudiesPage() {
  return (
    <div className="si">
      <header className="sticky top-0 z-50 border-b border-line bg-bg">
        <div className="mx-auto flex h-14 max-w-[1320px] items-center justify-between gap-4 px-5 sm:px-8">
          <Brand href="/" />
          <div className="-mr-2 flex items-center gap-1">
            <CaseStudyMenu current="index" />
            <Link
              href="/#work"
              className="inline-flex min-h-11 items-center gap-1.5 px-3 text-[0.875rem] text-muted transition-colors hover:text-accent"
            >
              <ArrowLeft size={14} strokeWidth={2} aria-hidden="true" />
              Home
            </Link>
          </div>
        </div>
      </header>

      <main id="content">
        <div className="si-head">
          <h1 className="si-h1">
            Case studies<span className="si-h1-dot">.</span>
          </h1>
          <p className="si-intro">The problem, the calls I made and what I dropped along the way.</p>
        </div>

        <StudyIndex featured={FEATURED} more={MORE} />
      </main>

      <Footer />
    </div>
  );
}
