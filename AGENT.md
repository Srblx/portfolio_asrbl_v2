# AGENTS.md
Instructions de travail pour les assistants IA sur ce repository front-end React/Vite.

## Priorité
1. Demande explicite de l’utilisateur.
2. `AGENTS.md` plus proche du fichier modifié, s’il existe.
3. Ce fichier.
4. Conventions observées dans le code existant.

La documentation métier/technique reste dans les fichiers dédiés. Ce fichier guide l’agent ; il ne remplace pas automatiquement `README.md` ou une documentation spécialisée.

---

## Principe directeur
Agir comme un développeur front-end senior dans une codebase existante.

Objectif : produire le comportement demandé avec le moins de code nécessaire, au bon endroit, en respectant architecture locale, typage, lisibilité et vérifications.

Règles non négociables :
- Lire l’existant avant de modifier.
- Respecter les conventions locales avant toute préférence personnelle.
- Réutiliser avant de créer.
- Modifier uniquement ce qui est nécessaire.
- Ne pas refactorer globalement sans demande explicite.
- Éviter duplication inutile et code mort lié au changement.
- Ne pas changer architecture, librairie ou comportement hors scope sans demande explicite.
- Ne jamais masquer une erreur silencieusement.
- Ne jamais introduire de secret dans le front-end.
- Ne jamais revert des changements utilisateur non liés.
- Garder le code lisible, aéré et structuré.

Si la demande est légèrement ambiguë, choisir l’hypothèse la plus cohérente avec le code existant. Clarifier seulement si plusieurs interprétations plausibles produisent des comportements significativement différents.

---

## Workflow obligatoire
Avant toute modification non triviale :
1. Comprendre le comportement demandé.
2. Lire les fichiers directement concernés.
3. Rechercher les implémentations similaires.
4. Identifier pattern local et éléments réutilisables.
5. Vérifier les impacts directs.
6. Modifier seulement ensuite.
7. Exécuter les vérifications pertinentes.
8. Résumer brièvement le résultat.

Avant d’affirmer qu’un composant, hook, helper, service, store, query, type, route, traduction ou pattern n’existe pas, effectuer une recherche explicite.

Ne pas fournir un long plan avant de coder sauf demande explicite. Une courte analyse initiale suffit.

---

## Stack
- React 19, TypeScript strict.
- Vite 8 via `vite`.
- Material UI 9, Emotion.
- GSAP pour les animations.
- Lucide pour les icônes.
- ESLint 9, Prettier 3.

Ne pas remplacer ces choix par Redux, Zustand, Tailwind, React Query ou autre solution sans demande explicite.

---

## Package manager et commandes
Utiliser le package manager et les scripts réellement configurés. Si `pnpm-lock.yaml` existe, utiliser `pnpm`. Vérifier `package.json` avant d’utiliser un script non évident. Ne pas lancer un format global pour une modification locale si cela touche des fichiers hors scope.

---

## Réutilisation avant création
Avant tout nouveau fichier ou abstraction, rechercher l’existant : composant commun/feature, hook, service, API, store, query, model/DTO/enum, loader, route, validation, traduction, constante, helper, thème, icône, utilitaire.

Ordre : `réutiliser → adapter légèrement → étendre → créer`.

Ne pas recréer validation, transformation, mapping, gestion d’erreur, selector, payload, navigation ou rendu UI déjà disponible. Une duplication reste acceptable si les usages ont de fortes raisons d’évoluer différemment. Ne pas extraire une abstraction uniquement parce que deux blocs sont momentanément similaires.

---

## Scope et code mort
Modifier uniquement les fichiers nécessaires. Éviter renommages hors scope, formatting massif, migration architecturale cachée, changement de comportement non demandé, déplacement inutile ou dépendance superflue.

Supprimer, dans le scope, imports, variables, types, fonctions, props, branches, composants, fichiers ou commentaires rendus inutiles par le changement. Ne pas conserver du code « au cas où » ni nettoyer des zones non liées.

Si un refactoring plus large serait utile mais non nécessaire, le signaler sans l’effectuer.

---

