import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { absoluteUrl, pageOpenGraph } from "@/lib/seo";
import { publicEnv } from "@/lib/public-env";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Politica editorială — Platformă Psihologi",
  description:
    "Regulile editoriale ale Platformă Psihologi: surse, verificare, limite etice, confidențialitate, corecturi și independență editorială.",
  alternates: { canonical: "/politica-editoriala" },
  openGraph: pageOpenGraph({
    title: "Politica editorială",
    description: "Cum selectăm, verificăm și actualizăm informațiile publicate pe platformă.",
    path: "/politica-editoriala",
  }),
};

export default function EditorialPolicyPage() {
  const baseUrl = publicEnv.siteUrl.replace(/\/$/, "");
  const pageUrl = absoluteUrl("/politica-editoriala");

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebPage",
              "@id": pageUrl,
              url: pageUrl,
              name: "Politica editorială",
              inLanguage: "ro-RO",
              isPartOf: { "@id": `${baseUrl}/#website` },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Acasă", item: baseUrl },
                { "@type": "ListItem", position: 2, name: "Politica editorială", item: pageUrl },
              ],
            },
          ],
        }}
      />

      <nav aria-label="Firimituri" className="mb-6 text-sm text-muted">
        <ol className="flex flex-wrap items-center gap-2">
          <li><Link href="/" className="hover:text-brand">Acasă</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-medium text-ink">Politica editorială</li>
        </ol>
      </nav>

      <PageHeader
        eyebrow="Editorial"
        title="Politica editorială"
        description="Regulile după care publicăm materiale despre psihologie și sănătate mintală."
      />

      <div className="mt-8 space-y-7 text-[15px] leading-relaxed text-muted">
        <section>
          <h2 className="text-2xl font-semibold text-ink">1. Scopul materialelor</h2>
          <p className="mt-3">
            Materialele au scop educativ. Explică probleme frecvente, opțiuni de sprijin și pași
            generali, fără a înlocui evaluarea, diagnosticul sau tratamentul oferit de un specialist.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-ink">2. Verificare și surse</h2>
          <p className="mt-3">
            Folosim surse publice, ghiduri de practică și literatură de specialitate. Informațiile
            sensibile sunt formulate prudent. Nu publicăm protocoale de tratament, doze sau sfaturi
            individuale.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-ink">3. Confidențialitate</h2>
          <p className="mt-3">
            Nu publicăm date de pacient, imagini identificabile sau studii de caz reale fără acord
            explicit. Exemplele sunt generale și anonimizate.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-ink">4. Conflict de interese</h2>
          <p className="mt-3">
            Nu acceptăm plată pentru recenzii inventate sau pentru clasamente false. Colaborările
            comerciale, dacă există, sunt marcate clar și nu influențează evaluarea profesională.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-ink">5. Corecturi</h2>
          <p className="mt-3">
            Dacă o informație este incompletă sau o formulare poate induce în eroare, o corectăm și
            actualizăm data modificării. Cititorii pot trimite sesizări prin pagina de contact.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-ink">6. Urgențe</h2>
          <p className="mt-3">
            Platforma nu oferă servicii de urgență. În situații de risc imediat, apelați 112 sau
            adresați-vă celei mai apropiate unități medicale.
          </p>
        </section>

        <p className="flex items-start gap-2 rounded-xl border border-brand-line bg-brand-soft/40 p-4 text-sm">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
          <span>
            Această politică se aplică tuturor materialelor editoriale publicate pe platformă.
            Pentru detalii despre prelucrarea datelor, consultați{" "}
            <Link href="/confidentialitate" className="font-semibold text-brand underline underline-offset-4">
              politica de confidențialitate
            </Link>
            .
          </span>
        </p>
      </div>
    </div>
  );
}
