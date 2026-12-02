import type { Metadata } from "next";
import Link from "next/link";
import { GUIDES } from "@/lib/guides";
import { absoluteUrl, pageOpenGraph } from "@/lib/seo";
import { publicEnv } from "@/lib/public-env";
import { JsonLd } from "@/components/json-ld";
import { Card, PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Ghiduri practice despre terapie și alegerea psihologului",
  description:
    "Ghiduri practice despre prima ședință, confidențialitate, diferența dintre psiholog, psihoterapeut și psihiatru, terapia online.",
  alternates: { canonical: "/resurse/ghiduri" },
  openGraph: pageOpenGraph({
    title: "Ghiduri practice despre terapie",
    description: "Explicații clare pentru primele etape ale terapiei.",
    path: "/resurse/ghiduri",
  }),
};

export default function GuidesHubPage() {
  const baseUrl = publicEnv.siteUrl.replace(/\/$/, "");

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "CollectionPage",
              "@id": `${baseUrl}/resurse/ghiduri`,
              name: "Ghiduri practice despre terapie",
              url: `${baseUrl}/resurse/ghiduri`,
              inLanguage: "ro-RO",
              isPartOf: { "@id": `${baseUrl}/#website` },
            },
            {
              "@type": "ItemList",
              numberOfItems: GUIDES.length,
              itemListElement: GUIDES.map((guide, index) => ({
                "@type": "ListItem",
                position: index + 1,
                url: absoluteUrl(`/resurse/ghiduri/${guide.slug}`),
                name: guide.shortTitle,
              })),
            },
          ],
        }}
      />

      <nav aria-label="Firimituri" className="mb-6 text-sm text-muted">
        <ol className="flex flex-wrap items-center gap-2">
          <li><Link href="/resurse" className="hover:text-brand">Resurse</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-medium text-ink">Ghiduri</li>
        </ol>
      </nav>

      <PageHeader
        eyebrow="Ghiduri practice"
        title="Înainte și în timpul terapiei"
        description="Răspunsuri clare la întrebările practice: prima ședință, confidențialitatea, tipurile de specialiști și terapia online."
      />

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {GUIDES.map((guide) => (
          <Card key={guide.slug} className="flex h-full flex-col">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">{guide.eyebrow}</p>
            <h2 className="mt-2 font-display text-2xl font-semibold leading-snug text-ink">
              <Link href={`/resurse/ghiduri/${guide.slug}`} className="hover:text-brand">
                {guide.shortTitle}
              </Link>
            </h2>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{guide.description}</p>
            <Link
              href={`/resurse/ghiduri/${guide.slug}`}
              className="mt-5 text-sm font-semibold text-brand underline underline-offset-4"
            >
              Citește ghidul
            </Link>
          </Card>
        ))}
      </div>
    </div>
  );
}
