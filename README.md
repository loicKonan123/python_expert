# Polaris — tuteur de programmation multi-corpus

[Commandes macOS et Windows](docs/commands.md) · [État du projet](docs/plan.md) · [Interface](frontend/README.md)

Un tuteur de développement moderne qui répond à tes questions **en s'appuyant
sur 36 corpus de documentation officielle**, avec citations à la source.

**756 concepts** pré-rédigés répartis en 74 niveaux progressifs, et 11 domaines sur la page d’accueil.

Les parcours mobiles ajoutent **96 sujets, 12 ateliers et 12 quiz** :

| Parcours | Niveaux | Progression | Documentation officielle GitHub |
| --- | --- | --- | --- |
| Dart et Flutter | DART1–DART2, FL1–FL4 | Langage, asynchrone, interfaces, navigation, données, architecture, tests et publication Android/iOS | [Dart](https://github.com/dart-lang/site-www), [Flutter](https://github.com/flutter/website) |
| React Native et Expo | REACT1–REACT2, RN1–RN2, EXPO1–EXPO2 | React, composants natifs, permissions, stockage sécurisé, navigation, tests et distribution | [React](https://github.com/reactjs/react.dev), [React Native](https://github.com/react/react-native-website), [Expo](https://github.com/expo/expo) |

Les corpus React Native et Expo ciblent respectivement la documentation 0.89 et le SDK 58 avec les guides généraux. La version React Native d'un projet Expo doit suivre la compatibilité de son SDK. Les sources téléchargées enregistrent leur provenance dans `.source.json`.

Sur Windows, les parcours permettent de préparer le code Android et iOS. Une compilation iOS locale nécessite macOS et Xcode ; Expo propose aussi une compilation cloud. Polaris explique ces procédures, mais n'exécute pas les applications natives dans son aperçu web.

- **Mobile Flutter** — Dart · Flutter
- **Mobile React Native** — React · React Native · Expo
- **Fondamentaux du web** — MDN Learn, glossaire, HTTP et cours Microsoft
- **Sécurité applicative** — OWASP Cheat Sheet Series
- **Backend Python** — Python 3.15 · FastAPI · Pydantic · SQLAlchemy · HTTPX · pytest
- **Frontend Web** — Next.js · TypeScript · Tailwind CSS · Zod · TanStack Query · Vitest
- **Standards web (MDN)** — HTML · CSS · JavaScript
- **Écosystème .NET** — C# · ASP.NET Core · EF Core
- **Architecture** — 12-Factor
- **DevOps** — Docker · GitHub Actions
- **IA / Machine Learning** — NumPy · Pandas · scikit-learn · PyTorch · Hugging Face Transformers

Les documentations sont découpées en passages et indexées localement ; le total
dépend des versions récupérées. La commande d’indexation affiche le nombre exact.

---

## Ce qui le distingue

- **Fidèle à la source** — Chaque affirmation est traçable à un passage de la doc officielle. Pas d'hallucination libre.
- **Multi-tours** avec **query rewriting** automatique (FR ↔ EN) — pose des follow-ups naturels.
- **Conversations** persistées dans le navigateur, exportables en Markdown.
- **Filtre par techno** à la question (« cherche uniquement dans FastAPI »).
- **Sandbox Python** — le tuteur peut **exécuter** son propre code pour vérifier qu'il marche (audit hook PEP 578).
- **Auto-routing** flash/reasoner selon la complexité de la question.
- **Coût en direct** dans le TopBar (~$0.0008 par question avec DeepSeek-V4-Flash).
- **100% local possible** via Ollama, ou via DeepSeek pour la qualité.

---

## Fondamentaux du web

Cinq corpus GitHub complètent les références HTML, CSS et JavaScript :

| Corpus | Source | Contenu |
| --- | --- | --- |
| `web_fundamentals` | [MDN](https://github.com/mdn/content/tree/main/files/en-us/learn_web_development) | Fonctionnement du web, API, formulaires, frontend et backend |
| `web_glossary` | [MDN](https://github.com/mdn/content/tree/main/files/en-us/glossary) | Définitions et vocabulaire |
| `http` | [MDN](https://github.com/mdn/content/tree/main/files/en-us/web/http) | Requêtes, réponses, cookies, CORS et cache |
| `web_beginners` | [Microsoft](https://github.com/microsoft/Web-Dev-For-Beginners) | Cours et projets pratiques ; traductions exclues de l’index |
| `web_security` | [OWASP](https://github.com/OWASP/CheatSheetSeries/tree/master/cheatsheets) | Authentification, autorisation et sécurité applicative |

Ces sources sont accessibles dans les filtres et dans huit niveaux introductifs
du parcours. Pour télécharger puis indexer uniquement ces ajouts :

```powershell
python -m backend.scripts.fetch_docs --corpus web_fundamentals --corpus web_glossary --corpus http --corpus web_beginners --corpus web_security
python -m backend.scripts.build_index --corpus web_fundamentals --corpus web_glossary --corpus http --corpus web_beginners --corpus web_security
```

Les fichiers `.source.json` conservent le commit et la date de récupération.
Les licences et conditions d’attribution restent celles des dépôts sources.

### Parcours des fondamentaux du web

Le parcours WEB contient **79 entrées** dans `frontend/lib/web-curriculum.ts` :

| Niveau | Entrées | Sujets |
| --- | ---: | --- |
| WEB1 — Comprendre le web | 12 | Navigateur, fichiers, HTML, CSS, DOM, événements, fetch |
| WEB2 — Vocabulaire | 10 | DOM, origine, CRUD, asynchrone, sémantique, SPA, responsive |
| WEB3 — HTTP | 12 | Méthodes, en-têtes, cache, redirections, HTTPS, compression |
| WEB4 — Projets Microsoft | 10 | Git, DOM, formulaires, navigation, état, projet bancaire |
| WEB5 — Bases de sécurité | 11 | Validation serveur, secrets, affichage, permissions, erreurs, dépendances |
| WEB6 — Accessibilité | 8 | HTML natif, clavier, labels, médias, responsive, ARIA |
| WEB7 — Outils et tests | 8 | Inspecteur, console, débogage, paquets, build, tests navigateur |
| WEB8 — Côté serveur | 8 | Sites dynamiques, requêtes, frameworks, données, formulaires, templates |

Ces niveaux comprennent sept ateliers guidés et huit quiz. Les questions utilisent
les documentations officielles MDN, Microsoft et OWASP déjà indexées. Les liens
GitHub sont affichés dans chaque niveau ; choisir un sujet sélectionne le corpus
correspondant pour la question et ses suites. Le filtre reste modifiable.

### Sécurité applicative avancée

Après « Sécuriser les bases », quatre niveaux proposent **56 questions guidées** :

Chaque niveau conserve ses huit sujets initiaux, puis ajoute quatre
approfondissements, un atelier guidé et un quiz interactif : **14 entrées par niveau**.
Les ateliers demandent d’abord une proposition de l’apprenant ; les quiz posent
une question à la fois avant de fournir une correction sourcée.

| Niveau | Contenu |
| --- | --- |
| SEC1 — Identité et accès | OAuth2/OIDC, PKCE, jetons, JWT, sessions, permissions, MFA, récupération de compte |
| SEC2 — Sécurité des API | REST, BOLA/IDOR, permissions par fonction, mass assignment, GraphQL, quotas, CORS, webhooks |
| SEC3 — Protection des applications | Injections SQL et commandes, XSS, CSP, CSRF, SSRF, fichiers, désérialisation |
| SEC4 — Architecture et exploitation | Modélisation des menaces, secrets, clés, logs, dépendances, SBOM, CI/CD, conteneurs |

Les approfondissements couvrent notamment les passkeys, l’isolation multi-tenant,
les tests de permissions, WebSockets, gRPC, les workflows métier, NoSQL, SSTI,
les chemins de fichiers, XXE, la surface d’attaque, la segmentation réseau,
la sécurité des bases de données et la revue de code.

Les questions ciblent le corpus `web_security`, déjà indexé depuis le dépôt
officiel [OWASP Cheat Sheet Series](https://github.com/OWASP/CheatSheetSeries).
Chaque niveau affiche des liens GitHub vers les fiches correspondantes.
Les questions demandent des protections, leurs limites et des vérifications
défensives. Il s’agit de raccourcis pédagogiques, pas d’un audit de sécurité
du code de Polaris ni d’une certification OWASP.

Le parcours est défini dans `frontend/lib/security-curriculum.ts`.
Aucune réindexation n’est nécessaire si le corpus OWASP a déjà été installé.

## Formats de réponse

Dans la discussion, ouvrir **Intent** et choisir **Code** pour obtenir directement
du code, **Explain** pour une explication progressive avec exemple ou **Short**
pour une réponse en une ou deux phrases. **Auto** rétablit le style par défaut.
Le navigateur conserve le choix pour les questions suivantes.

### Exemple de connexion FastAPI

Dans le mode Code, sélectionner FastAPI et demander « comment faire un login ».
Polaris affiche un [exemple local testé](backend/examples/fastapi_login.py).
Le bouton Run vérifie la connexion et les refus avec TestClient. Pour les
demandes personnalisées, le modèle adapte sa réponse aux contraintes indiquées.

La démo utilise Argon2 et un JWT signé valable 15 minutes. Les comptes sont
en mémoire et la clé est recréée à chaque exécution. Avant un déploiement,
prévoir un stockage persistant des empreintes, une gestion des clés, HTTPS
et une protection contre les tentatives répétées. Cette démo concerne le
code enseigné dans le tuteur, sans créer de comptes pour accéder à Polaris.

## Démarrage rapide

### Prérequis

- **Python 3.12** recommandé pour les dépendances du moteur de recherche
- **Node.js 22** et npm, Git
- **Ollama** ([ollama.com](https://ollama.com)) **OU** une clé API **DeepSeek**
  ([platform.deepseek.com](https://platform.deepseek.com/api_keys))

### 1. Cloner et installer

Sur un Mac déjà configuré, suivre le [guide de redémarrage](docs/commands.md).
Pour une nouvelle installation, utiliser un environnement virtuel dédié.
Les exemples supposent que Python, Node et Git sont disponibles dans le terminal.

```powershell
git clone https://github.com/loicKonan123/python_expert.git
cd python_expert

python -m venv .venv
# Windows PowerShell
.\.venv\Scripts\Activate.ps1
# macOS ou Linux, utiliser à la place de la ligne précédente
# source .venv/bin/activate

python -m pip install -r backend/requirements.txt

# Dépendances frontend
npm --prefix frontend ci
```

### 2. Configurer

Crée un fichier `.env` à la racine (déjà gitignored) :

```env
# Option A : DeepSeek (recommandé pour la qualité)
PYEXPERT_LLM_PROVIDER=deepseek
PYEXPERT_DEEPSEEK_API_KEY=
PYEXPERT_DEEPSEEK_MODEL=deepseek-chat

# Option B : Ollama (100% local, gratuit)
# PYEXPERT_LLM_PROVIDER=ollama
# PYEXPERT_OLLAMA_MODEL=qwen2.5-coder:7b
```

Renseigner la clé uniquement dans le fichier local pour DeepSeek. Le démarrage du serveur déclenche un appel de vérification potentiellement facturé.

### 3. Récupérer les docs et construire l'index

```powershell
# Télécharge tous les corpus distants (~15 min)
python -m backend.scripts.fetch_docs

# Ou un seul corpus à la fois :
python -m backend.scripts.fetch_docs --corpus pytorch

# Python est téléchargé automatiquement depuis docs.python.org.

# Construit l'index vectoriel complet (~30 min)
python -m backend.scripts.build_index

# Ou réindexe uniquement certains corpus (incrémental, le reste est conservé) :
python -m backend.scripts.build_index --corpus numpy --corpus pytorch
```

### Actualiser les documentations existantes

```powershell
python -m backend.scripts.fetch_docs
python -m backend.scripts.refresh_index
```

Le téléchargement vérifie chaque corpus avant de remplacer sa copie locale.
Un fichier `.source.json` conserve la date UTC, la référence Git et le commit
(ou le SHA-256 de l’archive Python). `--list` affiche cet état.
Une erreur de téléchargement produit un code de sortie non nul : corriger le
corpus concerné avant de réindexer.

`refresh_index` nécessite un index existant et le modèle d’embedding en cache.
Il vérifie la compatibilité des anciens embeddings, réutilise les passages
inchangés et publie la nouvelle collection après validation. L’ancienne
collection est conservée comme sauvegarde ; son nom figure dans
`docs-sources/index-refresh.json`. Redémarrer le backend s’il était déjà lancé.

Python suit la série stable 3.15 et Next.js le tag 16.4.6. Les autres corpus
suivent les branches officielles indiquées dans `backend/corpora.py` ; certaines
peuvent inclure des fonctionnalités en développement. Actualiser les docs
ne met pas à jour les dépendances de l’application.

### 4. Lancer (2 terminaux)

```powershell
# Terminal 1 : backend
python -m uvicorn backend.main:app --host 127.0.0.1 --port 8000

# Terminal 2 : frontend
cd frontend
npm run dev -- --hostname 127.0.0.1
```

Ouvrir [Polaris](http://localhost:3000/app) et vérifier [le serveur](http://localhost:8000/api/health).

---

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Frontend (Next.js)                       │
│  • Conversations multi-thread + persistance localStorage    │
│  • Filtre corpus, citations cliquables, badges techno       │
│  • Monaco Editor + bouton Run pour blocs Python             │
│  • Streaming SSE, multi-turn, query rewriting               │
└─────────────────────────────────────────────────────────────┘
                            │ HTTP / SSE
┌─────────────────────────────────────────────────────────────┐
│                    Backend (FastAPI)                        │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────┐   │
│  │ /api/ask     │  │ /api/run     │  │ /api/usage       │   │
│  │ RAG complet  │  │ Sandbox      │  │ Cost tracking    │   │
│  └──────────────┘  └──────────────┘  └──────────────────┘   │
│                                                             │
│  ┌──────────────────┐    ┌──────────────────────────────┐   │
│  │ RAG Engine       │    │ LLM Providers                │   │
│  │ - sentence-      │    │ - DeepSeek (cloud)           │   │
│  │   transformers   │    │ - Ollama (local)             │   │
│  │ - ChromaDB       │    │ - Auto-routing flash/reasoner│   │
│  └──────────────────┘    └──────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                            │
┌─────────────────────────────────────────────────────────────┐
│                  Corpus documentaires (~15 MB)              │
│  docs-sources/python/   docs-sources/fastapi/               │
│  docs-sources/pydantic/   docs-sources/typescript/          │
│  docs-sources/tailwind/   docs-sources/nextjs/              │
└─────────────────────────────────────────────────────────────┘
```

---

## Endpoints HTTP

| Méthode | URL | Rôle |
|---|---|---|
| `POST` | `/api/ask` | Pipeline RAG complet, streaming SSE |
| `POST` | `/api/run` | Exécute du Python dans le sandbox |
| `POST` | `/api/kernel/{session_id}/restart` | Redémarre le noyau Python de la session |
| `GET` | `/api/kernel/stats` | État des noyaux Python |
| `GET` | `/api/run/csharp/available` | Disponibilité de .NET et de dotnet-script |
| `POST` | `/api/run/csharp` | Exécute un extrait C# si les outils sont installés |
| `GET` | `/api/health` | Statut détaillé (modèles, chunks, uptime) |
| `GET` | `/api/usage` | Cumul tokens + coût de la session backend |
| `GET` | `/docs` | Swagger UI auto-généré |
| `GET` | `/redoc` | ReDoc auto-généré |

---

## Structure du code

```
python_expert/
├── backend/
│   ├── main.py                 # App FastAPI + lifespan
│   ├── config.py               # Pydantic Settings (env: PYEXPERT_*)
│   ├── corpora.py              # Manifeste des 36 corpus documentaires
│   ├── chunker.py              # Découpe multi-format (sphinx, markdown, mdx)
│   ├── rag.py                  # RAG Engine (embeddings + ChromaDB)
│   ├── prompts.py              # Système + rewriting
│   ├── routing.py              # Auto-routing flash/reasoner
│   ├── sandbox.py              # Exécution Python sécurisée (audit hook)
│   ├── usage_tracker.py        # Coût + tokens
│   ├── llm_providers/
│   │   ├── ollama.py
│   │   └── deepseek.py
│   ├── routes/                 # /api/ask, /api/run, /api/health, /api/usage
│   └── scripts/
│       ├── fetch_docs.py       # Clone les docs des repos GitHub
│       ├── build_index.py      # Construit ChromaDB
│       └── test_retrieval.py   # Benchmark qualité retrieval
│
├── frontend/                   # Next.js 16 + Tailwind v4 + TypeScript
│   ├── app/page.tsx            # State + orchestration
│   ├── components/
│   │   ├── ChatMessage.tsx     # Bulle + citations cliquables + badges
│   │   ├── CodeBlock.tsx       # Monaco + bouton Run + output sandbox
│   │   ├── ConversationsMenu.tsx # Historique des threads + export MD
│   │   ├── CorpusFilter.tsx    # Chips de filtre par techno
│   │   ├── Sidebar.tsx         # Curriculum 74 niveaux × 756 concepts
│   │   └── TopBar.tsx          # Health, usage live, nouvelle conv
│   └── lib/                    # api.ts, conversations.ts, curriculum.ts
│
├── docs/
│   ├── plan.md                 # Vision, architecture, choix techniques
│   └── commands.md             # Cheatsheet des commandes utiles
│
├── .env.example                # Template (.env est gitignored)
└── README.md
```

---

## Configuration (`.env`)

| Variable | Défaut | Description |
|---|---|---|
| `PYEXPERT_LLM_PROVIDER` | `ollama` | `ollama` ou `deepseek` |
| `PYEXPERT_OLLAMA_MODEL` | `qwen2.5-coder:7b` | Modèle Ollama local |
| `PYEXPERT_DEEPSEEK_API_KEY` | — | Clé API DeepSeek |
| `PYEXPERT_DEEPSEEK_MODEL` | `deepseek-chat` | `deepseek-chat` (V4-Flash) ou `deepseek-reasoner` |
| `PYEXPERT_ENABLE_AUTO_ROUTING` | `false` | Active flash → reasoner pour questions complexes |
| `PYEXPERT_COMPLEXITY_THRESHOLD` | `0.4` | Seuil d'activation du reasoner (0–1) |
| `PYEXPERT_EMBEDDING_MODEL` | `sentence-transformers/all-MiniLM-L6-v2` | Modèle d'embedding |
| `PYEXPERT_TOP_K` | `10` | Nombre de passages recherchés avant expansion |
| `PYEXPERT_SANDBOX_TIMEOUT_S` | `10.0` | Timeout d'exécution du sandbox |
| `PYEXPERT_LOG_LEVEL` | `INFO` | `DEBUG`, `INFO`, `WARNING`, `ERROR` |
| `PYEXPERT_PORT` | `8000` | Port du backend |

Tous les paramètres sont surchargeables au lancement, sans modifier le code.

---

## Coûts indicatifs (provider DeepSeek-V4-Flash)

| Usage | Coût mensuel approximatif |
|---|---|
| 10 questions / jour | ~$0.25 |
| 30 questions / jour | ~$0.75 |
| 100 questions / jour | ~$2.50 |

Avec **5 $ de crédit** : ~6 000 questions. Voir [Pricing DeepSeek](https://api-docs.deepseek.com/quick_start/pricing).

Avec **Ollama** : gratuit (CPU local, ~10 tok/s).

---

## Sécurité

- `.env` **gitignored**, jamais commit
- Sandbox Python : subprocess isolé, env nettoyé, audit hook PEP 578 qui
  bloque les accès fichiers hors sandbox + subprocess + os.system
- 8/8 tests de sécurité passent (lecture `.env`, hosts, subprocess,
  os.system, ctypes externe, etc.)

---

## Limitations connues

- **Embedding model anglais-seul** par défaut. Le rewriting LLM convertit
  les questions FR en EN, ce qui compense largement. Pour du FR natif,
  passer à `intfloat/multilingual-e5-large` ou `BAAI/bge-m3`.
- **CPU only** par défaut. Le modèle d'embedding et Ollama tournent sur CPU
  pour rester accessibles. Un GPU accélère significativement Ollama.

---

## Crédits

- Documentation Python © [Python Software Foundation](https://www.python.org/), licence PSF
- Documentation FastAPI © Sebastián Ramírez, licence MIT
- Documentation Pydantic © Pydantic Services, licence MIT
- Documentation Next.js © Vercel, licence MIT
- Documentation TypeScript © Microsoft, licence Apache 2.0
- Documentation Tailwind CSS © Tailwind Labs, licence MIT
- Modèles : Hugging Face (sentence-transformers), Alibaba (Qwen), DeepSeek

---

## Licence

Le code de ce projet est sous licence **MIT**. Les documentations indexées
restent sous leur licence d'origine (toutes permissives — voir Crédits).
