import type { Concept, Level } from "./curriculum";

const WEB_BASE: Level[] = [
  {
    num: "WEB1", title: "Comprendre le web", icon: "school", corpus: "web_fundamentals",
    goal: "Relier navigateur, serveur et API avant de choisir un framework.",
    concepts: [
      { fr: "Comment fonctionne le web ?", obj: "Navigateur, serveur, DNS et requêtes", en: "How does the web work? Explain browsers, DNS, web servers and the request-response cycle for a complete beginner." },
      { fr: "C’est quoi une API ?", obj: "Interface, API du navigateur et API distante", en: "What is an API? Explain browser APIs and third-party web APIs with simple examples, and distinguish an API from a library or framework." },
      { fr: "Frontend et backend", obj: "Répartir les responsabilités d’une application", en: "What is the difference between client-side and server-side programming? Explain how a web application uses a database and returns data to a browser." },
      { fr: "Formulaires et données", obj: "Envoyer et valider les saisies", en: "How do web forms send data to a server? Explain client-side validation, server-side validation and GET versus POST." },
    ],
  },
  {
    num: "WEB2", title: "Vocabulaire du web", icon: "dictionary", corpus: "web_glossary",
    goal: "Comprendre les termes employés dans les documentations.",
    concepts: [
      { fr: "URL, domaine et DNS", obj: "Identifier et localiser une ressource", en: "Define URL, domain name, DNS and IP address, and explain how they relate." },
      { fr: "API, REST et JSON", obj: "Distinguer interface, architecture et format", en: "Define API, REST and JSON. Explain why they are different concepts and how they work together in a web application." },
    ],
  },
  {
    num: "WEB3", title: "Les échanges HTTP", icon: "http", corpus: "http",
    goal: "Comprendre les messages échangés entre client et serveur.",
    concepts: [
      { fr: "Requêtes et réponses", obj: "Méthodes, en-têtes et corps du message", en: "Explain the structure of HTTP requests and responses with GET and POST examples including headers and body." },
      { fr: "Codes de statut", obj: "Comprendre 200, 201, 400, 401, 403, 404 et 500", en: "Explain HTTP status codes 200, 201, 400, 401, 403, 404 and 500 with web application examples." },
      { fr: "Cookies et sessions", obj: "Conserver une connexion utilisateur", en: "How do HTTP cookies work? Explain Set-Cookie, Cookie, session cookies, Secure, HttpOnly and SameSite." },
      { fr: "CORS", obj: "Comprendre les accès entre origines", en: "What is HTTP CORS? Explain origins, preflight requests and Access-Control-Allow-Origin with a frontend calling a backend." },
    ],
  },
  {
    num: "WEB4", title: "Construire une application", icon: "code", corpus: "web_beginners",
    goal: "Mettre les fondamentaux en pratique avec les cours Microsoft.",
    concepts: [
      { fr: "Organiser ses premières pages", obj: "HTML, CSS et JavaScript ensemble", en: "Using the Microsoft Web Dev for Beginners lessons, explain how HTML, CSS and JavaScript work together in a small web application." },
      { fr: "Connecter une application à une API", obj: "Formulaires, données et état", en: "Using the Microsoft banking app lessons, explain how to fetch data from an API and manage application state." },
    ],
  },
  {
    num: "WEB5", title: "Sécuriser les bases", icon: "shield", corpus: "web_security",
    goal: "Adopter les bonnes pratiques OWASP dès les premières fonctionnalités.",
    concepts: [
      { fr: "Authentification et autorisation", obj: "Identité et droits d’accès", en: "According to OWASP, how do authentication and authorization differ, and where should access control be enforced?" },
      { fr: "Protéger les entrées utilisateur", obj: "Validation, XSS et injections SQL", en: "According to OWASP, explain input validation, contextual output encoding and parameterized SQL queries, and why input validation alone does not prevent XSS or SQL injection." },
      { fr: "Stocker les mots de passe", obj: "Hachage adapté et sels", en: "According to the OWASP Password Storage Cheat Sheet, how should an application store passwords securely and why is reversible encryption inappropriate?" },
    ],
  },
];

const topic = (fr: string, obj: string, en: string): Concept => ({ fr, obj, en });
const mdn = (label: string, path: string) => ({ label, url: `https://github.com/mdn/content/tree/main/files/en-us/${path}` });
const microsoft = (label: string, path: string) => ({ label, url: `https://github.com/microsoft/Web-Dev-For-Beginners/tree/main/${path}` });
const owasp = (label: string, path: string) => ({ label, url: `https://github.com/OWASP/CheatSheetSeries/blob/master/cheatsheets/${path}_Cheat_Sheet.md` });

