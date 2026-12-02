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
  {
    slug: "depresie",
    title: "Depresie: când tristețea devine o problemă și cum poate ajuta terapia",
    shortTitle: "Depresie",
    eyebrow: "Ghid despre depresie",
    description:
      "Depresie: diferența dintre o perioadă grea și o stare care necesită ajutor, semnele frecvente și cum poate ajuta terapia.",
    intro:
      "Tristețea este o emoție normală. Depresia este altceva: o stare care se prelungește, afectează somnul, energia, concentrarea și plăcerea, iar viața de zi cu zi devine din ce în ce mai grea. Nu este o slăbiciune și nu trece întotdeauna doar prin voință.",
    specialtySlugs: ["depresie"],
    sections: [
      {
        heading: "Ce este depresia",
        paragraphs: [
          "Depresia implică o stare de tristețe sau gol persistentă, pierderea interesului pentru activități care înainte aduceau plăcere și modificări ale somnului, apetitului, energiei și concentrării. Poate apărea singură sau alături de anxietate, durere cronică, burn-out sau evenimente de viață dificile.",
          "Nu există un singur tip de depresie și nu toate persoanele au aceleași simptome. Un specialist evaluează durata, intensitatea, contextul și riscurile înainte de a propune un plan.",
        ],
        bullets: [
          "tristețe, gol sau iritabilitate aproape zilnic;",
          "pierderea interesului și a plăcerii;",
          "oboseală, somn modificat, apetit modificat;",
          "dificultăți de concentrare și decizie;",
          "vină, lipsă de valoare sau gânduri de moarte.",
        ],
      },
      {
        heading: "Tristețe sau depresie?",
        paragraphs: [
          "O perioadă de tristețe are, de obicei, un declanșator clar și se atenuează treptat. Depresia tinde să dureze săptămâni sau luni, să afecteze mai multe zone ale vieții și să nu răspundă la simple distrageri sau sfaturi de tipul „gândește-te la lucruri bune”.",
          "Dacă tristețea se prelungește, dacă nu mai reușești să funcționezi sau dacă apar gânduri de autoagresiune, este important să ceri ajutor specializat. Nu trebuie să aștepți să fie „foarte rău”.",
        ],
      },
      {
        heading: "Cum poate ajuta terapia",
        paragraphs: [
          "Terapia cognitiv-comportamentală, terapia dialectic-comportamentală, terapia prin activare comportamentală și alte abordări pot ajuta, în funcție de nevoi. Se lucrează cu gândurile depresive, cu retragerea, cu rutinele, cu relațiile și cu sensul.",
          "În unele cazuri, medicul psihiatru poate recomanda medicație. Decizia aparține medicului, iar terapia și medicația pot fi complementare. Planul se stabilește după evaluare.",
        ],
      },
      {
        heading: "Primele ședințe",
        paragraphs: [
          "La început se discută ce se întâmplă, de cât timp, ce a funcționat și ce nu, somnul, relațiile și riscurile. Terapeutul nu te obligă să povestești tot din prima ședință. Se stabilește un obiectiv realist și un ritm de lucru.",
          "Progresul poate include momente mai bune și momente mai grele. Este important să nu întrerupi brusc terapia fără discuție, mai ales dacă apar gânduri de autoagresiune.",
        ],
      },
    ],
    whenToSeek: [
      "tristețea durează mai mult de două săptămâni și se agravează;",
      "ai pierdut interesul pentru aproape toate activitățile;",
      "somnul, apetitul sau energia sunt puternic afectate;",
      "apar vină, lipsă de speranță sau gânduri de moarte;",
      "nu mai reușești să mergi la muncă, școală sau să ai grijă de tine.",
    ],
    faq: [
      {
        question: "Depresia trece de la sine?",
        answer:
          "Uneori simptomele se ameliorează, dar depresia poate recidiva. Dacă durează, se agravează sau afectează funcționarea, este mai sigur să ceri ajutor.",
      },
      {
        question: "Terapia este suficientă?",
        answer:
          "Pentru multe persoane, da. În alte cazuri este nevoie și de evaluare psihiatrică sau tratament medicamentos. Decizia se ia individual.",
      },
      {
        question: "Pot face terapie online?",
        answer:
          "Da, în multe cazuri. Este important să ai un spațiu privat și acces stabil la internet.",
      },
      {
        question: "Când este urgență?",
        answer:
          "Dacă ai gânduri de a te răni sau de a pune capăt vieții, apelează imediat la 112 sau la cea mai apropiată unitate medicală. Nu rămâne singur.",
      },
    ],
    relatedGuide: { href: "/resurse/cand-mergi-la-psiholog", label: "Când să mergi la psiholog" },
  },
  {
    slug: "parenting",
    title: "Parenting: limite, comunicare și sprijin pentru părinți",
    shortTitle: "Parenting",
    eyebrow: "Ghid pentru părinți",
    description:
      "Parenting fără vinovăție: limite sănătoase, comunicare cu copilul, disciplină fără pedeapsă și momentul în care merită să ceri sprijin.",
    intro:
      "Parentingul nu înseamnă să fii perfect. Înseamnă să observi nevoile copilului, să păstrezi limite clare și să repari relația atunci când ceva nu merge. Părinții au nevoie de sprijin, nu doar de sfaturi.",
    specialtySlugs: ["parenting"],
    sections: [
      {
        heading: "Limite, nu pedepse",
        paragraphs: [
          "Limitele sănătoase îi ajută pe copii să înțeleagă ce este acceptabil și ce nu. O limită clară este: „Nu te las să lovești”, spusă calm și repetată, fără umilire. Pedeapsa severă poate opri comportamentul pe moment, dar nu învață abilitatea de care copilul are nevoie.",
          "Consecințele trebuie să fie legate de comportament, proporționale și previzibile. Copilul are nevoie să știe dinainte ce se întâmplă dacă nu respectă regula.",
        ],
      },
      {
        heading: "Comunicarea care funcționează",
        paragraphs: [
          "Ascultarea activă înseamnă să lași copilul să termine, să reflectezi ce ai înțeles și să nu sari imediat la soluții. „Văd că ești supărat” nu înseamnă că accepți orice comportament; înseamnă că recunoști emoția.",
          "În momentele de criză, mai puține cuvinte sunt mai eficiente. După calmare, puteți discuta ce s-a întâmplat și ce ar putea încerca data viitoare.",
        ],
      },
      {
        heading: "Când parentingul devine copleșitor",
        paragraphs: [
          "Oboseala, stresul, conflictele din cuplu, dificultățile financiare și lipsa de sprijin influențează felul în care reacționezi. Nu înseamnă că ești un părinte rău; înseamnă că ai nevoie de resurse.",
          "Un psiholog poate ajuta la înțelegerea comportamentului copilului, la stabilirea unor limite realiste, la gestionarea furiei și la repararea relației după conflicte.",
        ],
      },
      {
        heading: "Sprijin pentru părinți, nu doar pentru copii",
        paragraphs: [
          "Uneori copilul are nevoie de evaluare, iar părintele are nevoie de îndrumare. Alteori părintele are nevoie de propriul spațiu de terapie. Ambele sunt valide.",
          "Parentingul se învață în relație, cu încercări și greșeli. Important este să nu rămâi singur cu vinovăția.",
        ],
      },
    ],
    whenToSeek: [
      "simți că reacționezi mai dur decât ai vrea;",
      "certurile cu copilul se repetă fără soluții;",
      "apare retragere, agresivitate sau suferință prelungită;",
      "te simți epuizat și fără sprijin;",
      "copilul are dificultăți la școală, somn sau relații.",
    ],
    faq: [
      {
        question: "Trebuie să fiu părinte perfect?",
        answer:
          "Nu. Contează mai mult să fii constant, să repari relația după o greșeală și să răspunzi nevoilor copilului decât să fii perfect.",
      },
      {
        question: "Disciplina înseamnă pedeapsă?",
        answer:
          "Nu. Disciplina înseamnă limite, consecințe predictibile și învățare, nu umilire sau pedeapsă severă.",
      },
      {
        question: "Când are nevoie copilul de psiholog?",
        answer:
          "Când dificultățile persistă, afectează școala, somnul, relațiile sau siguranța. Un psiholog poate face o evaluare inițială.",
      },
      {
        question: "Putem veni amândoi părinții?",
        answer:
          "Da, uneori este foarte util ca ambii părinți să participe, mai ales când există diferențe de abordare.",
      },
    ],
    relatedGuide: { href: "/resurse/psiholog-pentru-copii", label: "Psiholog pentru copii" },
  },
  {
    slug: "copii-si-adolescenti",
    title: "Psiholog pentru copii și adolescenți: când și cum ceri ajutor",
    shortTitle: "Copii și adolescenți",
    eyebrow: "Ghid pentru părinți",
    description:
      "Când are sens să mergi cu copilul la psiholog, cum arată prima ședință, ce se întâmplă cu confidențialitatea și cum poți sprijini adolescentul.",
    intro:
      "Copiii și adolescenții nu întotdeauna spun direct că au nevoie de ajutor. Uneori schimbarea comportamentului este singurul semnal: retragere, iritabilitate, scăderea rezultatelor, tulburări de somn sau refuzul școlii.",
    specialtySlugs: ["psihologie-copil-adolescent"],
    sections: [
      {
        heading: "Semne care merită atenție",
        paragraphs: [
          "Nu orice schimbare este un semn de tulburare. După o mutare, o separare, o pierdere sau o perioadă de stres, copilul poate avea nevoie de timp. Când dificultățile persistă, se agravează sau afectează funcționarea, o evaluare poate ajuta.",
        ],
        bullets: [
          "retragere din relații sau activități plăcute;",
          "iritabilitate, furie sau anxietate crescută;",
          "dificultăți de somn, apetit sau concentrare;",
          "refuzul școlii sau scăderea bruscă a rezultatelor;",
          "comportamente de autoagresiune sau gânduri de moarte.",
        ],
      },
      {
        heading: "Cum arată prima ședință",
        paragraphs: [
          "Prima discuție este de obicei cu părinții, pentru a înțelege istoricul și motivul. Apoi copilul este invitat să vorbească în ritmul lui. La copiii mici se poate folosi jocul, desenul sau poveștile; la adolescenți, discuția directă.",
          "Psihologul explică regulile și limitele confidențialității, adaptate vârstei. Părintele este implicat în obiective și în pașii de acasă, fără ca tot ce spune copilul să fie raportat.",
        ],
      },
      {
        heading: "Adolescenții și confidențialitatea",
        paragraphs: [
          "Adolescentul are nevoie de un spațiu sigur. Confidențialitatea nu înseamnă secret total: există limite atunci când apare risc pentru siguranță. Aceste limite se explică de la început, clar și fără amenințări.",
          "Părintele poate sprijini prin disponibilitate, fără interogatorii și fără a minimiza ce simte adolescentul.",
        ],
      },
      {
        heading: "Online sau la cabinet",
        paragraphs: [
          "Terapia online poate fi utilă, mai ales pentru adolescenți mai mari și familii cu program încărcat. Pentru copiii mici, prezența fizică și jocul pot fi mai potrivite.",
          "Alegerea se face după vârstă, nevoi și confortul copilului.",
        ],
      },
    ],
    whenToSeek: [
      "schimbarea durează săptămâni și se agravează;",
      "copilul nu mai merge la școală sau se izolează;",
      "apar autoagresiune, gânduri de moarte sau agresivitate;",
      "dificultățile afectează somnul, mâncatul sau relațiile;",
      "părintele nu mai știe cum să răspundă.",
    ],
    faq: [
      {
        question: "Copilul trebuie să vrea să meargă?",
        answer:
          "Nu întotdeauna. La copiii mici, părintele decide. La adolescenți, este important să explici scopul și să oferi alegere, fără forțare.",
      },
      {
        question: "Cât durează evaluarea?",
        answer:
          "Depinde de întrebări. Uneori sunt suficiente 2–3 ședințe, alteori este nevoie de mai multe discuții și teste.",
      },
      {
        question: "Părinții intră la ședințe?",
        answer:
          "La copiii mici, de obicei da, cel puțin la început. La adolescenți, se stabilește un echilibru între spațiul personal și implicarea părinților.",
      },
      {
        question: "Când este urgență?",
        answer:
          "La autoagresiune, gânduri de moarte, agresivitate severă sau risc pentru siguranță, apelează imediat la 112.",
      },
    ],
    relatedGuide: { href: "/resurse/psiholog-pentru-copii", label: "Psiholog pentru copii — ghid" },
  },
  {
    slug: "trauma",
    title: "Traumă și stres posttraumatic: cum poate ajuta terapia",
    shortTitle: "Traumă",
    eyebrow: "Ghid despre traumă",
    description:
      "Traumă, stres posttraumatic și reacții după evenimente dificile: simptome, când se cere ajutor și cum se lucrează în terapie, în siguranță.",
    intro:
      "Un eveniment traumatic poate lăsa urme care apar la săptămâni, luni sau ani. Nu toată lumea dezvoltă aceleași simptome și nu toată lumea are nevoie de același tip de ajutor. Important este să nu rămâi singur cu ele.",
    specialtySlugs: ["psihotraumatologie"],
    sections: [
      {
        heading: "Ce este trauma",
        paragraphs: [
          "Trauma apare atunci când o persoană trăiește un eveniment copleșitor — accident, violență, abuz, pierdere bruscă, dezastru — iar resursele de față nu sunt suficiente pentru a-l procesa. Nu depinde doar de eveniment, ci și de istoric, sprijin și context.",
          "Reacțiile pot include coșmaruri, flashback-uri, evitare, hipervigilență, amorțeală, vină, rușine sau dificultăți de încredere.",
        ],
      },
      {
        heading: "Când se cere ajutor",
        paragraphs: [
          "Dacă simptomele durează mai mult de câteva săptămâni, afectează somnul, relațiile sau capacitatea de a funcționa, este utilă o evaluare. Dacă există risc de autoagresiune sau de revictimizare, ajutorul este urgent.",
          "Nu este necesar să povestești totul în prima ședință. Terapeutul poate lucra pe stabilizare înainte de procesarea amintirilor.",
        ],
      },
      {
        heading: "Cum se lucrează în terapie",
        paragraphs: [
          "Intervențiile pot include stabilizare, tehnici de reglare, procesare traumatică, terapie cognitiv-comportamentală focalizată pe traumă sau terapii consacrate pentru stres posttraumatic. Ritmul se adaptează persoanei.",
          "Terapia nu înseamnă să retrăiești trauma fără control. Un terapeut instruit lucrează cu siguranță, consimțământ și pauze.",
        ],
      },
      {
        heading: "Siguranță și sprijin",
        paragraphs: [
          "Dacă trauma este legată de o relație abuzivă, prioritatea este siguranța. Terapia de cuplu nu este indicată în prezența violenței. În aceste situații, sprijinul individual și serviciile specializate sunt esențiale.",
        ],
      },
    ],
    whenToSeek: [
      "coșmaruri, flashback-uri sau frică persistentă;",
      "eviți locuri, oameni sau amintiri legate de eveniment;",
      "te simți amorțit, în alertă sau desprins de realitate;",
      "simptomele durează săptămâni și afectează viața;",
      "există risc pentru siguranță.",
    ],
    faq: [
      {
        question: "Trebuie să povestesc tot?",
        answer:
          "Nu din prima ședință. Terapeutul lucrează treptat, cu stabilizare și consimțământ.",
      },
      {
        question: "Trauma se vindecă?",
        answer:
          "Multe persoane reduc semnificativ simptomele și își recuperează viața. Procesul nu înseamnă uitarea evenimentului, ci integrarea lui.",
      },
      {
        question: "Când este urgență?",
        answer:
          "La gânduri de autoagresiune, risc de a fi rănit, simptome severe sau stare de confuzie, apelează la 112.",
      },
    ],
    relatedGuide: { href: "/resurse/cand-mergi-la-psiholog", label: "Când să mergi la psiholog" },
  },
  {
    slug: "adhd-tsa",
    title: "ADHD și TSA: evaluare, sprijin și intervenție",
    shortTitle: "ADHD și TSA",
    eyebrow: "Ghid pentru copii și adulți",
    description:
      "ADHD și tulburări din spectrul autismului: diferențe, evaluare, intervenție, sprijin pentru familie și școală. Fără diagnostice puse online.",
    intro:
      "ADHD și TSA sunt adesea înțelese greșit. Nu sunt „lipsă de disciplină” și nu se rezolvă prin simple sfaturi. O evaluare corectă și un plan adaptat pot face o diferență mare în viața copilului și a familiei.",
    specialtySlugs: ["psihopedagogie-speciala", "psihologie-copil-adolescent"],
    sections: [
      {
        heading: "Ce înseamnă ADHD și TSA",
        paragraphs: [
          "ADHD implică dificultăți persistente cu atenția, impulsivitatea și nivelul de activitate, care afectează funcționarea. TSA implică diferențe în comunicare, interacțiune socială și flexibilitate, cu o varietate mare de manifestări.",
          "Nu toate dificultățile înseamnă ADHD sau TSA. Somnul, anxietatea, trauma, stilul de învățare și contextul pot produce manifestări asemănătoare.",
        ],
      },
      {
        heading: "Evaluarea",
        paragraphs: [
          "Evaluarea este multidisciplinară și adaptată vârstei. Include interviu cu părinții, observații, informații de la școală și, când este nevoie, teste standardizate. Diagnosticul se pune de un specialist abilitat, nu pe baza unui test online.",
          "Scopul evaluării nu este etichetarea, ci înțelegerea profilului și găsirea intervențiilor potrivite.",
        ],
      },
      {
        heading: "Intervenție și sprijin",
        paragraphs: [
          "Planul poate include intervenții psihologice, adaptări la școală, sprijin pentru părinți, terapie ocupațională sau logopedie, în funcție de nevoi. La unii copii, medicul poate discuta și opțiuni medicale.",
          "Intervenția timpurie și colaborarea dintre familie și școală contează mult. Nu există o singură rețetă.",
        ],
      },
      {
        heading: "Familia și școala",
        paragraphs: [
          "Părinții au nevoie de informații clare și de strategii aplicabile. Școala are nevoie de adaptări rezonabile. Copilul are nevoie să se simtă înțeles, nu etichetat.",
        ],
      },
    ],
    whenToSeek: [
      "dificultățile persistă în mai multe contexte;",
      "afectează școala, somnul, relațiile sau stima de sine;",
      "apar conflicte frecvente acasă sau la școală;",
      "există întârzieri în limbaj, comunicare sau interacțiune;",
      "vrei o evaluare înainte de a trage concluzii.",
    ],
    faq: [
      {
        question: "Se poate pune diagnosticul online?",
        answer:
          "Nu. Evaluarea necesită informații consistente din mai multe surse și implicarea unui specialist abilitat.",
      },
      {
        question: "ADHD înseamnă că nu poți învăța?",
        answer:
          "Nu. Cu sprijin adecvat, mulți copii și adulți cu ADHD învață și lucrează bine. Dificultatea este reală, nu o alegere.",
      },
      {
        question: "TSA se vindecă?",
        answer:
          "TSA nu este o boală de vindecat. Intervenția urmărește sprijin, adaptare și calitatea vieții, nu eliminarea identității persoanei.",
      },
    ],
    relatedGuide: { href: "/resurse/psiholog-pentru-copii", label: "Psiholog pentru copii" },
  },
  {
    slug: "evaluare-psihologica",
    title: "Evaluare psihologică: când are sens și ce presupune",
    shortTitle: "Evaluare psihologică",
    eyebrow: "Ghid despre evaluare",
    description:
      "Evaluare psihologică pentru copii și adulți: ce măsoară, cum se desfășoară, ce primești la final și cum se folosesc rezultatele în siguranță.",
    intro:
      "Evaluarea psihologică nu este un test rapid care îți pune o etichetă. Este un proces structurat prin care un psiholog adună informații despre funcționarea cognitivă, emoțională și comportamentală pentru a răspunde unei întrebări concrete.",
    specialtySlugs: ["evaluare-psihologica"],
    sections: [
      {
        heading: "Când are sens",
        paragraphs: [
          "Evaluarea poate fi utilă când există întrebări despre dezvoltare, învățare, atenție, memorie, comportament sau stare emoțională. Poate fi cerută și pentru orientare școlară, încadrare în grad de handicap sau clarificarea unui plan de intervenție.",
          "Nu orice dificultate necesită o baterie de teste. Uneori este suficientă o discuție clinică; alteori evaluarea aduce claritate.",
        ],
      },
      {
        heading: "Cum se desfășoară",
        paragraphs: [
          "Procesul include interviu, observații, teste adaptate vârstei și informații din alte surse, cu acordul persoanei. La copii, părinții și școala pot oferi informații importante.",
          "Evaluarea poate dura una sau mai multe ședințe. Rezultatele se interpretează în context, nu izolat.",
        ],
      },
      {
        heading: "Ce primești la final",
        paragraphs: [
          "Primești un raport scris, cu rezultate, interpretare și recomandări. Raportul poate fi folosit pentru școală, medic sau alte servicii, cu acordul tău.",
          "Evaluarea nu înlocuiește tratamentul. Ea ajută la înțelegere și la alegerea pașilor următori.",
        ],
      },
      {
        heading: "Confidențialitate",
        paragraphs: [
          "Rezultatele sunt confidențiale, cu limite legale atunci când există risc. Psihologul explică cine primește raportul și în ce scop.",
        ],
      },
    ],
    whenToSeek: [
      "există întrebări despre învățare, atenție sau dezvoltare;",
      "școala cere o evaluare;",
      "ai nevoie de claritate înainte de o intervenție;",
      "un raport anterior nu mai reflectă situația actuală;",
      "vrei să înțelegi profilul cognitiv și emoțional.",
    ],
    faq: [
      {
        question: "Evaluarea este un diagnostic?",
        answer:
          "Nu în sine. Evaluarea oferă date și interpretare; diagnosticul se pune de un specialist abilitat, conform procedurilor.",
      },
      {
        question: "Cât durează?",
        answer:
          "Depinde de scop. Uneori o ședință, alteori mai multe, plus timp pentru analiză și raport.",
      },
      {
        question: "Rezultatele sunt confidențiale?",
        answer:
          "Da, cu limitele legale și cu acordul privind persoanele care primesc raportul.",
      },
    ],
    relatedGuide: { href: "/resurse/cum-alegi-un-psiholog", label: "Cum alegi un psiholog" },
  },
];

export function getTopic(slug: string): Topic | null {
  return TOPICS.find((topic) => topic.slug === slug) ?? null;
}

export function getTopicForSpecialty(specialtySlug: string): Topic | null {
  return TOPICS.find((topic) => topic.specialtySlugs.includes(specialtySlug)) ?? null;
}