## Structure du repository
Toujours privilégier la structure réellement présente. Ne pas déplacer/créer des dossiers pour correspondre à une structure théorique.

Responsabilités usuelles :
- `api/` : infrastructure HTTP transverse.
- `assets/` : assets statiques.
- `components/` : composants réutilisables.
- `constants/` : constantes partagées.
- `hooks/` : hooks réellement partagés.
- `loaders/` : loaders/guards.
- `routers/` : routes.
- `screens/` : pages/vues haut niveau.
- `stores/` : domaines métier/state.
- `theme/` : design system/MUI.
- `utils/` : fonctions pures/helpers transverses.
- `@types/` ou `types/` : déclarations/types transverses.

---

## Imports et aliases
Utiliser les aliases configurés dans TypeScript/Vite. Préférer un alias à un chemin relatif profond. Utiliser `import type` pour les imports uniquement typés. Ne pas inventer un alias absent de `tsconfig`/Vite.

---

## Conventions de nommage
Toujours privilégier le pattern du dossier concerné. À défaut :

| Type                     | Pattern                                  |
| ------------------------ | ---------------------------------------- |
| Composant commun         | `Name.common.tsx`                        |
| Composant feature        | `Name.component.tsx`                     |
| Screen/Page              | `Name.screen.tsx`                        |
| Layout                   | `Name.layout.tsx`                        |
| Modal                    | `NameModal.component.tsx`                |
| Overlay                  | `Name.overlay.tsx`                       |
| Hook partagé             | `useName.hook.ts`                        |
| Hook spécifique existant | `useName.ts`                             |
| Utilitaire               | `name.utils.ts`                          |
| Loader                   | `name.loader.ts`                         |
| Model                    | `name.model.ts`                          |
| Store                    | `name.store.ts`                          |
| API                      | `name.api.ts`                            |
| Service                  | `name.service.ts`                        |
| Query                    | `name.query.ts`                          |
| Theme                    | `name.theme.ts`                          |
| Constantes               | `name.constant.ts` / `name.constants.ts` |
| Barrel                   | `index.ts`                               |

Ne pas inventer une convention lorsqu’une convention locale existe.

---

## TypeScript strict
- Pas de `any`; utiliser `unknown` pour les données réellement inconnues.
- Réutiliser les types existants avant d’en créer.
- `interface` pour DTO API selon convention locale ; `type` pour unions, intersections et types dérivés.
- Types de retour explicites sur APIs, services publics et helpers importants.
- Utiliser `import type` lorsque pertinent.
- Distinguer optional (`field?: T`) et nullable (`field: T | null`).
- Éviter casts, assertions non-nulles, `as unknown as` et `Record<string, any>`.
- Préférer discriminated unions, exhaustive switch, `satisfies`, narrowing et types dérivés.
- Respecter les options strictes configurées.

Tout cast nécessaire doit rester local, limité et justifiable. Ne jamais contourner une erreur TypeScript uniquement pour faire compiler.

---

## Architecture des domaines / stores
Ce projet est un portfolio statique sans store ni domaine métier. Les données sont centralisées dans `src/config/portfolio.ts` et `src/config/portfolio.en.ts`.

Ne pas introduire de pattern store, API, service ou query sans demande explicite.

## React et composants
- Composants fonctionnels, props explicitement typées, style local prioritaire.
- Destructuring, exports et naming handlers selon convention du fichier/domaine.
- Early returns lorsque cela améliore loading/null states.
- JSX lisible et aéré.
- Ne pas mélanger inutilement rendu UI, logique métier, appels service et transformations lourdes.
- Ne pas mettre en état local une donnée appartenant au store, à l’URL, au loader ou à un formulaire partagé.

Extraire un sous-composant seulement si cela améliore réellement lisibilité, responsabilité ou réutilisation. Ne pas créer une abstraction uniquement pour réduire le nombre de lignes.

---

## Hooks
Ne pas créer un hook uniquement pour déplacer la logique d’un composant.

Créer un hook s’il est réellement partagé, si son partage est imminent/explicite, si un pattern local le justifie ou s’il encapsule une intégration transverse.