const EXTRA_TOPICS: Record<string, Concept[]> = {
  WEB1: [
    topic("Du fichier à la page affichée", "Chargement, DOM, CSS et rendu", "Using MDN How browsers load websites, explain how HTML, CSS and JavaScript become a rendered page, including parsing and the DOM. Trace a small example without assuming prior browser knowledge."),
    topic("Organiser les fichiers d’un site", "Dossiers, chemins relatifs et ressources", "Using MDN Learn web development, explain organizing website files and folders, relative and absolute paths, file naming and linking images, stylesheets and scripts. Include a small folder tree."),
    topic("Structurer une page en HTML", "Titres, paragraphes, liens et éléments sémantiques", "Using MDN Learn web development, explain semantic HTML document structure, headings, paragraphs, links, main and navigation. Show a minimal readable page and explain each element."),
    topic("Comprendre la cascade CSS", "Sélecteurs, héritage et spécificité", "Using MDN Learn web development, explain CSS cascade, inheritance and specificity with a small conflicting-style example. Show how to inspect the winning rule rather than adding important declarations everywhere."),
    topic("JavaScript et les événements", "DOM, écouteurs et interactions", "Using MDN Learn web development, explain DOM scripting and addEventListener. Build a small button interaction and distinguish the event object, target and callback."),
    topic("Charger des données avec fetch", "Promesses, JSON et états de l’interface", "Using MDN Making network requests with JavaScript, explain fetch, response status checking, JSON parsing and loading, success, empty and error states. Show a small example using mock data or a local server."),
    topic("Atelier : ma première page", "Construire puis expliquer ses choix", "Using MDN Your first website, guide me through a small profile page with semantic HTML, CSS and one JavaScript interaction. First ask me to propose its structure and wait for my answer before giving feedback. Proceed one step at a time and cite the supplied sources."),
    topic("Quiz : comment une page fonctionne", "Distinguer HTML, CSS, JavaScript et réseau", "Using MDN How the web works, quiz me on browsers, servers and the roles of HTML, CSS and JavaScript. Ask one scenario question at a time, wait for my answer, then provide a cited explanation."),
  ],
  WEB2: [
    topic("DOM : le document en mémoire", "Arbre, nœuds et objets du navigateur", "Using the MDN DOM glossary entry, define the Document Object Model and explain how a document tree differs from the original HTML text. Give one concrete example."),
    topic("Origine et politique same-origin", "Protocole, hôte et port", "Using the MDN Origin and Same-origin policy glossary entries, explain scheme, hostname and port with three same-origin and cross-origin URL examples."),
    topic("CRUD et persistance", "Créer, lire, modifier et supprimer", "Using the MDN CRUD glossary entry, define create, read, update and delete, and relate them to a simple task-management application without confusing storage operations with HTTP methods."),
    topic("Synchrone et asynchrone", "Attente, tâches et disponibilité de l’interface", "Using the MDN Asynchronous glossary entry, explain synchronous versus asynchronous operations with a browser example. Distinguish asynchronous execution from automatically running in parallel."),
    topic("Sémantique et accessibilité", "Donner un sens aux éléments", "Using the MDN Semantics glossary entry, explain semantic meaning in HTML and why a button element differs from a clickable generic container."),
    topic("SPA et navigation", "Application monopage et chargement des pages", "Using the MDN SPA glossary entry, explain single-page applications, client-side navigation and the tradeoffs compared with loading a new document for each page."),
    topic("Responsive et amélioration progressive", "Adapter l’affichage et conserver une base utilisable", "Using the MDN Responsive web design and Progressive enhancement glossary entries, distinguish responsive layout from progressive enhancement and give an example of each."),
    topic("Quiz : choisir le bon terme", "DOM, origine, CRUD, SPA et asynchrone", "Using the MDN glossary, quiz me on DOM, origin, CRUD, SPA and asynchronous operations. Give one short situation at a time, wait for my answer, and correct it with a definition from the supplied sources."),
  ],
  WEB3: [
    topic("Méthodes sûres et idempotentes", "GET, POST, PUT, PATCH et DELETE", "Using MDN HTTP request methods, explain safe and idempotent methods and compare GET, POST, PUT, PATCH and DELETE. Explain why idempotence is about intended server effects, not identical response codes."),
    topic("Lire les en-têtes HTTP", "Content-Type, Accept et Authorization", "Using MDN HTTP headers and content negotiation, explain Content-Type versus Accept and the purpose of Authorization. Show a small request and response without real credentials."),
    topic("Cache navigateur et validation", "Cache-Control, ETag et réponse 304", "Using MDN HTTP caching and conditional requests, explain freshness, Cache-Control, ETag and If-None-Match with a request sequence ending in 304 Not Modified."),
    topic("Redirections HTTP", "301, 302, 303, 307 et 308", "Using MDN HTTP redirections, compare permanent and temporary redirects and explain when the request method is preserved or changed. Include a form submission example."),
    topic("HTTPS et transport chiffré", "Confidentialité, intégrité et limites", "Using MDN HTTP overview, explain HTTP over TLS and what HTTPS protects in transit. Distinguish transport protection from authorization and application security."),
    topic("Compression des réponses", "Accept-Encoding, Content-Encoding et tailles", "Using MDN HTTP compression, explain Accept-Encoding, Content-Encoding and why compression differs from media type. Show how to inspect compressed and transferred sizes."),
    topic("Atelier : lire un échange HTTP", "Reconstituer la requête, la réponse et le cache", "Using MDN HTTP messages and caching, guide me through inspecting a mock browser request and response. First show a short exchange and ask me to identify method, status, headers and caching behavior. Wait for my answer before correcting it with citations."),
    topic("Quiz : diagnostiquer une réponse", "Statut, redirection, cache ou autorisation", "Using MDN HTTP status codes, quiz me on 201, 204, 304, 400, 401, 403, 404 and 500. Give one application scenario at a time, wait for my answer and explain the correct response semantics."),
  ],
  WEB4: [
    topic("Démarrer avec Git", "Historique, commits et collaboration", "Using Microsoft Web Dev for Beginners getting-started lessons, explain Git repositories, staging, commits and collaboration. Give a small beginner workflow and explain what each step records."),
    topic("Manipuler le DOM d’un projet", "Sélection, événements et mise à jour", "Using the Microsoft terrarium project, explain DOM selection, event handlers and updating an interactive page. Walk through a small part of the project before proposing an exercise."),
    topic("Valider un formulaire", "Saisie, contraintes et messages utiles", "Using the Microsoft banking app forms lesson, explain form controls, browser validation, submission and clear feedback. Distinguish client-side convenience from server-side validation."),
    topic("Navigation et templates", "Routes, vues et historique", "Using the Microsoft banking app templates and routing lesson, explain templates, client-side routing, navigation and browser history with a small two-view application."),
    topic("Gérer l’état de l’application", "État, affichage, stockage et synchronisation", "Using the Microsoft banking app state management lesson, explain application state, updating views and persisting selected data. Explain the difference between in-memory state and browser storage."),
    topic("Tester ses connaissances JavaScript", "Variables, fonctions, tableaux et décisions", "Using Microsoft Web Dev for Beginners JavaScript basics lessons, guide me through tracing a short program using functions, arrays and conditions. Ask me to predict the result before explaining it."),
    topic("Atelier : tableau de comptes fictifs", "Navigation, formulaire, données et état", "Using the Microsoft banking app project, guide me through a local account dashboard with fake data. First ask me to propose the views and state model, then wait. Continue with routing, form validation and API error states one step at a time; cite the supplied lessons."),
    topic("Quiz : déboguer le projet bancaire", "Distinguer erreur de vue, d’état et de données", "Using the Microsoft banking app state management lesson, quiz me with one small stale-state or persistence bug scenario at a time. Wait for my diagnosis before giving a cited correction and the next question."),
  ],
  WEB5: [
    topic("Ne pas faire confiance au navigateur", "Validation serveur et frontières de confiance", "Using the OWASP Input Validation Cheat Sheet, explain to a beginner why client-side checks can be bypassed and why server-side syntactic and semantic validation are required. Give a small safe example."),
    topic("Garder les secrets hors du code", "Clés API, configuration et exposition", "Using the OWASP Secrets Management Cheat Sheet, explain to a beginner why API keys and passwords must not be placed in frontend code or committed to Git. Describe safe secret storage and what to do after accidental exposure."),
    topic("Afficher du texte utilisateur", "Échappement et contenu HTML", "Using the OWASP Cross Site Scripting Prevention Cheat Sheet, explain to a beginner the difference between inserting text and interpreting HTML. Show safe text rendering and why rich HTML requires careful sanitization."),
    topic("Limiter les droits", "Autorisations minimales pour chaque utilisateur", "Using the OWASP Authorization Cheat Sheet, explain least privilege and deny by default to a beginner. Use a notes app where users may only read and change their own notes."),
    topic("Messages d’erreur et données privées", "Informer sans exposer les détails internes", "Using the OWASP Error Handling Cheat Sheet, explain beginner-friendly error messages that do not expose stack traces, credentials or database details. Contrast a public message with protected internal diagnostics."),
    topic("Tenir les dépendances à jour", "Inventaire, alertes et correctifs", "Using the OWASP Vulnerable Dependency Management Cheat Sheet, explain dependency vulnerabilities and a beginner workflow for checking alerts, testing updates and tracking unresolved issues."),
    topic("Atelier : vérifier un formulaire", "Entrées, autorisations et affichage", "Using the OWASP Input Validation Cheat Sheet, guide me through reviewing a local profile-edit form. First ask me which values require server validation and why; wait before correcting me. Then discuss authorization and safe output using the supplied OWASP sources."),
    topic("Quiz : les réflexes de sécurité", "Choisir une validation ou une permission adaptée", "Using the OWASP Authorization Cheat Sheet, quiz me on server-side permission checks and least privilege in a beginner notes app. Ask one scenario at a time, wait for my answer and then provide a cited correction."),
  ],
};

