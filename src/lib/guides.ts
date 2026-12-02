export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface GuideFaq {
  question: string;
  answer: string;
}

export interface Guide {
  slug: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  description: string;
  intro: string;
  sections: GuideSection[];
  faq: GuideFaq[];
  related: { href: string; label: string }[];
}

export const GUIDES: Guide[] = [
  {
    slug: "prima-sedinta-la-psiholog",
    title: "Prima ședință la psiholog: ce se întâmplă și cum te pregătești",
    shortTitle: "Prima ședință",
    eyebrow: "Ghid practic",
    description:
      "Ce se întâmplă la prima ședință la psiholog, ce întrebări poți pune, cum te pregătești și cum se stabilește planul terapeutic.",
    intro:
      "Prima ședință poate stârni emoții: teama de a nu ști ce să spui, de a fi judecat sau de a nu simți că te potrivești. Nu trebuie să ai un discurs pregătit. Este o discuție ghidată, în care terapeutul te ajută să clarifici ce te aduce acolo.",
    sections: [
      {
        heading: "Înainte de ședință",
        paragraphs: [
          "Notează pe scurt ce te deranjează, de cât timp și ce ai încercat până acum. Nu este obligatoriu, dar te poate ajuta să nu pierzi firul. Gândește-te și la ce ai vrea să fie diferit după câteva ședințe.",
          "Verifică dacă ai nevoie de un anumit tip de terapeut, dacă preferi online sau la cabinet și dacă ai întrebări despre tarif, durată sau confidențialitate.",
        ],
      },
      {
        heading: "Ce se întâmplă în ședință",
        paragraphs: [
          "Terapeutul îți explică modul de lucru și îți pune întrebări despre motivul solicitării, istoric, somn, relații și context. Nu trebuie să povestești tot din prima ședință; poți spune ce te simți confortabil.",
          "La final se discută dacă există o potrivire, ce obiective sunt realiste și cum continuați. Poți pune întrebări despre formare, abordare și limite.",
        ],
      },
      {
        heading: "Întrebări pe care le poți pune",
        paragraphs: [
          "Este important să simți că înțelegi cadrul. Un terapeut bun nu se supără pe întrebări.",
        ],
        bullets: [
          "Ce abordare folosiți și pentru ce este indicată?",
          "Cât durează de obicei procesul?",
          "Cum se stabilește tariful și ce include?",
          "Ce se întâmplă cu informațiile mele?",
          "Ce fac dacă nu simt că este potrivirea?",
        ],
      },
      {
        heading: "După prima ședință",
        paragraphs: [
          "Este normal să ai nevoie de timp să procesezi. Poți observa cum te-ai simțit, dacă ai putut vorbi, dacă ai fost ascultat. Potrivirea terapeutică contează, iar alegerea se poate schimba.",
        ],
      },
    ],
    faq: [
      {
        question: "Trebuie să spun tot din prima ședință?",
        answer:
          "Nu. Poți începe cu ce te simți confortabil. Terapeutul te va ajuta să construiești treptat contextul.",
      },
      {
        question: "Cât durează prima ședință?",
        answer:
          "De obicei 50–60 de minute, în funcție de terapeut și de cadrul stabilit.",
      },
      {
        question: "Pot schimba terapeutul?",
        answer:
          "Da. Potrivirea este importantă; poți discuta deschis despre asta sau poți alege alt specialist.",
      },
    ],
    related: [
      { href: "/resurse/cum-alegi-un-psiholog", label: "Cum alegi un psiholog" },
      { href: "/probleme/anxietate", label: "Ghid despre anxietate" },
    ],
  },
  {
    slug: "confidentialitate-in-terapie",
    title: "Confidențialitatea în terapie: ce este și ce limite există",
    shortTitle: "Confidențialitate",
    eyebrow: "Ghid practic",
    description:
      "Ce înseamnă confidențialitatea în terapie, cine are acces la informații, ce limite legale există și cum se aplică în terapia online.",
    intro:
      "Confidențialitatea este una dintre condițiile de bază ale terapiei. Fără ea, este greu să vorbești deschis. Dar confidențialitatea nu este absolută: există limite legale și etice pe care un terapeut trebuie să le explice.",
    sections: [
      {
        heading: "Ce înseamnă confidențialitatea",
        paragraphs: [
          "Terapeutul nu are voie să discute despre tine cu alte persoane în afara cadrului profesional. Notele clinice sunt păstrate în siguranță, iar informațiile nu se transmit angajatorului, familiei sau altor instituții fără acordul tău.",
          "Există excepții legale, de exemplu riscul iminent pentru viață, anumite obligații de raportare sau solicitări ale instanței. Terapeutul trebuie să îți explice aceste limite de la început.",
        ],
      },
      {
        heading: "Minori și părinți",
        paragraphs: [
          "La copii și adolescenți, confidențialitatea se adaptează vârstei. Părinții sunt implicați în obiective și siguranță, dar copilul are nevoie de un spațiu în care să poată vorbi.",
          "Limitele se explică din prima ședință: ce rămâne confidențial, ce se comunică părinților și în ce situații de risc se intervine.",
        ],
      },
      {
        heading: "Online și documente",
        paragraphs: [
          "În terapia online, terapeutul trebuie să folosească platforme sigure și să stabilească reguli despre spațiu, înregistrare și conexiune. Nu se înregistrează ședințele fără acord.",
          "Rapoartele de evaluare se transmit doar cu acordul persoanei sau al reprezentantului legal, în scopul convenit.",
        ],
      },
      {
        heading: "Ce poți întreba",
        paragraphs: [
          "Poți cere să afli cine are acces la date, cât timp sunt păstrate și ce se întâmplă dacă soliciți ștergerea. Un terapeut transparent îți răspunde clar.",
        ],
      },
    ],
    faq: [
      {
        question: "Familia poate afla ce vorbesc în terapie?",
        answer:
          "Nu, fără acordul tău, cu excepția situațiilor de risc prevăzute de lege. Terapeutul îți explică limitele.",
      },
      {
        question: "Terapeutul poate spune altui medic?",
        answer:
          "Doar cu acordul tău sau în situații legale de risc. Colaborarea între specialiști se face cu consimțământ.",
      },
      {
        question: "Ședințele online sunt confidențiale?",
        answer:
          "Da, dacă se folosesc platforme sigure și un spațiu privat. Discută cu terapeutul despre măsurile luate.",
      },
    ],
    related: [
      { href: "/politica-editoriala", label: "Politica editorială" },
      { href: "/resurse/psiholog-online-sau-cabinet", label: "Online sau la cabinet" },
    ],
  },
  {
    slug: "psiholog-psihoterapeut-psihiatru",
    title: "Psiholog, psihoterapeut sau psihiatru? Diferențe și cum alegi",
    shortTitle: "Psiholog sau psihiatru",
    eyebrow: "Ghid practic",
    description:
      "Diferențele dintre psiholog, psihoterapeut și psihiatru, cine poate pune diagnostic, cine prescrie medicație și cum alegi specialistul potrivit.",
    intro:
      "Termenii sunt adesea folosiți împreună, dar nu înseamnă același lucru. Alegerea specialistului depinde de problemă, de nevoia de evaluare și de tipul de ajutor pe care îl cauți.",
    sections: [
      {
        heading: "Psihologul",
        paragraphs: [
          "Psihologul are studii superioare în psihologie și drept de practică. Poate face evaluare psihologică, consiliere și intervenții, în funcție de formare și atestat. Nu prescrie medicație.",
        ],
      },
      {
        heading: "Psihoterapeutul",
        paragraphs: [
          "Psihoterapeutul este un psiholog sau medic cu formare psihoterapeutică recunoscută, supervizare și drept de practică. Abordarea poate fi cognitiv-comportamentală, sistemică, psihodinamică, experiențială sau alta.",
          "Nu orice psiholog este psihoterapeut; verifică formarea și înregistrarea.",
        ],
      },
      {
        heading: "Psihiatrul",
        paragraphs: [
          "Psihiatrul este medic specialist. Poate evalua, pune diagnostic medical și prescrie tratament medicamentos. Colaborează cu psihologul când este nevoie.",
        ],
      },
      {
        heading: "Cum alegi",
        paragraphs: [
          "Pentru evaluare psihologică, consiliere sau terapie, cauți un psiholog/psihoterapeut cu formare relevantă. Pentru medicație sau simptome medicale, psihiatrul. Uneori este nevoie de ambii.",
        ],
      },
    ],
    faq: [
      {
        question: "Psihologul poate prescrie medicamente?",
        answer: "Nu. Medicația este prescrisă de medicul psihiatru.",
      },
      {
        question: "Psihologul poate pune diagnostic?",
        answer:
          "Poate face evaluare și formula concluzii psihologice, în limitele competenței. Diagnosticul medical se stabilește de medic.",
      },
      {
        question: "Trebuie să merg la psihiatru dacă iau terapie?",
        answer:
          "Nu automat. Se recomandă când există simptome severe, medicație sau nevoie de evaluare medicală.",
      },
    ],
    related: [
      { href: "/resurse/cum-alegi-un-psiholog", label: "Cum alegi un psiholog" },
      { href: "/probleme/depresie", label: "Ghid despre depresie" },
    ],
  },
  {
    slug: "terapie-online",
    title: "Terapie online: când funcționează și cum să te pregătești",
    shortTitle: "Terapie online",
    eyebrow: "Ghid practic",
    description:
      "Terapie online: pentru cine este potrivită, cum se desfășoară, ce trebuie pregătit, limite și semne că ai nevoie de alt format.",
    intro:
      "Terapia online a devenit o opțiune reală, nu doar o soluție de avarie. Funcționează pentru multe probleme, dar are nevoie de un cadru clar și de un terapeut potrivit.",
    sections: [
      {
        heading: "Pentru cine este potrivită",
        paragraphs: [
          "Poate fi utilă pentru anxietate, depresie, stres, parenting, consiliere de cuplu și multe alte situații. Este o opțiune bună când nu ai acces la un cabinet apropiat sau când deplasarea este dificilă.",
          "Nu este potrivită pentru urgențe, risc iminent sau situații care necesită examinare fizică.",
        ],
      },
      {
        heading: "Cum se desfășoară",
        paragraphs: [
          "Ședințele au loc prin video, în general 50–60 de minute. Terapeutul stabilește platforma, regulile de confidențialitate și ce se întâmplă dacă conexiunea se întrerupe.",
          "Ai nevoie de un spațiu privat, căști și o conexiune stabilă. Nu este recomandat să faci ședința din mașină sau din locuri publice.",
        ],
      },
      {
        heading: "Limite",
        paragraphs: [
          "Terapia online nu permite observarea completă a corpului și a mediului. Uneori este nevoie de evaluare la cabinet. Pentru copii mici, jocul și prezența fizică pot fi mai potrivite.",
        ],
      },
    ],
    faq: [
      {
        question: "Terapia online este la fel de eficientă?",
        answer:
          "Pentru multe probleme, da, atunci când există un cadru sigur și o colaborare bună. Nu este identică pentru toate situațiile.",
      },
      {
        question: "Ce fac dacă conexiunea cade?",
        answer:
          "Stabilești din start un plan cu terapeutul: reconnected, telefon sau reprogramare.",
      },
      {
        question: "Pot face terapie online din altă țară?",
        answer:
          "Poate fi posibil, dar depinde de legislație și de cadrul terapeutului. Verifică împreună.",
      },
    ],
    related: [
      { href: "/resurse/psiholog-online-sau-cabinet", label: "Online sau la cabinet" },
      { href: "/psihologi/online", label: "Psihologi online" },
    ],
  },
];

export function getGuide(slug: string): Guide | null {
  return GUIDES.find((guide) => guide.slug === slug) ?? null;
}
