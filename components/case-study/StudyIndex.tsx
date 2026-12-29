import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

type Pic = { src: string; alt: string; w: number; h: number; domain?: string };

export type FeaturedStudy = {
  slug: string;
  name: string;
  headline: string;
  problem: string;
  decision: string;
  year: string;
  role: string;
  shot: Pic;
  /** The product's own color, behind its screenshot. */
  toneBg: string;
  /** A shade of the product that reads on this site's paper. */
  ink: string;
};

export type MoreStudy = {
  slug: string;
  name: string;
  tagline: string;
  year: string;
  role: string;
  shot: Pic;
  toneBg: string;
};

/** The case studies: a few big rows that say what the problem was and what I did, then the rest. */
export default function StudyIndex({ featured, more }: { featured: FeaturedStudy[]; more: MoreStudy[] }) {
  return (
    <div className="si-wrap">
      <ol className="si-features">
        {featured.map((f, i) => (
          <li key={f.slug}>
            <Link
              href={`/work/${f.slug}`}
              className="si-feature"
              style={{ ["--ink" as string]: f.ink, ["--tone-bg" as string]: f.toneBg }}
            >
              <span className="si-feature-text">
                <span className="si-meta">
                  <span className="si-name">{f.name}</span>
                  <span aria-hidden="true" className="si-sep" />
                  <span className="tabular">{f.year}</span>
                </span>
                <span role="heading" aria-level={2} className="si-headline">
                  {f.headline}
                </span>
                <span className="si-problem">{f.problem}</span>
                <span className="si-decision">{f.decision}</span>
                <span className="si-role">{f.role}</span>
                <span className="si-read">
                  Read the case study
                  <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
                </span>
              </span>
              <span className="si-stage">
                <span className="si-frame">
                  <span className="browser-bar">
                    <span aria-hidden="true" className="browser-dots">
                      <span />
                      <span />
                      <span />
                    </span>
                    <span className="browser-url">{f.shot.domain}</span>
                  </span>
                  <Image
                    src={f.shot.src}
                    alt={f.shot.alt}
                    width={f.shot.w}
                    height={f.shot.h}
                    priority={i === 0}
                    unoptimized
                    className="block h-auto w-full"
                  />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ol>

      <section aria-labelledby="si-more">
        <h2 id="si-more" className="si-more-title">
          More work
        </h2>
        <ul className="si-more">
          {more.map((m) => (
            <li key={m.slug}>
              <Link href={`/work/${m.slug}`} className="si-card" style={{ ["--tone-bg" as string]: m.toneBg }}>
                <span className="si-card-pic">
                  <Image src={m.shot.src} alt="" width={m.shot.w} height={m.shot.h} unoptimized className="block h-auto w-full" />
                </span>
                <span className="si-card-name">{m.name}</span>
                <span className="si-card-tag">{m.tagline}</span>
                <span className="si-role">
                  {m.role}, {m.year}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