const BASE_SOURCES: Record<string, NonNullable<Level["sources"]>> = {
  WEB1: [mdn("Débuter", "learn_web_development/getting_started"), mdn("Bases du développement", "learn_web_development/core")],
  WEB2: [mdn("Glossaire MDN", "glossary")],
  WEB3: [mdn("Guides HTTP", "web/http/guides"), mdn("Référence HTTP", "web/http/reference")],
  WEB4: [microsoft("Premiers pas", "1-getting-started-lessons"), microsoft("Projet bancaire", "7-bank-project"), microsoft("Terrarium", "3-terrarium")],
  WEB5: [owasp("Validation", "Input_Validation"), owasp("Autorisations", "Authorization"), owasp("Secrets", "Secrets_Management"), owasp("Dépendances", "Vulnerable_Dependency_Management")],
};

export const WEB_CURRICULUM: Level[] = [
  ...WEB_BASE.map((level) => ({ ...level, sources: BASE_SOURCES[level.num], concepts: [...level.concepts, ...EXTRA_TOPICS[level.num]] })),
  {
    num: "WEB6", title: "Accessibilité et interfaces adaptables", icon: "accessibility_new", corpus: "web_fundamentals",
    goal: "Après HTML et CSS : rendre une interface utilisable au clavier et sur différents écrans.",
    sources: [mdn("Accessibilité", "learn_web_development/core/accessibility"), mdn("Mise en page", "learn_web_development/core/css_layout")],
    concepts: [
      topic("Comprendre l’accessibilité", "Besoins, obstacles et conception inclusive", "Using MDN What is accessibility, explain different access needs and common website barriers. Show how semantic structure and keyboard support improve usability."),
      topic("HTML sémantique et contrôles natifs", "Boutons, liens, titres et régions", "Using MDN HTML: A good basis for accessibility, explain native buttons and links, heading hierarchy, landmarks and meaningful source order with a small example."),
      topic("Clavier et focus visible", "Tabulation, ordre et interactions", "Using MDN CSS and JavaScript accessibility best practices, explain keyboard navigation, visible focus and avoiding keyboard traps. Give a manual test checklist."),
      topic("Labels et erreurs de formulaire", "Nom accessible, instructions et retours", "Using MDN accessible forms guidance, explain labels, field grouping, instructions and understandable validation errors. Show a small form and describe how to test it with a keyboard."),
      topic("Images, médias et alternatives", "Texte alternatif, sous-titres et contexte", "Using MDN accessibility guidance for images and multimedia, explain useful alternative text, decorative images, captions and transcripts. Give examples and explain what information must be preserved."),
      topic("Responsive et unités flexibles", "Viewport, media queries et mise en page", "Using MDN Responsive design in Learn web development, explain flexible layouts, viewport configuration and media queries. Show how to test narrow screens and text zoom without hiding essential content."),
      topic("Atelier : améliorer une page", "Repérer puis corriger des obstacles", "Using MDN Accessibility troubleshooting, guide me through auditing a small local page. First ask me to inspect headings, labels and keyboard navigation; wait for my findings before giving a cited correction and a prioritized improvement plan."),
      topic("Quiz : HTML ou ARIA ?", "Préférer le natif et comprendre les limites", "Using MDN WAI-ARIA basics, quiz me on when native HTML is sufficient and when ARIA semantics may be needed. Ask one scenario at a time and wait before explaining that ARIA does not implement keyboard behavior."),
    ],
  },
  {
    num: "WEB7", title: "Outils, débogage et tests web", icon: "bug_report", corpus: "web_fundamentals",
    goal: "Après les bases JavaScript : observer les erreurs et vérifier le comportement d’un site.",
    sources: [mdn("Outils", "learn_web_development/extensions/client-side_tools"), mdn("Tests", "learn_web_development/extensions/testing"), mdn("JavaScript", "learn_web_development/core/scripting")],
    concepts: [
      topic("Inspecter HTML et CSS", "DOM rendu, styles calculés et règles appliquées", "Using MDN debugging HTML and CSS guidance, explain browser developer tools for inspecting the DOM, computed styles and overridden CSS rules. Give a reproducible debugging workflow."),
      topic("Lire une erreur JavaScript", "Message, pile d’appels et emplacement", "Using MDN What went wrong? Troubleshooting JavaScript, explain syntax and runtime errors, console messages and locating the failing line. Demonstrate with a tiny example."),
      topic("Points d’arrêt et variables", "Exécution pas à pas et hypothèses", "Using MDN JavaScript debugging guidance, explain breakpoints, stepping through code and inspecting variables to test a hypothesis instead of changing code randomly."),
      topic("Gestionnaires de paquets", "Dépendances, scripts et fichiers de verrouillage", "Using MDN Package management basics, explain package managers, package.json, development dependencies, scripts and lockfiles. Distinguish installing a dependency from using it in application code."),
      topic("Comprendre la chaîne d’outils", "Lint, formatage, transformation et build", "Using MDN Understanding client-side tools and Introducing a complete toolchain, explain linting, formatting, transpilation, bundling and development versus production builds."),
      topic("Tester sur plusieurs navigateurs", "Scénarios, différences et régressions", "Using MDN cross-browser testing guidance, explain a practical browser and device test matrix, reproducible scenarios and regression checks. Distinguish manual checks from automated tests."),
      topic("Atelier : diagnostiquer un bug", "Reproduire, isoler, corriger et revérifier", "Using MDN Troubleshooting JavaScript, guide me through diagnosing a small local DOM event-handler bug. First show a minimal symptom and ask for my debugging hypothesis; wait before giving the next clue. End with a regression check and cite the supplied sources."),
      topic("Quiz : choisir le bon outil", "Console, inspecteur, breakpoint ou test", "Using MDN client-side tooling and debugging guidance, quiz me on choosing the console, DOM inspector, breakpoint or browser test for one symptom at a time. Wait for my answer before explaining the choice."),
    ],
  },
  {
    num: "WEB8", title: "Premiers pas côté serveur", icon: "dns", corpus: "web_fundamentals",
    goal: "Après HTTP et les formulaires : comprendre les responsabilités d’un backend.",
    sources: [mdn("Premiers pas serveur", "learn_web_development/extensions/server-side/first_steps"), mdn("Formulaires", "learn_web_development/extensions/forms")],
    concepts: [
      topic("Site statique ou dynamique", "Fichiers, génération de pages et données", "Using MDN Introduction to the server side, distinguish static and dynamic sites. Explain when a server reads a database or generates a response and how this differs from client-side scripting."),
      topic("Le cycle d’une requête serveur", "URL, routage, traitement et réponse", "Using MDN Client-server overview, trace an HTTP request through a server application to a database and back to the browser. Explain URL routing and response generation."),
      topic("À quoi sert un framework backend ?", "Routes, modèles, templates et infrastructure", "Using MDN Server-side web frameworks, explain the problems frameworks solve: routing, data access, templates and common web infrastructure. Compare selection criteria without assuming one framework is always best."),
      topic("Modèles et base de données", "Données persistantes et accès contrôlé", "Using MDN server-side introductory guidance, explain database persistence, data models and database access in a web application. Use a library catalog example and distinguish stored records from the HTML presented to the user."),
      topic("Recevoir et valider un formulaire", "Corps de requête, contraintes et erreurs", "Using MDN Sending form data, explain how form values reach a server and why it must validate them before processing or saving. Trace GET versus POST and a validation failure."),
      topic("Produire une réponse HTML", "Templates et données dynamiques", "Using MDN server-side web frameworks guidance, explain server-rendered HTML templates, inserting model data and the separation between presentation and request handling. Use a small catalog page example."),
      topic("Atelier : concevoir un catalogue", "Lister, créer et afficher une ressource", "Using MDN server-side first steps, guide me through designing a small library catalog backend. First ask me to propose resources, routes and stored fields; wait before reviewing them. Then discuss validation and responses with citations."),
      topic("Quiz : navigateur ou serveur ?", "Placer la logique au bon endroit", "Using MDN Introduction to the server side, quiz me on which responsibilities belong in the browser or on the server: displaying data, enforcing permissions, validating input and storing records. Ask one scenario at a time and wait before correcting it."),
    ],
  },
];
