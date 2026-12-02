import type { Metadata } from "next";
import Link from "next/link";
import { absoluteUrl, pageOpenGraph } from "@/lib/seo";
import { publicEnv } from "@/lib/public-env";
import { JsonLd } from "@/components/json-ld";
import { Card, PageHeader } from "@/components/ui";
import { TOPICS } from "@/lib/topics";
import { GUIDES } from "@/lib/guides";

export const metadata: Metadata = {
  title: "Resurse pentru alegerea unui psiholog — ghiduri practice",
  description:
    "Ghiduri practice despre cum alegi un psiholog, cum funcționează ședințele online și ce întrebări să pui înainte de prima consultație.",
  alternates: { canonical: "/resurse" },
  openGraph: pageOpenGraph({
    title: "Resurse pentru alegerea unui psiholog — ghiduri practice",
    description:
      "Ghiduri practice despre cum alegi un psiholog și cum funcționează ședințele online.",
    path: "/resurse",
  }),
};

const ARTICLES = [
  {
    slug: "cum-alegi-un-psiholog",
    title: "Cum alegi un psiholog potrivit — ghid practic",
    description:
      "Ce verifici înainte de prima ședință: formarea profesională, modalitatea de lucru, întrebările de pus și semnele că ai găsit potrivirea.",
  },
  {
    slug: "psiholog-online-sau-cabinet",
    title: "Psiholog online sau la cabinet — cum alegi",
    description:
      "Avantajele și limitele fiecărei variante, criterii concrete de alegere și ce să pregătești pentru o ședință online.",
  },
  {
    slug: "psiholog-pentru-copii",
    title: "Psiholog pentru copii și adolescenți — când și cum alegi",
    description:
      "Semnele care merită o evaluare, cum alegi un psiholog pentru copii și ce se întâmplă la prima ședință.",
  },
  {
    slug: "terapie-de-cuplu",
    title: "Terapie de cuplu — când are sens și cum începe",
    description:
      "Când merită terapia de cuplu, ce se întâmplă în primele ședințe și cum alegi terapeutul potrivit.",
  },
  {
    slug: "cand-mergi-la-psiholog",
    title: "Când să mergi la psiholog — semne că e momentul",
    description:
      "Diferența dintre o perioadă grea și o tulburare, cum alegi specializarea și ce se întâmplă la prima ședință.",
  },
] as const;

