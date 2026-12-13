import type { Concept, Level } from "./curriculum";

const topic = (fr: string, obj: string, en: string): Concept => ({ fr, obj, en });
const source = (label: string, repo: string, path: string) => ({ label, url: `https://github.com/${repo}/tree/main/${path}` });
const dart = [source("Documentation Dart", "dart-lang/site-www", "src/content")];
const flutter = [source("Documentation Flutter", "flutter/website", "sites/docs/src/content")];
const react = [source("Apprendre React", "reactjs/react.dev", "src/content/learn"), source("Référence React", "reactjs/react.dev", "src/content/reference")];
const native = [source("React Native 0.89", "react/react-native-website", "website/versioned_docs/version-0.89")];
const expo = [source("Guides Expo", "expo/expo", "docs/pages"), source("Référence SDK 58", "expo/expo", "docs/pages/versions/v58.0.0")];

export const FLUTTER_CURRICULUM: Level[] = [
  {
    num: "DART1", title: "Dart : les fondamentaux", goal: "Apprendre le langage avant de construire une interface Flutter.", icon: "code", corpus: "dart", sources: dart,
    concepts: [
      topic("Variables et types", "var, final, const et inférence", "Using the official Dart variables documentation, explain var, final, const and type inference with small examples and common mistakes."),
      topic("Null safety", "Types nullable, promotion et opérateurs", "Using Dart null safety documentation, explain nullable types, flow analysis, null-aware operators and why the null assertion operator should be used carefully."),
      topic("Fonctions et paramètres", "Paramètres nommés, required et valeurs par défaut", "Using Dart functions documentation, explain positional and named parameters, required parameters, default values and function types with examples."),
      topic("Collections Dart", "List, Set, Map et transformations", "Using Dart collections documentation, explain List, Set and Map, collection if and for, spread elements and mapping values."),
      topic("Conditions et patterns", "switch, déstructuration et exhaustivité", "Using Dart patterns and branches documentation, explain switch expressions, pattern matching and destructuring with a small application data example."),
      topic("Classes et constructeurs", "Objets, propriétés et immutabilité", "Using Dart classes and constructors documentation, explain fields, constructors, named constructors, getters and immutable objects with a Task model."),
      topic("Atelier : modèle de tâches en Dart", "Définir des données et leurs opérations", "Using the official Dart language documentation, guide me through a task model and a list of tasks. First ask me to propose types and nullability; wait for my response before correcting it and adding functions. Cite the supplied sources."),
      topic("Quiz : types et nullabilité", "Prédire ce que le compilateur accepte", "Using Dart null safety documentation, quiz me on nullable variables, type promotion and final versus const. Ask one question at a time and wait for my answer before giving a cited correction."),
    ],
  },
  {
    num: "DART2", title: "Dart : asynchrone et qualité", goal: "Après DART1 : préparer les échanges réseau, les erreurs et les tests.", icon: "sync", corpus: "dart", sources: dart,
    concepts: [
      topic("Future et async/await", "Attendre un résultat sans bloquer", "Using Dart asynchronous programming documentation, explain Future, async and await, sequencing and handling asynchronous failures."),
      topic("Streams", "Événements, écoute et annulation", "Using Dart streams documentation, explain Stream, await for, subscriptions, errors and cancellation with a small event stream example."),
      topic("Exceptions", "try, catch, finally et propagation", "Using Dart error handling documentation, explain throwing and catching exceptions, finally and propagating asynchronous errors without silently swallowing them."),
      topic("Génériques et interfaces", "Contrats réutilisables et types sûrs", "Using Dart generics and class modifiers documentation, explain generic types, interfaces and abstract classes using a typed repository example."),
      topic("JSON et sérialisation", "Passer des données réseau aux modèles", "Using Dart dart:convert documentation, explain jsonDecode and jsonEncode, validating decoded values and mapping JSON to typed models."),
      topic("Packages et outils", "pubspec, analyse statique et tests", "Using official Dart package management and tools documentation, explain pubspec.yaml, dart pub, dart analyze, dart format and running tests."),
      topic("Atelier : chargement asynchrone", "Simuler une source de données et ses erreurs", "Using Dart Future and async-await documentation, guide me through a fake asynchronous task repository. Ask me to design success and failure cases first, wait, then help implement and test them with citations."),
      topic("Quiz : Future ou Stream ?", "Choisir une abstraction et gérer les erreurs", "Using Dart async documentation, quiz me on choosing Future versus Stream and handling errors and cancellation. Ask one scenario at a time and wait before giving a cited correction."),
    ],
  },
  {
    num: "FL1", title: "Flutter : première interface", goal: "Après Dart : comprendre l’arbre de widgets et construire un écran adaptable.", icon: "phone_android", corpus: "flutter", sources: flutter,
    concepts: [
      topic("Installer et diagnostiquer Flutter", "SDK, flutter doctor et appareils", "Using official Flutter installation documentation, explain flutter doctor, Android tooling, emulators and physical devices on Windows. Distinguish this from local iOS development, which requires macOS and Xcode."),
      topic("Tout est widget", "Composition, build et arbre d’interface", "Using Flutter widget fundamentals, explain the widget tree, build methods, composition and the difference between widget configuration and rendered elements."),
      topic("Mise en page et contraintes", "Row, Column, Expanded et débordements", "Using Flutter layout and constraints documentation, explain how constraints flow through Row, Column, Expanded and containers. Diagnose a simple overflow."),
      topic("État local", "StatelessWidget, StatefulWidget et setState", "Using Flutter stateful widget documentation, explain local state, setState and widget lifecycle. Show a small counter without side effects in build."),
      topic("Listes et images", "ListView.builder et ressources", "Using Flutter lists and assets documentation, explain lazy list construction with ListView.builder, images, asset declaration and loading placeholders."),
      topic("Thèmes et adaptation", "Material, Cupertino et tailles d’écran", "Using Flutter adaptive design and theming documentation, explain ThemeData, Material and Cupertino widgets and adapting layout to available screen size."),
      topic("Atelier : écran de tâches", "Composer une interface et modifier l’état", "Using Flutter UI documentation, guide me through a task-list screen with local state. First ask me to propose the widget tree; wait before reviewing it, then help add interactions and explain the result with citations."),
      topic("Quiz : contraintes et rebuild", "Expliquer le comportement d’un widget", "Using Flutter layout constraints and state documentation, quiz me on layout overflow and rebuild behavior. Ask one scenario at a time and wait before correcting it with sources."),
    ],
  },
  {
    num: "FL2", title: "Flutter : navigation et données", goal: "Après FL1 : relier des écrans, saisir des données et appeler une API.", icon: "route", corpus: "flutter", sources: flutter,
    concepts: [
      topic("Navigation et retour", "Routes, Navigator et liens profonds", "Using Flutter navigation and routing documentation, explain Navigator, route stacks and deep links. Explain when a routing package is appropriate without mixing incompatible routing approaches."),
      topic("Formulaires", "Form, contrôleurs et validation", "Using Flutter forms cookbook, explain Form, TextFormField, validation and controller disposal with a small profile form."),
      topic("Appels HTTP", "Réponses, JSON, erreurs et délais", "Using Flutter networking cookbook, explain fetching JSON from an HTTP API, mapping data, checking status and handling loading and error states."),
      topic("FutureBuilder et StreamBuilder", "Afficher des résultats asynchrones", "Using Flutter asynchronous UI documentation, explain FutureBuilder and StreamBuilder snapshots and why requests should not be recreated on every build."),
      topic("Persistance locale", "Préférences, fichiers et base locale", "Using Flutter persistence cookbook, compare key-value preferences, files and SQLite. Explain their uses and why ordinary preferences should not be treated as secure secret storage."),
      topic("Partager l’état", "État éphémère et état applicatif", "Using Flutter state management fundamentals, distinguish ephemeral and application state, explain lifting state and notifying dependents, and discuss tradeoffs rather than prescribing one package."),
      topic("Atelier : catalogue connecté", "Liste, détail, chargement et erreur", "Using Flutter networking and navigation guides, help me design a catalog app backed by a local mock API. First ask for my routes and loading states; wait before correcting and adding a verification checklist with citations."),
      topic("Quiz : données et cycle de vie", "Éviter les requêtes répétées et les ressources oubliées", "Using Flutter FutureBuilder and lifecycle documentation, quiz me on repeated requests, asynchronous UI states and disposing controllers. Ask one scenario at a time and wait for my answer."),
    ],
  },
  {
    num: "FL3", title: "Flutter : architecture et tests", goal: "Après FL2 : organiser une application maintenable et vérifier sa qualité.", icon: "science", corpus: "flutter", sources: flutter,
    concepts: [
      topic("Architecture d’application", "Vues, modèles de vue, repositories et services", "Using the official Flutter app architecture guide, explain UI and data layers, views, view models, repositories and services with a small example."),
      topic("Dépendances et testabilité", "Injecter des services et remplacer les données", "Using Flutter architecture recommendations, explain dependency injection and fake repositories to isolate UI and business behavior in tests."),
      topic("Tests unitaires et de widgets", "Logique, interactions et assertions", "Using Flutter testing documentation, compare unit and widget tests, explain testWidgets, pumping frames, finders and matchers."),
      topic("Tests d’intégration", "Vérifier un parcours sur un appareil", "Using Flutter integration testing documentation, explain integration_test, device setup, test data and how end-to-end checks complement unit and widget tests."),
      topic("Accessibilité mobile", "Semantics, lecteur d’écran et taille du texte", "Using Flutter accessibility documentation, explain semantic labels, screen-reader testing, tap targets and text scaling on Android and iOS."),
      topic("Performance et DevTools", "Profiler avant d’optimiser", "Using Flutter performance and DevTools documentation, explain profile mode, frame rendering, unnecessary rebuilds and measuring a performance issue before changing code."),
      topic("Atelier : tester un écran", "Simuler succès, vide et erreur", "Using Flutter widget testing documentation, guide me through testing a catalog screen with fake data. First ask me to list expected states and assertions; wait before reviewing and building the tests with citations."),
      topic("Quiz : choisir le bon test", "Unitaire, widget ou intégration", "Using Flutter testing guidance, quiz me on choosing unit, widget and integration tests for specific failures. Ask one question at a time and wait before giving a cited correction."),
    ],
  },
  {
    num: "FL4", title: "Flutter : Android, iOS et publication", goal: "Après FL3 : préparer une application pour les appareils et les stores.", icon: "ios", corpus: "flutter", sources: flutter,
    concepts: [
      topic("Préparer iPhone et iPad", "macOS, Xcode, simulateur et appareil réel", "Using Flutter iOS setup documentation, explain requirements for local iOS builds and simulator use, Xcode setup and testing on a physical iPhone or iPad. Clearly separate what can be developed on Windows from what requires macOS."),
      topic("Plugins et permissions", "Capacités natives et configuration par plateforme", "Using Flutter packages, plugins and platform integration documentation, explain plugin selection, Android and iOS configuration, permissions and testing on real devices. State when plugin-specific documentation is needed."),
      topic("Communiquer avec le code natif", "Platform channels et contrats de messages", "Using Flutter platform channels documentation, explain MethodChannel, message serialization and implementing a small native capability with platform-specific error handling."),
      topic("Identité, signatures et versions", "Bundle ID, application ID et numéros de build", "Using Flutter Android and iOS deployment guides, explain app identifiers, release versioning, signing credentials and keeping signing secrets outside source control."),
      topic("Distribuer sur Android", "App Bundle, signature et piste de test", "Using Flutter Android release documentation, explain building an Android App Bundle, release signing and preparing a test distribution. Distinguish a successful build from store approval."),
      topic("Distribuer sur iOS", "Archive, TestFlight et App Store", "Using Flutter iOS release documentation, explain archiving and signing an iOS app, App Store Connect, TestFlight and submission. Explain that Apple review and developer enrollment remain separate requirements."),
      topic("Atelier : préparer une release", "Checklist Android/iOS sans publication réelle", "Using Flutter deployment documentation, guide me through a release checklist for a fictional Android and iOS app. Ask for my build and testing plan first, wait, then review it. Do not request credentials or publish anything."),
      topic("Quiz : développer ou publier ?", "Distinguer outils, compilation, signature et validation", "Using Flutter iOS and Android deployment guidance, quiz me on local tooling, signing, testing and store submission. Ask one scenario at a time and wait for my answer."),
    ],
  },
];

