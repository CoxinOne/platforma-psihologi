export interface TopicSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface TopicFaq {
  question: string;
  answer: string;
}

export interface Topic {
  slug: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  description: string;
  intro: string;
  specialtySlugs: string[];
  sections: TopicSection[];
  whenToSeek: string[];
  faq: TopicFaq[];
  relatedGuide: { href: string; label: string };
}

export const TOPICS: Topic[] = [
  {
    slug: "anxietate",
    title: "Anxietate: când este un semnal de ajutor și cum poate ajuta terapia",
    shortTitle: "Anxietate",
    eyebrow: "Ghid despre anxietate",
    description:
      "Anxietate, atacuri de panică și îngrijorare constantă: cum recunoști semnalele, când merită o evaluare și cum poate ajuta terapia cognitiv-comportamentală.",
    intro:
      "Anxietatea este o reacție normală a organismului la pericol sau incertitudine. Devine o problemă atunci când apare prea des, este prea intensă, durează mult sau te împiedică să faci lucruri obișnuite. Nu trebuie să aștepți să fie „foarte rău” ca să ceri ajutor.",
    specialtySlugs: ["anxietate"],
    sections: [
      {
        heading: "Ce este anxietatea, de fapt",
        paragraphs: [
          "Anxietatea implică gânduri de amenințare, tensiune fizică și comportamente de evitare. Este utilă când te ajută să te pregătești pentru un examen sau să eviți un pericol real. Devine problematică atunci când corpul rămâne în alertă chiar și fără un pericol clar, iar viața începe să se organizeze în jurul evitării.",
          "Semnele frecvente includ neliniște, tensiune musculară, palpitații, dificultăți de somn, oboseală, dificultăți de concentrare, iritabilitate și senzația că ceva rău urmează să se întâmple. Nu toate persoanele au aceleași simptome, iar anxietatea poate coexista cu depresia sau cu probleme medicale.",
        ],
        bullets: [
          "anxietate generalizată — îngrijorare persistentă pentru mai multe domenii;",
          "anxietate socială — teama de judecată în situații sociale;",
          "atacuri de panică — valuri intense de frică, cu simptome fizice;",
          "anxietate legată de sănătate — verificări și temeri repetate;",
          "fobii specifice — teama disproporționată de un anumit stimul.",
        ],
      },
      {
        heading: "Atacul de panică: ce se întâmplă și ce nu se întâmplă",
        paragraphs: [
          "Un atac de panică poate include bătăi rapide ale inimii, senzație de sufocare, amețeală, tremur, transpirație și frica de a nu pierde controlul. Este o experiență foarte neplăcută, dar nu înseamnă automat că există o boală cardiacă sau că urmează să se întâmple ceva grav.",
          "Totuși, simptomele fizice trebuie evaluate medical atunci când apar pentru prima dată, când sunt noi sau când există boli cunoscute. Un consult medical exclude cauze care trebuie tratate. După ce acestea sunt excluse, terapia poate ajuta la înțelegerea și reducerea panicii.",
        ],
      },
      {
        heading: "Cum ajută terapia",
        paragraphs: [
          "Terapia cognitiv-comportamentală (CBT) este una dintre abordările cu cele mai solide dovezi pentru anxietate. Ea lucrează cu gândurile care amplifică frica, cu comportamentele de evitare și cu expunerea treptată la situațiile temute, într-un ritm stabilit împreună cu terapeutul.",
          "Terapia nu presupune că trebuie să „gândești pozitiv”. Scopul este să observi gândurile automate, să le verifici cu dovezi și să încerci comportamente noi. Pot fi utile și tehnicile de reglare a respirației, relaxarea musculară, mindfulness sau terapia dialectic-comportamentală, în funcție de nevoi.",
          "În unele situații, psihiatrul poate recomanda medicație. Decizia privind medicația aparține medicului psihiatru, nu psihologului. Terapia și medicația pot fi complementare, dar fiecare caz se evaluează separat.",
        ],
      },
      {
        heading: "Cum arată primele ședințe",
        paragraphs: [
          "La prima ședință se discută motivul solicitării, istoricul, simptomele, contextul de viață și obiectivele. Terapeutul poate pune întrebări despre somn, sănătate, relații și evenimente recente. Nu ești obligat să spui totul din prima ședință; poți stabili împreună ritmul.",
          "Apoi se construiește un plan: ce încercăm să reducem, ce exersăm între ședințe, cum măsurăm progresul. Rezultatele nu apar peste noapte, iar o parte din muncă se face între ședințe.",
        ],
      },
      {
        heading: "Terapie online sau la cabinet?",
        paragraphs: [
          "Ambele variante pot funcționa pentru anxietate. Terapia online elimină deplasarea și poate fi utilă când anxietatea face dificilă ieșirea din casă. Este important să ai un spațiu privat, o conexiune stabilă și să stabilești clar cadrul ședințelor.",
          "La cabinet poate fi preferabil când simptomele fizice sunt intense sau când vrei un contact direct. Nu există o variantă universală; alegerea se face împreună cu terapeutul.",
        ],
      },
    ],
    whenToSeek: [
      "îngrijorarea apare aproape zilnic și îți ocupă mult timp;",
      "eviți activități importante pentru că ți-e frică;",
      "ai atacuri de panică repetate;",
      "somniul, concentrarea sau relațiile sunt afectate;",
      "te simți copleșit și nu reușești să te liniștești singur.",
    ],
    faq: [
      {
        question: "Anxietatea se poate vindeca?",
        answer:
          "Multe persoane învață să își gestioneze anxietatea și își recuperează o bună parte din viața de zi cu zi. Nu vorbim despre „vindecare” în sensul dispariției totale a oricărei emoții, ci despre reducerea impactului și creșterea capacității de a face față.",
      },
      {
        question: "Trebuie să iau medicamente?",
        answer:
          "Nu automat. Decizia privind medicația aparține unui medic psihiatru, după evaluare. Psihologul poate colabora cu medicul, dar nu prescrie tratament.",
      },
      {
        question: "Cât durează terapia pentru anxietate?",
        answer:
          "Depinde de severitate, istoric și obiective. Uneori sunt suficiente 8–12 ședințe, alteori este nevoie de mai mult. La început se stabilește un plan și se reevaluează periodic.",
      },
      {
        question: "Pot face terapie online dacă am anxietate?",
        answer:
          "Da, în multe cazuri. Terapia online poate fi la fel de eficientă pentru anxietate, dacă există un cadru privat și o colaborare bună cu terapeutul.",
      },
      {
        question: "Când trebuie să merg la urgență?",
        answer:
          "Dacă există gânduri de autoagresiune, simptome fizice noi și severe sau o stare care se agravează rapid, apelează la serviciile de urgență sau la medicul de familie. Platforma nu oferă servicii de urgență.",
      },
    ],
    relatedGuide: { href: "/resurse/cand-mergi-la-psiholog", label: "Când să mergi la psiholog" },
  },
  {
    slug: "dependente",
    title: "Dependențe: alcool, droguri, jocuri de noroc și comportamente compulsive",
    shortTitle: "Dependențe",
    eyebrow: "Ghid despre dependențe",
    description:
      "Dependența de alcool, droguri, jocuri de noroc sau comportamente compulsive: semne, mecanisme, când se cere ajutor și cum poate ajuta terapia.",
    intro:
      "Dependența nu este o lipsă de voință. Este o problemă complexă, care implică biologia creierului, emoțiile, relațiile și mediul. Se poate trata, iar prima etapă este să înțelegi ce se întâmplă și să ceri ajutor specializat.",
    specialtySlugs: ["adictii"],
    sections: [
      {
        heading: "Ce este dependența",
        paragraphs: [
          "Dependența apare când o substanță sau un comportament devine din ce în ce mai important, apare nevoia de a consuma tot mai mult, se pierde controlul și continuarea are loc chiar dacă apar consecințe negative. În spate pot exista durere, anxietate, traumă, singurătate sau alte dificultăți emoționale.",
          "Nu toți oamenii care consumă devin dependenți. Riscul depinde de substanță, cantitate, frecvență, istoric familial, sănătate mintală și context social. Evaluarea trebuie făcută de specialiști, fără etichete puse în grabă.",
        ],
      },
      {
        heading: "Semne care merită atenție",
        paragraphs: [
          "Uneori semnele sunt evidente, alteori se ascund în funcționarea aparent normală. Nu este nevoie să ajungi la o criză majoră pentru a cere ajutor.",
        ],
        bullets: [
          "consumi mai mult sau mai des decât îți propui;",
          "apar toleranță, sevraj sau nevoia de a consuma dimineața;",
          "îți petreci mult timp procurându-ți substanța sau ascunzând consumul;",
          "renunți la activități, relații sau responsabilități;",
          "continuarea apare chiar dacă ai probleme de sănătate, financiare sau legale;",
          "încercări repetate de oprire fără sprijin.",
        ],
      },
      {
        heading: "Alcool, droguri și alte substanțe",
        paragraphs: [
          "La alcool și la unele substanțe, oprirea bruscă poate fi periculoasă. Sevrajul poate include tremur, agitație, greață, insomnie, convulsii sau complicații grave. De aceea, în cazul dependenței severe, este importantă o evaluare medicală și, dacă este nevoie, o dezintoxicare supervizată.",
          "Terapia psihologică ajută la identificarea declanșatorilor, la gestionarea poftelor, la prevenirea recăderii și la reconstruirea relațiilor. Pentru unele dependențe pot fi utile și grupuri de sprijin sau programe structurate, alese împreună cu specialistul.",
        ],
      },
      {
        heading: "Jocuri de noroc și comportamente compulsive",
        paragraphs: [
          "Dependența de jocuri de noroc, de cumpărături, de pornografie sau de rețele sociale nu implică o substanță, dar poate produce mecanisme asemănătoare: nevoie, pierderea controlului, toleranță și continuare în ciuda consecințelor. Rușinea și secretul fac parte adesea din tablou.",
          "Terapia poate ajuta la înțelegerea funcției comportamentului, la gestionarea impulsurilor și la construirea unor alternative. Este importantă și discuția despre bani, relații și contextul care menține comportamentul.",
        ],
      },
      {
        heading: "Cum poate ajuta terapia",
        paragraphs: [
          "Intervenția poate include interviu motivațional, terapie cognitiv-comportamentală, prevenirea recăderii, lucrul cu trauma și implicarea familiei, cu acordul persoanei. Nu există o singură rețetă; planul se face după evaluare.",
          "Confidențialitatea este importantă, dar are limite legale atunci când există risc pentru viață sau pentru alte persoane. Psihologul explică aceste limite de la început.",
        ],
      },
    ],
    whenToSeek: [
      "ai încercat să reduci sau să oprești și nu ai reușit;",
      "consumul sau comportamentul îți afectează somnul, munca, banii sau relațiile;",
      "apare sevraj sau simptome fizice la oprire;",
      "ascunzi frecvent ce faci și te simți vinovat;",
      "există risc pentru sănătate sau siguranță.",
    ],
    faq: [
      {
        question: "Dependența este o boală?",
        answer:
          "Dependența este recunoscută ca o problemă de sănătate, cu componente biologice, psihologice și sociale. Nu este o simplă alegere sau o lipsă de caracter.",
      },
      {
        question: "Pot opri singur consumul?",
        answer:
          "Unele persoane reușesc fără tratament, dar în dependența severă oprirea bruscă poate fi periculoasă. Este mai sigur să ceri o evaluare medicală și psihologică înainte de a opri singur, mai ales la alcool sau sedative.",
      },
      {
        question: "Familia trebuie să participe la terapie?",
        answer:
          "Uneori da, cu acordul persoanei. Familia poate primi sprijin separat, chiar dacă persoana nu este încă pregătită pentru tratament.",
      },
      {
        question: "Se poate face terapie online?",
        answer:
          "Da, pentru multe componente ale tratamentului. Evaluarea medicală și dezintoxicarea pot necesita prezență fizică.",
      },
      {
        question: "Când este urgență?",
        answer:
          "La supradoză, confuzie severă, convulsii, gânduri de suicid sau risc pentru alte persoane, apelează imediat la 112 sau la cea mai apropiată unitate medicală.",
      },
    ],
    relatedGuide: { href: "/resurse/cand-mergi-la-psiholog", label: "Când să mergi la psiholog" },
  },
  {
    slug: "terapie-de-cuplu",
    title: "Terapie de cuplu: când are sens și cum începe",
    shortTitle: "Terapie de cuplu",
    eyebrow: "Ghid pentru cupluri",
    description:
      "Terapie de cuplu: când merită, cum decurg primele ședințe, ce se lucrează și cum alegi un terapeut potrivit. Ghid clar, fără promisiuni de vindecare.",
    intro:
      "Terapia de cuplu nu este doar pentru crize mari. Poate ajuta și când comunicarea s-a încărcat, când apar certuri repetitive sau când unul dintre parteneri simte că nu mai este văzut. Nu are ca scop să decidă cine are dreptate.",
    specialtySlugs: ["consiliere-cuplu", "terapie-cuplu-imago"],
    sections: [
      {
        heading: "Când are sens terapia de cuplu",
        paragraphs: [
          "Terapia poate fi utilă când certurile se repetă fără soluții, când comunicarea devine defensivă, când apar resentimente, când intimitatea sau încrederea sunt afectate ori când o decizie importantă creează tensiune. Poate fi utilă și în momente de tranziție: mutare, copil, schimbare de carieră, boală sau pierdere.",
          "Nu este nevoie ca relația să fie „la un pas de divorț” pentru a cere ajutor. Uneori este mai ușor să lucrezi înainte ca ruptura să se adâncească.",
        ],
      },
      {
        heading: "Ce nu este terapia de cuplu",
        paragraphs: [
          "Terapeutul nu este judecător și nu îți spune ce decizie să iei. Nu există „partenerul vinovat” și „partenerul corect”. Terapia nu garantează reconcilierea și nu obligă pe nimeni să rămână într-o relație.",
          "Dacă există violență fizică, amenințări sau control coercitiv, siguranța primează. Terapia de cuplu nu este recomandată în locul intervenției de protecție; este nevoie de sprijin individual și, dacă e cazul, de ajutor specializat.",
        ],
      },
      {
        heading: "Cum decurg primele ședințe",
        paragraphs: [
          "De obicei, ambii parteneri participă la prima ședință. Se discută motivul solicitării, istoricul relației, ce funcționează și ce nu, obiectivele și așteptările. Terapeutul explică regulile: respect, confidențialitate, timp de vorbire, angajament.",
          "Uneori terapeutul poate propune una sau două ședințe individuale, pentru a înțelege mai bine contextul. Apoi se stabilește un plan comun. Ședințele durează de obicei 50–60 de minute și pot fi la cabinet sau online.",
        ],
      },
      {
        heading: "Ce se lucrează în terapie",
        paragraphs: [
          "Se lucrează cu comunicarea, ascultarea activă, gestionarea conflictului, repararea după certuri, încrederea, intimitatea, limitele și rolurile din relație. Uneori se explorează și modelele învățate în familia de origine.",
          "Obiectivul nu este să nu mai existe conflicte, ci să existe conflicte pe care cuplul le poate gestiona fără să se rănească reciproc.",
        ],
      },
      {
        heading: "Online sau la cabinet",
        paragraphs: [
          "Terapia de cuplu online poate funcționa bine dacă ambii parteneri au un spațiu privat și sunt dispuși să participe. La cabinet poate fi preferată când emoțiile sunt intense sau când terapeutul are nevoie de observarea dinamicii în același spațiu.",
          "Alegerea depinde de disponibilitate, confort și de evaluarea terapeutului.",
        ],
      },
    ],
    whenToSeek: [
      "aceleași certuri se repetă fără să se rezolve;",
      "comunicarea a devenit defensivă sau tăcere;",
      "încrederea a fost afectată;",
      "intimitatea sau dorința sexuală creează tensiune;",
      "simțiți că luați decizii separate și vă îndepărtați;",
      "apare violență — atunci prioritate este siguranța, nu terapia de cuplu.",
    ],
    faq: [
      {
        question: "Trebuie să mergem amândoi?",
        answer:
          "De obicei da, pentru că terapia de cuplu lucrează cu relația. Pot exista și ședințe individuale, dar cadrul se stabilește cu terapeutul.",
      },
      {
        question: "Terapia de cuplu salvează relația?",
        answer:
          "Nu garantează salvarea relației. Ajută la clarificare, comunicare și decizii mai conștiente. Uneori rezultatul este reconcilierea, alteori o separare mai clară.",
      },
      {
        question: "Cât durează?",
        answer:
          "Depinde de obiective. Unele cupluri vin pentru 6–10 ședințe, altele pentru un proces mai lung. Se reevaluează periodic.",
      },
      {
        question: "Terapeutul ține partea cuiva?",
        answer:
          "Nu. Terapeutul lucrează cu dinamica relației, nu cu vinovăția. Dacă simți că nu se întâmplă asta, discută deschis.",
      },
      {
        question: "Putem face terapie dacă unul dintre noi nu vrea?",
        answer:
          "Terapia de cuplu implică ambii parteneri. Dacă unul nu este dispus, cealaltă persoană poate începe terapie individuală pentru clarificare și sprijin.",
      },
    ],
    relatedGuide: { href: "/resurse/terapie-de-cuplu", label: "Terapie de cuplu — ghid practic" },
  },
];

export function getTopic(slug: string): Topic | null {
  return TOPICS.find((topic) => topic.slug === slug) ?? null;
}
