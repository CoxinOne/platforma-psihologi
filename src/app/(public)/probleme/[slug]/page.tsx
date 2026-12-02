import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronDown, MapPin, ShieldCheck } from "lucide-react";
import { listPublicPsychologists } from "@/lib/data/public";
import { getTopic, TOPICS } from "@/lib/topics";
import { slugify } from "@/lib/utils";
import { absoluteUrl, pageOpenGraph } from "@/lib/seo";
import { publicEnv } from "@/lib/public-env";
import { JsonLd } from "@/components/json-ld";
import { PsychologistCard } from "@/components/psychologist-card";
import { buttonClasses, Card, PageHeader } from "@/components/ui";

const PUBLISHED = "2026-12-02";
const MODIFIED = "2026-12-02";

type TopicParams = Promise<{ slug: string }>;

export function generateStaticParams() {
  return TOPICS.map((topic) => ({ slug: topic.slug }));
}

export async function generateMetadata({ params }: { params: TopicParams }): Promise<Metadata> {
  const { slug } = await params;
  const topic = getTopic(slug);
  if (!topic) return { title: "Pagină inexistentă" };

  const path = `/probleme/${topic.slug}`;
  return {
    title: topic.title,
    description: topic.description,
    alternates: { canonical: path },
    openGraph: pageOpenGraph({
      title: topic.title,
      description: topic.description,
      path,
    }),
  };
}

