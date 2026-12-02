import type { Metadata } from "next";
import Link from "next/link";
import { BookOpenCheck, FileCheck2, MessageCircle, ShieldCheck } from "lucide-react";
import { absoluteUrl, pageOpenGraph } from "@/lib/seo";
import { publicEnv } from "@/lib/public-env";
import { JsonLd } from "@/components/json-ld";
import { Card, PageHeader } from "@/components/ui";

const PUBLISHED = "2026-12-02";
const MODIFIED = "2026-12-02";

export const metadata: Metadata = {
  title: "Redacția și politica editorială — Platformă Psihologi",
  description:
    "Cine scrie materialele Platformă Psihologi, cum sunt verificate informațiile, ce limite editoriale există și cum ne poți contacta pentru corecturi.",
  alternates: { canonical: "/despre/redactie" },
  openGraph: pageOpenGraph({
    title: "Redacția și politica editorială",
    description:
      "Procesul editorial, verificarea informațiilor, limitele materialelor educative și contactul redacției.",
    path: "/despre/redactie",
  }),
};

const PRINCIPLES = [
  {
    icon: BookOpenCheck,
    title: "Conținut educativ, nu diagnostic",
    text: "Materialele explică probleme psihologice frecvente și opțiuni de sprijin. Nu pun diagnostice, nu prescriu tratamente și nu înlocuiesc evaluarea unui specialist.",
  },
  {
    icon: FileCheck2,
    title: "Verificare înainte de publicare",
    text: "Textele sunt redactate și verificate pentru claritate, limbaj, surse și limite etice. Informațiile medicale sensibile sunt formulate prudent, fără promisiuni de vindecare.",
  },
  {
    icon: ShieldCheck,
    title: "Confidențialitate și demnitate",
    text: "Nu publicăm date de pacient, studii de caz identificabile sau materiale care ar putea expune o persoană. Exemplele sunt generale și anonimizate.",
  },
  {
    icon: MessageCircle,
    title: "Corecturi și feedback",
    text: "Dacă observi o informație incompletă sau o formulare problematică, scrie-ne. Corectăm materialele când este nevoie și actualizăm data de modificare.",
  },
];

export default function EditorialPage() {
  const baseUrl = publicEnv.siteUrl.replace(/\/$/, "");
  const pageUrl = absoluteUrl("/despre/redactie");

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "AboutPage",
              "@id": pageUrl,
              url: pageUrl,
              name: "Redacția și politica editorială",
              inLanguage: "ro-RO",
              isPartOf: { "@id": `${baseUrl}/#website` },
              datePublished: PUBLISHED,
              dateModified: MODIFIED,
            },
            {
              "@type": "Organization",
              "@id": `${baseUrl}/#organization`,
              name: "Platformă Psihologi",
              url: baseUrl,
              description:
                "Director de psihologi cu profiluri verificate și materiale educative despre sănătatea mintală.",
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Acasă", item: baseUrl },
                { "@type": "ListItem", position: 2, name: "Despre", item: `${baseUrl}/despre` },
                { "@type": "ListItem", position: 3, name: "Redacție", item: pageUrl },
              ],
            },
          ],
        }}
      />

      <nav aria-label="Firimituri" className="mb-6 text-sm text-muted">
        <ol className="flex flex-wrap items-center gap-2">
          <li><Link href="/despre" className="hover:text-brand">Despre</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-medium text-ink">Redacție</li>
        </ol>
      </nav>

      <PageHeader
        eyebrow="Transparență"
        title="Redacția și politica editorială"
        description="Cum scriem, cum verificăm și ce limite respectăm atunci când publicăm materiale despre sănătatea mintală."
      />

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {PRINCIPLES.map((principle) => (
          <Card key={principle.title}>
            <principle.icon className="h-6 w-6 text-brand" aria-hidden="true" />
            <h2 className="mt-3 text-lg font-semibold text-ink">{principle.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">{principle.text}</p>
          </Card>
        ))}
      </div>

      <section className="mt-10 space-y-4 text-[15px] leading-relaxed text-muted">
        <h2 className="text-2xl font-semibold text-ink">Cine scrie materialele</h2>
        <p>
          Materialele sunt redactate de echipa editorială a Platformă Psihologi, pe baza
          informațiilor publice și a bunelor practici din psihologie. Profilurile profesionale sunt
          publicate doar după verificarea datelor de către administrator.
        </p>
        <p>
          Nu publicăm articole semnate cu numele unui psiholog fără acordul lui și nu folosim
          testimonialuri inventate. Când un material este scris sau revizuit de un specialist,
          numele acestuia apare explicit.
        </p>

        <h2 className="text-2xl font-semibold text-ink">Surse și limite</h2>
        <p>
          Folosim ghiduri clinice, literatură de specialitate și recomandări generale. Materialele
          nu includ doze, protocoale de tratament sau sfaturi individuale. Pentru decizii medicale,
          cititorul trebuie să consulte un medic sau un psiholog.
        </p>
        <p>
          Informațiile despre urgențe sunt orientative. În situații de risc imediat, apelați 112.
          Platforma nu oferă intervenție de criză.
        </p>

        <h2 className="text-2xl font-semibold text-ink">Actualizare și corecturi</h2>
        <p>
          Data publicării și data ultimei modificări apar pe paginile de ghid. Când o informație se
          schimbă sau o formulare poate induce în eroare, actualizăm materialul și păstrăm un istoric
          intern al modificărilor.
        </p>
        <p>
          Pentru corecturi, sesizări sau propuneri de teme, scrie-ne prin{" "}
          <Link href="/contact" className="font-semibold text-brand underline underline-offset-4">
            pagina de contact
          </Link>
          .
        </p>
      </section>

      <p className="mt-8 rounded-xl border border-line bg-surface p-4 text-xs text-muted">
        Ultima actualizare: {MODIFIED}. Această pagină face parte din angajamentul de transparență
        editorială al platformei.
      </p>
    </div>
  );
}