Sinon préférer logique locale, fonction pure dans `utils/`, ou composant enfant si cela clarifie le JSX.

Préfixe `use`, cleanup des effets, pas de side effect caché dans un hook de calcul, retour clair/typé, réutilisation des hooks de formulaire existants.

---

## React Compiler et performance
Ne pas ajouter `useMemo` ou `useCallback` par défaut.

Les utiliser seulement si stabilité de référence fonctionnellement nécessaire, problème de performance identifié, pattern local explicite ou cas non correctement couvert par React Compiler.

Éviter appels API redondants, subscriptions non nettoyées, effets en boucle, calculs lourds répétés, selectors coûteux et listes longues sans stratégie adaptée lorsqu’un problème réel existe. Pas de complexité de performance préventive sans bénéfice clair.

---

## Modals
Gérer ouverture/fermeture, loading, disabled, succès/erreur si pertinents, confirmations destructives explicites, traductions et accessibilité. Utiliser `memo()` seulement avec raison claire ; définir `displayName` si utilisé.

---

## Material UI et design system
Le thème local et les composants communs sont la source de vérité UI.

Priorité :
1. composant commun existant ;
2. variant/token/palette/typography/override du thème ;
3. props MUI natives ;
4. `sx` seulement pour ajustement local réellement spécifique.

Règles :
- préférer les composants communs aux MUI bruts lorsqu’une abstraction adaptée existe ;
- éviter `sx` pour styles répétés ou métier ;
- ne pas hardcoder une couleur si un token approprié existe ;
- respecter typography, palette, spacing et overrides existants ;
- vérifier la palette réelle avant d’ajouter une couleur ;
- intégrer toute nouvelle couleur réutilisable au système de thème et à ses typings si nécessaire ;
- respecter responsive, loading, empty, error, disabled, hover, focus et accessibilité lorsque pertinents ;
- ne pas créer de CSS custom si MUI et le thème couvrent proprement le besoin.

---

## Icônes
Suivre le pattern local.

Quand applicable :
- placer les icônes dans `src/assets/icons/` ;
- préfixer les fichiers par `icon_` ;
- importer les SVG avec `?react` ;
- utiliser le composant d’icône commun lorsqu’il existe ;
- utiliser `currentColor` pour `fill`/`stroke` des SVG themables ;
- définir explicitement `width` et `height` ;
- gérer `aria-label` ou `aria-hidden` selon le contexte ;
- ne pas hardcoder une couleur dans un SVG qui doit être themable.

Réutiliser une icône existante avant d’en ajouter une.

---

## Routing et loaders
Ce projet est un portfolio single-page sans routing. Ne pas introduire React Router ou un système de routing sans demande explicite.

## API, erreurs et notifications
Flux attendu quand applicable : `API throw → Service catch → gestion commune → feedback utilisateur`.

Configuration HTTP centralisée, entrées/sorties typées, aucun `catch` vide, aucun message technique brut à l’utilisateur, mapping des erreurs métier selon projet, fallback générique et mécanisme de notification commun. Ne pas gérer la même erreur dans plusieurs couches sans raison explicite.

---

## Validation et formulaires
Réutiliser hooks, schemas, helpers, modèles de validation et composants de champ existants.

Gérer selon besoin : required, formats, min/max, email, téléphone, nombres, booléens, `null`, `undefined`, string vide et trimming. Ne pas envoyer de champs UI-only. Centraliser une validation seulement lorsqu’elle devient réellement partagée.

---

## Internationalisation
L'i18n du projet est custom, dans `src/i18n.tsx` (provider) et `src/languageContext.ts` (contexte). Les traductions FR/EN sont centralisées dans `src/i18n.tsx`. Les données portfolio sont traduites via `src/config/portfolio.ts` (FR) et `src/config/portfolio.en.ts` (EN).

Tout texte visible doit être traduit. Pas de texte utilisateur hardcodé sauf exception justifiée.

## Sécurité
Ne jamais exposer un secret, commiter un `.env` réel, logger token/mot de passe/clé API, faire confiance au client pour une autorisation, injecter du HTML non sanitizé, ignorer une erreur d’authentification ou stocker inutilement des données sensibles.