export default async function TopicPage({ params }: { params: TopicParams }) {
  const { slug } = await params;
  const topic = getTopic(slug);
  if (!topic) notFound();

  const baseUrl = publicEnv.siteUrl.replace(/\/$/, "");
  const pageUrl = absoluteUrl(`/probleme/${topic.slug}`);
  const allPsychologists = await listPublicPsychologists();
  const psychologists = allPsychologists
    .filter((psychologist) =>
      topic.specialtySlugs.some((specialty) => psychologist.specialty_slugs.includes(specialty)),
    )
    .sort((a, b) => a.display_name.localeCompare(b.display_name, "ro"));

  const cityLinks = Array.from(
    new Map(
      psychologists.flatMap((psychologist) =>
        psychologist.cabinets.flatMap((cabinet) =>
          topic.specialtySlugs
            .filter((specialty) => psychologist.specialty_slugs.includes(specialty))
            .map((specialty) => [
              `${slugify(cabinet.city)}-${specialty}`,
              {
                city: cabinet.city,
                citySlug: slugify(cabinet.city),
                specialty,
              },
            ] as const),
        ),
      ),
    ).values(),
  ).slice(0, 8);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "MedicalWebPage",
              "@id": `${pageUrl}#page`,
              url: pageUrl,
              name: topic.title,
              description: topic.description,
              inLanguage: "ro-RO",
              isPartOf: { "@id": `${baseUrl}/#website` },
              about: { "@type": "MedicalCondition", name: topic.shortTitle },
              audience: { "@type": "PeopleAudience", audienceType: "Public general" },
              datePublished: PUBLISHED,
              dateModified: MODIFIED,
              publisher: { "@id": `${baseUrl}/#organization` },
              specialty: "Psihologie",
            },
            {
              "@type": "FAQPage",
              "@id": `${pageUrl}#faq`,
              mainEntity: topic.faq.map((item) => ({
                "@type": "Question",
                name: item.question,
                acceptedAnswer: { "@type": "Answer", text: item.answer },
              })),
            },
            {
              "@type": "ItemList",
              "@id": `${pageUrl}#psychologists`,
              numberOfItems: psychologists.length,
              itemListElement: psychologists.map((psychologist, index) => ({
                "@type": "ListItem",
                position: index + 1,
                url: `${baseUrl}/psihologi/${psychologist.slug}`,
                name: psychologist.display_name,
              })),
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Acasă", item: baseUrl },
                { "@type": "ListItem", position: 2, name: "Probleme", item: `${baseUrl}/probleme` },
                { "@type": "ListItem", position: 3, name: topic.shortTitle, item: pageUrl },
              ],
            },
          ],
        }}
      />

      <nav aria-label="Firimituri" className="mb-6 text-sm text-muted">
        <ol className="flex flex-wrap items-center gap-2">
          <li><Link href="/probleme" className="hover:text-brand">Probleme</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-medium text-ink">{topic.shortTitle}</li>
        </ol>
      </nav>

      <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
        <article className="min-w-0">
          <header>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">
              {topic.eyebrow}
            </p>
            <h1 className="mt-3 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
              {topic.title}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-muted">{topic.intro}</p>
            <p className="mt-4 text-xs text-muted">
              Publicat de Redacția Platformă Psihologi · {PUBLISHED} · Informații educative, nu diagnostic
            </p>
          </header>

          <div className="mt-8 space-y-8 text-[15px] leading-relaxed text-muted">
            {topic.sections.map((section) => (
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

            <section className="rounded-2xl border border-brand-line bg-brand-soft/30 p-5">
              <h2 className="text-xl font-semibold text-ink">Când merită să ceri ajutor</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 marker:text-terracotta">
                {topic.whenToSeek.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </section>

            <section aria-labelledby="intrebari-frecvente">
              <h2 id="intrebari-frecvente" className="text-2xl font-semibold text-ink">
                Întrebări frecvente
              </h2>
              <div className="mt-4 space-y-3">
                {topic.faq.map((item) => (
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
              <strong className="text-ink">Important:</strong> acest ghid are scop educativ și nu
              înlocuiește evaluarea, diagnosticul sau tratamentul oferit de un specialist. Pentru
              situații de urgență, apelați 112. Platforma nu oferă servicii de urgență. Citește{" "}
              <Link href="/politica-editoriala" className="font-semibold text-brand underline underline-offset-4">
                politica editorială
              </Link>
              .
            </p>
          </div>
        </article>

        <aside className="space-y-5">
          <Card className="p-5">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-ink">
              <ShieldCheck className="h-5 w-5 text-brand" aria-hidden="true" />
              Psihologi verificați
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {psychologists.length > 0
                ? `${psychologists.length} psihologi cu specializare relevantă au profil public pe platformă.`
                : "În acest moment nu există un profil publicat cu specializarea relevantă."}
            </p>
            <Link href="/psihologi" className={buttonClasses("primary", "sm", "mt-4 w-full")}>
              Vezi toți psihologii
            </Link>
            <Link href="/cauta" className={buttonClasses("secondary", "sm", "mt-2 w-full")}>
              Caută după filtre
            </Link>
          </Card>

          <Card className="p-5">
            <h2 className="text-lg font-semibold text-ink">Psihologi pe orașe</h2>
            {cityLinks.length > 0 ? (
              <ul className="mt-3 flex flex-wrap gap-2">
                {cityLinks.map((item) => (
                  <li key={`${item.citySlug}-${item.specialty}`}>
                    <Link
                      href={`/psihologi/oras/${item.citySlug}/${item.specialty}`}
                      className="inline-flex rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-medium text-brand-strong hover:border-brand hover:text-brand"
                    >
                      {topic.shortTitle} în {item.city}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Momentan nu există profiluri publice cu această specializare în orașele listate.
              </p>
            )}
            <Link href="/psihologi" className={buttonClasses("secondary", "sm", "mt-4 w-full")}>
              Toți psihologii
            </Link>
          </Card>

          <Card className="p-5">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-ink">
              <MapPin className="h-5 w-5 text-brand" aria-hidden="true" />
              Cabinete apropiate
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Poți căuta psihologi în orașul tău sau consultații online, în funcție de preferință.
            </p>
            <Link href="/cabinete" className={buttonClasses("secondary", "sm", "mt-4 w-full")}>
              Vezi cabinetele
            </Link>
          </Card>

          <Card className="p-5">
            <h2 className="text-lg font-semibold text-ink">Citește și</h2>
            <Link href={topic.relatedGuide.href} className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-brand underline underline-offset-4">
              {topic.relatedGuide.label}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Card>
        </aside>
      </div>

      {psychologists.length > 0 ? (
        <section aria-labelledby="psihologi-tema" className="mt-12">
          <PageHeader
            eyebrow="Specialiști"
            title={`Psihologi pentru ${topic.shortTitle.toLowerCase()}`}
            description="Profiluri publice verificate. Contactul se face direct, prin mesaj privat, iar tariful se discută cu psihologul."
          />
          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {psychologists.map((psychologist) => (
              <PsychologistCard key={psychologist.user_id} psychologist={psychologist} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
