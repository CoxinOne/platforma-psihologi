import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TOPICS } from "@/lib/topics";
import { absoluteUrl, pageOpenGraph } from "@/lib/seo";
import { publicEnv } from "@/lib/public-env";
import { JsonLd } from "@/components/json-ld";
import { Card, PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Probleme psihologice — ghiduri clare despre anxietate, dependențe și cuplu",
  description:
    "Ghiduri educative despre anxietate, dependențe, terapie de cuplu și alte probleme psihologice frecvente. Afli când merită să ceri ajutor și cum poate ajuta terapia.",
  alternates: { canonical: "/probleme" },
  openGraph: pageOpenGraph({
    title: "Probleme psihologice — ghiduri clare",
    description:
      "Anxietate, dependențe, terapie de cuplu și alte teme explicate fără diagnostice și fără promisiuni de vindecare.",
    path: "/probleme",
  }),
};

export default function ProblemsPage() {
  const baseUrl = publicEnv.siteUrl.replace(/\/$/, "");

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "CollectionPage",
              "@id": `${baseUrl}/probleme`,
              name: "Probleme psihologice — ghiduri",
              url: `${baseUrl}/probleme`,
              inLanguage: "ro-RO",
              isPartOf: { "@id": `${baseUrl}/#website` },
            },
            {
              "@type": "ItemList",
              numberOfItems: TOPICS.length,
              itemListElement: TOPICS.map((topic, index) => ({
                "@type": "ListItem",
                position: index + 1,
                url: absoluteUrl(`/probleme/${topic.slug}`),
                name: topic.shortTitle,
              })),
            },
          ],
        }}
      />

      <nav aria-label="Firimituri" className="mb-6 text-sm text-muted">
        <ol className="flex flex-wrap items-center gap-2">
          <li><Link href="/" className="hover:text-brand">Acasă</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-medium text-ink">Probleme</li>
        </ol>
      </nav>

      <PageHeader
        eyebrow="Ghiduri pe probleme"
        title="Probleme psihologice explicate clar"
        description="Informații educative despre anxietate, dependențe, terapie de cuplu și alte teme frecvente. Fără diagnostice puse online și fără promisiuni de vindecare."
      />

      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {TOPICS.map((topic) => (
          <Card key={topic.slug} className="flex h-full flex-col">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
              {topic.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold leading-snug text-ink">
              <Link href={`/probleme/${topic.slug}`} className="hover:text-brand">
                {topic.shortTitle}
              </Link>
            </h2>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{topic.description}</p>
            <Link
              href={`/probleme/${topic.slug}`}
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand underline underline-offset-4"
            >
              Citește ghidul
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Card>
        ))}
      </div>

      <section className="mt-10 rounded-[var(--radius-card)] border border-line bg-surface p-6 sm:p-8">
        <h2 className="text-2xl font-semibold text-ink">Nu găsești tema ta?</h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">
          Poți căuta după specializare ori poți citi ghidurile despre alegerea unui psiholog și
          diferența dintre online și cabinet.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link href="/specializari" className="rounded-full border border-line bg-surface px-4 py-2 text-sm font-semibold text-brand hover:bg-brand-soft">
            Toate specializările
          </Link>
          <Link href="/resurse" className="rounded-full border border-line bg-surface px-4 py-2 text-sm font-semibold text-brand hover:bg-brand-soft">
            Toate resursele
          </Link>
        </div>
      </section>
    </div>
  );
}