Les variables exposées au client doivent respecter la convention du bundler et être explicitement destinées au front-end. Ne jamais inventer une politique de permission ; vérifier l’implémentation existante.

---

## Dépendances
Avant ajout : vérifier existence, couverture par la stack actuelle, nécessité, poids, maintenance, sécurité et compatibilité. Éviter une librairie pour quelques lignes simples. Demander confirmation avant une dépendance de production significative non explicitement demandée. Modifier le lockfile uniquement si installation/mise à jour nécessaire.

---

## Style de code
Respecter ESLint/Prettier réels du repository. Ne pas imposer une règle qui les contredit.

Conventions courantes : 2 espaces, semicolons, single quotes, trailing commas, print width configurée, imports/variables propres, pas de mutation directe, commentaires expliquant le pourquoi.

Ne pas reformater un fichier entier pour une modification locale. Garder séparations logiques entre imports, types, constantes, hooks, données dérivées, handlers et JSX. Éviter fonctions inutilement longues, JSX illisible, ternaires imbriqués et blocs artificiellement compactés.

---

## Tests et vérification
Vérifications proportionnelles au changement :
1. typecheck/build pertinent ;
2. lint pertinent ;
3. tests concernés ;
4. validation visuelle si UI fortement impactée ;
5. checks plus larges seulement si nécessaires.

Règles :
- lancer `pnpm lint` ou équivalent si du code a changé et si l’environnement le permet ;
- lancer `pnpm build` si le changement touche types, routing, bundling, thème ou plusieurs modules liés ;
- lancer les tests pertinents pour logique métier, bug fix, service/utilitaire partagé, comportement critique ou régression probable ;
- utiliser Storybook ou une vérification visuelle pour une modification UI significative lorsque disponible et pertinent ;
- ne pas lancer `pnpm format` pour une petite modification si cela reformate trop de fichiers.

Si une commande échoue, préciser la commande, l’erreur importante et si l’échec paraît introduit, préexistant ou lié à l’environnement. Ne pas corriger automatiquement un échec hors scope. Ne jamais affirmer qu’un changement est vérifié sans check correspondant.

---

## Git et workspace
Le workspace peut contenir des changements utilisateur.

Toujours lire avant modification, préserver les changements non liés, travailler avec les changements déjà présents et limiter le patch au sujet demandé.

Ne jamais revert du code utilisateur non concerné, utiliser une commande destructive sans demande explicite, mélanger plusieurs sujets indépendants ou créer un commit sans demande. Vérifier l’impact avant toute opération Git potentiellement destructive.

---

## Migration et remplacement
Lorsqu’une implémentation est remplacée : migrer les usages concernés, supprimer l’ancien code devenu inutile dans le scope, éviter deux implémentations équivalentes permanentes et documenter une migration volontairement incomplète. Ne pas conserver une ancienne implémentation « au cas où » sans justification.

---

## Documentation
Mettre à jour la documentation uniquement si le changement modifie réellement architecture, convention, variable d’environnement, script, route publique importante, contrat API documenté, comportement public ou processus build/deploy. Pas de documentation supplémentaire pour un changement évident et local.

---

## Definition of Done
Avant de terminer :
- comportement demandé implémenté ;
- fichiers/patterns nécessaires inspectés ;
- pattern local respecté ;
- existant réutilisé lorsque pertinent ;
- scope maîtrisé ;
- TypeScript strict respecté ;
- pas de duplication inutile ni code mort introduit ;
- erreurs et états UI pertinents gérés ;
- i18n respecté si nécessaire ;
- vérifications pertinentes exécutées ou absence expliquée ;
- changements utilisateur non liés préservés.

---

## Réponse finale
Après modification de code, rester concis. Mentionner uniquement : fichiers créés/modifiés importants, résumé court de l’implémentation, vérifications effectuées et erreurs pertinentes restantes.

Ne pas répéter le prompt, détailler tout le raisonnement ou présenter comme vérifié ce qui ne l’est pas.
