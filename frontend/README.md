# Interface de Polaris

L’interface utilise Next.js, React et TypeScript. La page d’accueil est
disponible sur `/` et le tuteur sur `/app`. Le serveur Python doit être
lancé séparément. Voir les [commandes macOS et Windows](../docs/commands.md).

## Développement

Depuis le dossier `frontend`, avec Node 22 et npm disponibles dans le PATH,
installer les dépendances lors du premier lancement puis démarrer le serveur.

```sh
npm ci
npm run dev -- --hostname 127.0.0.1
```

Ouvrir [la discussion](http://localhost:3000/app). Le client utilise
`http://localhost:8000` par défaut. Pour changer cette adresse, définir
`NEXT_PUBLIC_API_BASE` avant le démarrage ou la compilation. Les clés des
fournisseurs restent dans le fichier `.env` à la racine du dépôt, côté serveur.

## Vérifications

- Exécuter `npm run build` pour compiler et vérifier les types. Le chargement des polices nécessite un accès réseau.
- Tester la sélection de sources et le menu du parcours sur mobile et sur ordinateur.
- Envoyer une question, vérifier la réponse et les citations, puis recharger la page.
- Changer de conversation pendant une réponse et vérifier que la précédente ne reste pas en cours de génération.

Les conversations sont enregistrées dans le stockage local du navigateur.
Utiliser la même adresse, le même port et le même profil pour les retrouver.
Le raccourci Ctrl ou ⌘ avec K place le curseur dans le champ de discussion.
Ctrl ou ⌘ avec B affiche ou masque le parcours.

## Organisation

- `app/app/page.tsx` gère les conversations et la génération.
- `components/` contient le menu, les messages, la saisie et les éditeurs.
- `lib/api.ts` traite les événements envoyés par le serveur.
- `lib/curriculum.ts` assemble les parcours. Les statistiques sont calculées dans `lib/curriculum-stats.ts`.