export default function ResourcesPage() {
  const baseUrl = publicEnv.siteUrl.replace(/\/$/, "");

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "CollectionPage",
              "@id": `${baseUrl}/resurse`,
              name: "Resurse pentru alegerea unui psiholog",
              url: `${baseUrl}/resurse`,
              inLanguage: "ro-RO",
              isPartOf: { "@id": `${baseUrl}/#website` },
            },
            {
              "@type": "ItemList",
              numberOfItems: ARTICLES.length,
              itemListElement: ARTICLES.map((article, index) => ({
                "@type": "ListItem",
                position: index + 1,
                url: absoluteUrl(`/resurse/${article.slug}`),
                name: article.title,
              })),
            },
          ],
        }}
      />

      <nav aria-label="Firimituri" className="mb-6 text-sm text-muted">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="hover:text-brand">
              Acasă
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-medium text-ink">
            Resurse
          </li>
        </ol>
      </nav>

      <PageHeader
        eyebrow="Ghiduri"
        title="Resurse pentru alegerea unui psiholog"
        description="Informații practice, fără promisiuni de vindecare, ca să poți lua o decizie informată înainte de prima ședință."
      />

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {ARTICLES.map((article) => (
          <Card key={article.slug} className="flex h-full flex-col">
            <h2 className="text-xl font-semibold text-ink">
              <Link href={`/resurse/${article.slug}`} className="hover:text-brand">
                {article.title}
              </Link>
            </h2>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{article.description}</p>
            <Link
              href={`/resurse/${article.slug}`}
              className="mt-4 text-sm font-semibold text-brand underline underline-offset-4"
            >
              Citește ghidul
            </Link>
          </Card>
        ))}
      </div>

      <section className="mt-10" aria-labelledby="ghiduri-practice">
        <h2 id="ghiduri-practice" className="text-2xl font-semibold text-ink">Ghiduri practice</h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">
          Primele întrebări despre terapie: ce se întâmplă la prima ședință, confidențialitate,
          diferența dintre specialiști și terapia online.
        </p>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {GUIDES.map((guide) => (
            <Card key={guide.slug} className="flex h-full flex-col p-5">
              <h3 className="text-lg font-semibold text-ink">
                <Link href={`/resurse/ghiduri/${guide.slug}`} className="hover:text-brand">
                  {guide.shortTitle}
                </Link>
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{guide.description}</p>
              <Link
                href={`/resurse/ghiduri/${guide.slug}`}
                className="mt-3 text-sm font-semibold text-brand underline underline-offset-4"
              >
                Citește ghidul
              </Link>
            </Card>
          ))}
        </div>
        <Link href="/resurse/ghiduri" className="mt-5 inline-block text-sm font-semibold text-brand underline underline-offset-4">
          Toate ghidurile practice
        </Link>
      </section>

      <section className="mt-10" aria-labelledby="probleme-frecvente">
        <h2 id="probleme-frecvente" className="text-2xl font-semibold text-ink">
          Ghiduri pe probleme
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">
          Explicații clare despre anxietate, dependențe și terapie de cuplu, cu linkuri către
          psihologii potriviți.
        </p>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {TOPICS.map((topic) => (
            <Card key={topic.slug} className="flex h-full flex-col p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
                {topic.eyebrow}
              </p>
              <h3 className="mt-2 text-xl font-semibold text-ink">
                <Link href={`/probleme/${topic.slug}`} className="hover:text-brand">
                  {topic.shortTitle}
                </Link>
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{topic.description}</p>
              <Link
                href={`/probleme/${topic.slug}`}
                className="mt-4 text-sm font-semibold text-brand underline underline-offset-4"
              >
                Citește ghidul
              </Link>
            </Card>
          ))}
        </div>
      </section>

      <section className="mt-10" aria-labelledby="lucrari-specialisti">
        <h2 id="lucrari-specialisti" className="text-2xl font-semibold text-ink">
          Lucrări ale specialiștilor
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">
          Materiale de specialitate scrise de psihologii verificați ai platformei. Fiecare lucrare
          este publicată integral pe site, cu numele autorului.
        </p>
        <Card className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
              Lucrare de specialitate · Sima Narcis Constantin
            </p>
            <h3 className="mt-2 max-w-2xl font-display text-xl font-semibold leading-snug text-ink">
              <Link
                href="/resurse/de-la-co-reglare-la-autoreglare"
                className="hover:text-brand"
              >
                De la co-reglare la autoreglare: rolul specialiștilor în dezvoltarea capacității
                de reglare emoțională a copilului
              </Link>
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
              Prezentare de 17 slide-uri despre reglarea emoțională la copii, co-reglare,
              autoreglare și intervenția în criză.
            </p>
          </div>
          <Link
            href="/resurse/de-la-co-reglare-la-autoreglare"
            className="shrink-0 rounded-full bg-brand px-4 py-2 text-sm font-semibold text-cream hover:bg-brand-strong"
          >
            Citește lucrarea
          </Link>
        </Card>
      </section>

      <section className="mt-12 rounded-[var(--radius-card)] border border-line bg-surface p-6 sm:p-8">
        <h2 className="text-2xl font-semibold text-ink">Ai o întrebare concretă?</h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">
          Am strâns răspunsurile la cele mai frecvente întrebări despre verificarea psihologilor,
          costuri, ședințe online și contact în pagina{" "}
          <Link href="/intrebari-frecvente" className="font-semibold text-brand underline underline-offset-4">
            întrebări frecvente
          </Link>
          .
        </p>
      </section>

      <section className="mt-6 rounded-[var(--radius-card)] border border-line bg-surface p-6 sm:p-8">
        <h2 className="text-2xl font-semibold text-ink">Continuă căutarea</h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">
          După ce ai citit ghidurile, poți trece direct la{" "}
          <Link href="/psihologi" className="font-semibold text-brand underline underline-offset-4">
            lista psihologilor verificați
          </Link>
          , la{" "}
          <Link href="/specializari" className="font-semibold text-brand underline underline-offset-4">
            specializări
          </Link>{" "}
          sau la paginile pe orașe, de exemplu{" "}
          <Link
            href="/psihologi/oras/pitesti"
            className="font-semibold text-brand underline underline-offset-4"
          >
            psihologi în Pitești
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
