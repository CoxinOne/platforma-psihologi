import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronDown, ShieldCheck } from "lucide-react";
import { GUIDES, getGuide } from "@/lib/guides";
import { absoluteUrl, pageOpenGraph } from "@/lib/seo";
import { publicEnv } from "@/lib/public-env";
import { JsonLd } from "@/components/json-ld";
import { buttonClasses, Card, PageHeader } from "@/components/ui";

const PUBLISHED = "2026-12-02";
const MODIFIED = "2026-12-02";

type GuideParams = Promise<{ slug: string }>;

export function generateStaticParams() {
  return GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: { params: GuideParams }): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return { title: "Ghid inexistent" };

  const path = `/resurse/ghiduri/${guide.slug}`;
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: path },
    openGraph: pageOpenGraph({ title: guide.title, description: guide.description, path }),
  };
}

export default async function GuidePage({ params }: { params: GuideParams }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const baseUrl = publicEnv.siteUrl.replace(/\/$/, "");
  const pageUrl = absoluteUrl(`/resurse/ghiduri/${guide.slug}`);

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Article",
              "@id": `${pageUrl}#article`,
              headline: guide.title,
              description: guide.description,
              datePublished: PUBLISHED,
              dateModified: MODIFIED,
              inLanguage: "ro-RO",
              mainEntityOfPage: pageUrl,
              author: { "@id": `${baseUrl}/#organization` },
              publisher: { "@id": `${baseUrl}/#organization` },
            },
            {
              "@type": "FAQPage",
              "@id": `${pageUrl}#faq`,
              mainEntity: guide.faq.map((item) => ({
                "@type": "Question",
                name: item.question,
                acceptedAnswer: { "@type": "Answer", text: item.answer },
              })),
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Acasă", item: baseUrl },
                { "@type": "ListItem", position: 2, name: "Resurse", item: `${baseUrl}/resurse` },
                { "@type": "ListItem", position: 3, name: guide.shortTitle, item: pageUrl },
              ],
            },
          ],
        }}
      />

      <nav aria-label="Firimituri" className="mb-6 text-sm text-muted">
        <ol className="flex flex-wrap items-center gap-2">
          <li><Link href="/resurse" className="hover:text-brand">Resurse</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href="/resurse/ghiduri" className="hover:text-brand">Ghiduri</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-medium text-ink">{guide.shortTitle}</li>
        </ol>
      </nav>

      <article>
        <header>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">{guide.eyebrow}</p>
          <h1 className="mt-3 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
            {guide.title}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">{guide.intro}</p>
          <p className="mt-4 text-xs text-muted">
            Publicat de Redacția Platformă Psihologi · {PUBLISHED} ·{" "}
            <Link href="/politica-editoriala" className="underline underline-offset-4">Politica editorială</Link>
          </p>
        </header>

        <div className="mt-8 space-y-8 text-[15px] leading-relaxed text-muted">
          {guide.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-2xl font-semibold text-ink">{section.heading}</h2>
              {section.paragraphs.map((paragraph, index) => (
                <p key={index} className="mt-3">{paragraph}</p>
              ))}
              {section.bullets ? (
                <ul className="mt-3 list-disc space-y-2 pl-5 marker:text-terracotta">
                  {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                </ul>
              ) : null}
            </section>
          ))}

          <section aria-labelledby="intrebari-frecvente">
            <h2 id="intrebari-frecvente" className="text-2xl font-semibold text-ink">Întrebări frecvente</h2>
            <div className="mt-4 space-y-3">
              {guide.faq.map((item) => (
                <details key={item.question} className="group rounded-xl border border-line bg-surface p-4">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-sm font-semibold text-ink">
                    {item.question}
                    <ChevronDown className="mt-0.5 h-4 w-4 shrink-0 text-brand transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{item.answer}</p>
                </details>
              ))}
            </div>
          </section>

          <p className="rounded-xl border border-line bg-surface p-4 text-xs leading-relaxed text-muted">
            <ShieldCheck className="mr-1 inline h-4 w-4 text-brand" aria-hidden="true" />
            Material educativ. Nu înlocuiește evaluarea sau intervenția unui specialist. Pentru
            urgențe, apelați 112.
          </p>
        </div>
      </article>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {guide.related.map((link) => (
          <Card key={link.href} className="flex items-center justify-between gap-4 p-4">
            <span className="text-sm font-semibold text-ink">{link.label}</span>
            <Link href={link.href} className={buttonClasses("secondary", "sm")}>
              Deschide
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Card>
        ))}
      </div>

      <div className="mt-8">
        <Link href="/resurse/ghiduri" className="text-sm font-semibold text-brand underline underline-offset-4">
          Toate ghidurile practice
        </Link>
      </div>
    </div>
  );
}