export const REACT_NATIVE_CURRICULUM: Level[] = [
  {
    num: "REACT1", title: "React : composants et état", goal: "Après JavaScript/TypeScript : apprendre les bases React communes au web et au mobile.", icon: "code", corpus: "react", sources: react,
    concepts: [
      topic("Composants et JSX", "Décrire une interface avec des fonctions", "Using official React documentation, explain function components, JSX and composition. Distinguish React concepts from web-specific DOM elements."),
      topic("Props et flux de données", "Transmettre des valeurs sans les modifier", "Using React Passing props to a component, explain props, children and one-way data flow with a small reusable component."),
      topic("État et événements", "useState et instantanés de rendu", "Using React State as a snapshot and Responding to events, explain state updates, event handlers and why setting state does not mutate the current render's variables."),
      topic("Listes et clés", "Rendre des collections et conserver l’identité", "Using React Rendering lists, explain mapping arrays, stable keys and why array indexes can cause bugs when items are reordered."),
      topic("Rendu conditionnel", "Chargement, absence de données et erreurs", "Using React Conditional rendering, explain conditional JSX and designing loading, empty, error and success states without unnecessary state duplication."),
      topic("État immuable", "Mettre à jour objets et tableaux", "Using React Updating objects and arrays in state, explain immutable updates and functional state setters with a small task list."),
      topic("Atelier : liste interactive React", "Décomposer les composants et leurs données", "Using React Thinking in React, guide me through a filterable task list. Ask for my component hierarchy and minimal state first, wait, then review it and add interactions with citations."),
      topic("Quiz : props ou état ?", "Choisir où vit une information", "Using official React state and props guidance, quiz me on placing data and deriving values. Ask one scenario at a time and wait before giving a cited correction."),
    ],
  },
  {
    num: "REACT2", title: "React : logique et effets", goal: "Après REACT1 : synchroniser des systèmes externes et structurer la logique partagée.", icon: "sync", corpus: "react", sources: react,
    concepts: [
      topic("Remonter l’état", "Partager une source de vérité", "Using React Sharing state between components, explain lifting state and controlled components with two synchronized views."),
      topic("Reducers", "Décrire des transitions d’état", "Using React Extracting state logic into a reducer, explain actions, pure reducers and useReducer for a multi-step form."),
      topic("Context", "Partager des données et limiter le couplage", "Using React Passing data deeply with context, explain providers, consumers and when context is useful versus passing props."),
      topic("Effets et nettoyage", "Synchroniser un système externe", "Using React Synchronizing with Effects, explain useEffect dependencies, cleanup and development behavior. Distinguish effects from event handlers and derived rendering data."),
      topic("Refs", "Conserver une valeur sans déclencher un rendu", "Using React Referencing values with refs, explain useRef, mutable references and why changing a ref does not trigger rendering."),
      topic("Hooks personnalisés", "Réutiliser la logique et respecter les règles", "Using React Reusing logic with custom Hooks, explain extracting reusable behavior, naming hooks and following the Rules of Hooks."),
      topic("Atelier : effet avec nettoyage", "Abonnement, dépendances et démontage", "Using React Lifecycle of reactive effects, guide me through a subscription effect with cleanup. First ask me to identify dependencies and resource lifetime; wait before reviewing and proposing verification cases."),
      topic("Quiz : faut-il un effet ?", "Événement, calcul dérivé ou synchronisation", "Using React You might not need an Effect, quiz me on deciding between rendering calculations, event handlers and effects. Ask one case at a time and wait for my answer."),
    ],
  },
  {
    num: "RN1", title: "React Native : écrans natifs", goal: "Après React : construire une interface Android/iOS avec des composants natifs.", icon: "smartphone", corpus: "react_native", sources: native,
    concepts: [
      topic("Démarrer React Native", "Framework, environnement et plateformes", "Using official React Native environment setup documentation, explain using a framework such as Expo versus native setup. Distinguish Windows Android tooling from local iOS development with macOS and Xcode."),
      topic("Composants natifs", "View, Text, Image et différences avec le DOM", "Using React Native Core Components documentation, explain View, Text and Image and why HTML elements and browser CSS cannot simply be pasted into a native screen."),
      topic("Styles et Flexbox", "StyleSheet, dimensions et adaptation", "Using React Native style and Flexbox documentation, explain StyleSheet, layout direction, flex behavior and adapting to available dimensions."),
      topic("Saisie et clavier", "TextInput, formulaires et retour utilisateur", "Using React Native Handling Text Input documentation, explain controlled TextInput, keyboard options and form state with a small profile screen."),
      topic("Listes performantes", "FlatList, clés et virtualisation", "Using React Native Using List Views and FlatList documentation, explain virtualized lists, stable keys and when to use FlatList rather than ScrollView."),
      topic("Interactions et accessibilité", "Pressable, feedback et lecteur d’écran", "Using React Native Pressable and accessibility documentation, explain touch feedback, accessibility labels, roles and screen-reader testing on Android and iOS."),
      topic("Atelier : écran de catalogue natif", "Composants, liste et interaction", "Using official React Native components documentation, guide me through a product list using fake data. Ask for my component structure first, wait, then help add list rendering, input and accessibility with citations."),
      topic("Quiz : web ou natif ?", "Reconnaître les composants et contraintes mobiles", "Using React Native Core Components documentation, quiz me on the differences between DOM elements and native components. Ask one scenario at a time and wait before correcting it."),
    ],
  },
  {
    num: "RN2", title: "React Native : données et qualité", goal: "Après RN1 : gérer réseau, plateformes, sécurité et performance mobile.", icon: "phonelink_setup", corpus: "react_native", sources: native,
    concepts: [
      topic("Réseau et API", "fetch, HTTPS et états de chargement", "Using React Native Networking documentation, explain HTTP requests, JSON, loading and error states and platform-specific network security constraints."),
      topic("Différences Android/iOS", "Platform et fichiers spécifiques", "Using React Native Platform-Specific Code documentation, explain Platform checks and platform-specific file extensions while keeping shared logic readable."),
      topic("Permissions Android", "Demandes au bon moment et refus", "Using React Native PermissionsAndroid documentation, explain runtime permissions, permission results and handling denial. Distinguish Android APIs from iOS permission handling."),
      topic("Sécurité du stockage", "Secrets, jetons et limites du stockage ordinaire", "Using React Native Security documentation, explain secure storage choices, why unencrypted async storage is unsuitable for secrets, and why private API secrets cannot be hidden in a shipped app."),
      topic("Tests d’une application native", "Logique, composants et appareils", "Using React Native Testing Overview, explain static analysis, unit, component and end-to-end tests and which behaviors need real device or simulator verification."),
      topic("Débogage et performance", "DevTools, threads et mesures", "Using React Native debugging and performance documentation, explain available developer tools, JS versus UI work and measuring slow rendering in an appropriate build mode."),
      topic("Atelier : écran réseau résilient", "Succès, erreur, refus et nouvel essai", "Using React Native Networking documentation, guide me through a screen using a mock HTTP API. First ask me to define loading, success and retry states; wait before reviewing and proposing tests with citations."),
      topic("Quiz : données sensibles", "Choisir où stocker et quoi transmettre", "Using React Native Security documentation, quiz me on storing tokens, embedding API secrets and protecting network traffic. Ask one scenario at a time and wait before giving a cited correction."),
    ],
  },
  {
    num: "EXPO1", title: "Expo : outillage et navigation", goal: "Après les bases React Native : créer une application et relier ses écrans avec Expo.", icon: "explore", corpus: "expo", sources: expo,
    concepts: [
      topic("Créer un projet Expo", "SDK, dépendances et compatibilité", "Using official Expo getting-started documentation, explain project creation, supported SDK dependencies and expo install. Do not assume the standalone React Native documentation version matches the React Native version bundled with the selected Expo SDK."),
      topic("Expo Go ou development build", "Capacités et modules natifs personnalisés", "Using Expo development builds documentation, compare Expo Go and a development build, native module limitations and when a rebuild is required."),
      topic("Routes et layouts", "Expo Router et navigation par fichiers", "Using Expo Router documentation, explain file-based routes, layouts, stacks and navigation between screens with a small app structure."),
      topic("Paramètres et liens profonds", "URLs, navigation et données de route", "Using Expo Router URL parameters and linking documentation, explain typed or validated route parameters and opening a screen from a deep link."),
      topic("Configuration et permissions", "app config et capacités natives", "Using Expo app configuration and permissions documentation, explain app.json or app.config, config plugins and permission requests on Android and iOS. Distinguish native config changes from JavaScript changes."),
      topic("SecureStore", "Stockage sécurisé et cycle de vie", "Using the Expo SDK 58 SecureStore reference, explain storing small sensitive values, platform limitations, authentication options and behavior across app reinstall or backup where documented."),
      topic("Atelier : navigation d’une application", "Liste, détail, paramètres et retour", "Using Expo Router documentation, guide me through a list-detail app with fake data. Ask for my file-based route structure first, wait before reviewing it, then help test navigation and deep links with citations."),
      topic("Quiz : faut-il reconstruire ?", "Changement JavaScript ou changement natif", "Using Expo development build documentation, quiz me on which changes need a native rebuild versus a JavaScript reload. Ask one scenario at a time and wait for my answer."),
    ],
  },
  {
    num: "EXPO2", title: "Expo : tests, builds et stores", goal: "Après EXPO1 : préparer des builds Android/iOS et comprendre la distribution.", icon: "publish", corpus: "expo", sources: expo,
    concepts: [
      topic("Tester avec Expo", "Jest, composants et appareils", "Using Expo testing documentation, explain jest-expo setup, component tests and the need for device-level verification of native behavior."),
      topic("Builds dans le cloud", "Profils development, preview et production", "Using official Expo Build documentation, explain cloud build profiles and eas.json. Explain how an iOS build can be requested from Windows while compilation runs on macOS infrastructure, and distinguish local iOS simulator requirements."),
      topic("Signature et identifiants", "Credentials Android/iOS et configuration", "Using Expo app signing documentation, explain Android keystores, iOS signing credentials and bundle identifiers. Distinguish automated credential management from secret exposure and do not request real credentials."),
      topic("Distribuer et soumettre", "Tests internes, TestFlight et stores", "Using Expo distribution and submit documentation, explain internal distribution, TestFlight and store submission. Distinguish uploading a binary from Apple or Google approval and note developer account requirements."),
      topic("Mises à jour et runtime", "Compatibilité, canaux et retour arrière", "Using Expo Update documentation, explain runtime version compatibility, update channels and rollback strategy. Explain why JavaScript updates cannot add unsupported native code."),
      topic("Notifications push", "Permissions, tokens et tests réels", "Using Expo push notifications documentation, explain permission requests, push tokens, server delivery and testing limitations. Include handling revoked permissions without embedding server credentials in the app."),
      topic("Atelier : plan de livraison mobile", "Préparer Android et iOS sans publier", "Using Expo Build and Submit documentation, guide me through a release plan for a fictional app. First ask for my target devices, build profiles and test strategy; wait before reviewing. Do not publish or request credentials."),
      topic("Quiz : build, mise à jour ou soumission ?", "Choisir la bonne étape de distribution", "Using Expo Build, Update and Submit documentation, quiz me on selecting a native build, a compatible update or store submission. Ask one scenario at a time and wait before giving a cited correction."),
    ],
  },
];

export const MOBILE_CURRICULUM: Level[] = [...FLUTTER_CURRICULUM, ...REACT_NATIVE_CURRICULUM];
