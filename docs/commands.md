# Démarrer et maintenir Polaris

Exécuter les commandes depuis la racine du dépôt. Pour un premier démarrage,
suivre [l’installation et la configuration](../README.md#démarrage-rapide).

## macOS sur Apple Silicon

### Redémarrer une installation existante

Dans un premier terminal, lancer le serveur Python. La configuration vient
du fichier local `.env`. Le test DeepSeek au démarrage utilise l’API.

```sh
.venv/bin/python -m uvicorn backend.main:app --host 127.0.0.1 --port 8000
```

Dans un deuxième terminal, lancer Next.js. Le préfixe ajouté au PATH permet
d’utiliser Node 22 installé dans le projet. Si ce dossier est absent, le
terminal cherchera Node dans les autres dossiers du PATH.

```sh
export PATH="$PWD/.cache/node/bin:$PATH"
npm --prefix frontend run dev -- --hostname 127.0.0.1
```

Ouvrir [la discussion](http://localhost:3000/app). Pour arrêter les services,
utiliser **Ctrl+C** dans chaque terminal. Sur Mac, **⌘+S** sauvegarde un fichier
dans l’éditeur et **⌘+R** recharge le navigateur.

### Recréer les dépendances sur un autre Mac

Avec Python 3.12, Git et Node 22 disponibles dans le PATH, exécuter une fois
dans un nouveau clone, puis configurer `.env` et construire l’index selon le README.

```sh
python3.12 -m venv .venv
source .venv/bin/activate
python -m pip install -r backend/requirements.txt
npm --prefix frontend ci
```

### Contrôler l’installation

```sh
curl -fsS http://localhost:8000/api/health
curl -fsS http://localhost:8000/api/run/csharp/available
.venv/bin/python -m backend.scripts.fetch_docs --list
.venv/bin/python -m unittest discover -s backend/tests
export PATH="$PWD/.cache/node/bin:$PATH"
npm --prefix frontend run build
```

Vérifier que le serveur indique `ok` et que le nombre de passages est positif.
Le contrôle de santé ne teste pas la qualité des réponses. Poser une question
dans le tuteur, ouvrir ses sources puis recharger la page pour vérifier l’historique.
Le C# est facultatif et requiert .NET et `dotnet-script`.

### Actualiser les sources

Arrêter le serveur avant de modifier ChromaDB. Activer l’environnement avec
`source .venv/bin/activate` pour utiliser les commandes Python ci-dessous.
Après un changement de code seul, `python -m backend.scripts.build_index --corpus self`
suffit. Relancer ensuite le serveur.

## Windows PowerShell

Activer l’environnement avec `.\.venv\Scripts\Activate.ps1`.
Arrêter chaque service avec **Ctrl+C** dans son terminal.

## 🚀 Démarrer

**Backend** (Terminal 1) :

```powershell
python -m backend.main
```

**Frontend** (Terminal 2) :

```powershell
cd frontend
npm run dev
```

→ Ouvrir http://localhost:3000

---

## Maintenance commune à macOS et Windows

### Actualiser les corpus

**Lister les corpus connus** et leur statut local :

```powershell
python -m backend.scripts.fetch_docs --list
```

**Cloner / mettre à jour un corpus distant** (ex. FastAPI) :

```powershell
python -m backend.scripts.fetch_docs --corpus fastapi
```

**Actualiser les 36 corpus documentaires**, y compris le web et le mobile :

```powershell
python -m backend.scripts.fetch_docs
```

Après un téléchargement réussi, reconstruire un index existant en conservant une sauvegarde :

```powershell
python -m backend.scripts.refresh_index
```

Le bilan est enregistré dans `docs-sources/index-refresh.json`.
`fetch_docs --list` affiche les dates et références des corpus téléchargés.
Redémarrer le backend après publication.

**Télécharger puis indexer uniquement les cinq corpus mobiles** :

```powershell
python -m backend.scripts.fetch_docs --corpus dart --corpus flutter --corpus react --corpus react_native --corpus expo
python -m backend.scripts.build_index --corpus dart --corpus flutter --corpus react --corpus react_native --corpus expo
```

Cette indexation remplace les passages mobiles et conserve les autres corpus.
Les versions documentaires ciblées sont définies dans `backend/corpora.py` ;
leur provenance exacte est enregistrée dans chaque fichier `.source.json`.

---

## 🏗️ Reconstruire l'index ChromaDB

**Indexer TOUS les corpus actifs** (~10-15 min sur CPU) :

```powershell
python -m backend.scripts.build_index
```

**Indexer un seul corpus** (utile pour debug) :

```powershell
python -m backend.scripts.build_index --corpus fastapi
```

> ⚠️ **À FAIRE APRÈS CHAQUE `build_index`** : redémarrer le backend (Ctrl+C puis relancer).
> Sinon le backend pointe encore sur l'ancienne collection supprimée et tu verras
> `Error getting collection: Collection [...] does not exist`.

---

## 🔍 Inspecter l'état

**Vérifier que le backend répond** :

```powershell
curl http://localhost:8000/
```

**Santé détaillée** (modèles chargés, nombre de chunks, provider LLM) :

```powershell
curl http://localhost:8000/api/health
```

**Cumul tokens + coût depuis le démarrage du backend** :

```powershell
curl http://localhost:8000/api/usage
```

**Doc API interactive (Swagger UI)** : http://localhost:8000/docs

---

## 🔁 Changer de LLM provider

Édite `.env` à la racine :

```env
# Pour utiliser Ollama (local, gratuit, plus lent)
PYEXPERT_LLM_PROVIDER=ollama
PYEXPERT_OLLAMA_MODEL=qwen2.5-coder:7b

# Pour utiliser DeepSeek (API, rapide, ~$0.0008/question)
PYEXPERT_LLM_PROVIDER=deepseek
PYEXPERT_DEEPSEEK_API_KEY=
PYEXPERT_DEEPSEEK_MODEL=deepseek-chat
```

Puis **redémarre le backend** (Ctrl+C → `python -m backend.main`).

---

## 🔐 Rotation de la clé DeepSeek

Si tu as exposé ta clé (chat, logs, repo), il faut la révoquer :

1. https://platform.deepseek.com/api_keys
2. Bouton « Delete » à côté de la clé compromise
3. « Create new API key »
4. Édite **uniquement** `.env` (jamais le coller dans un chat / commit) :
   ```env
   PYEXPERT_DEEPSEEK_API_KEY=sk-NOUVELLE-CLE
   ```
5. Redémarrer le backend

---

## 📦 Git

**Voir ce qui changerait à un commit** :

```powershell
git status
git diff --stat
```

**Confirmer que `.env` reste bien hors commit** :

```powershell
git check-ignore -v .env
```

(doit afficher `.gitignore:3:.env	.env`)

**Commiter et pousser** :

```powershell
git add -p
git diff --cached --stat
git commit -m "ton message"
git push
```

---

## 🆘 Dépannage rapide

| Symptôme | Cause probable | Fix |
|---|---|---|
| `Error getting collection: Collection [...] does not exist` | `build_index` a supprimé+recréé la collection pendant que le backend tournait | **Redémarrer le backend** (Ctrl+C, `python -m backend.main`) |
| `WinError 10013` au lancement uvicorn | Port 8000 déjà occupé par un ancien process | Lancer la commande **« 🛑 Tout arrêter »** puis relancer |
| `Échec authentification DeepSeek (HTTP 402)` | Solde DeepSeek à zéro | Recharger sur https://platform.deepseek.com/top_up |
| `Échec authentification DeepSeek (HTTP 401)` | Clé invalide / révoquée | Régénérer une clé et mettre à jour `.env` |
| `Échec du warmup Ollama (...)` | Ollama n'est pas lancé en local | Démarrer l'application Ollama ou `ollama serve` |
| Le frontend dit « Backend hors-ligne » dans la TopBar | Backend pas lancé ou crashé | Vérifier le terminal du backend, relancer `python -m backend.main` |
| Réponses qui hallucinent (score retrieval bas) | Question dans une terminologie qui ne matche pas la doc | Reformuler en anglais avec les mots de la doc officielle (ex. « decorator » plutôt que « décorateur ») |

---

## Données locales à préserver

Git conserve le code, les tests, les guides et le relevé des sources.
Le fichier `.env`, les conversations du navigateur, les caches, les corpus
et la base ChromaDB restent locaux. Sauvegarder le profil du navigateur
avant de changer de machine. Conserver les clés dans un gestionnaire de secrets.
Ne pas supprimer tout `.cache` sur le Mac configuré avec Node et Python locaux.
Les clones temporaires se trouvent dans `.cache/repos`.
