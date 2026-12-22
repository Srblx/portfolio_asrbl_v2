# ASRBL · Portfolio professionnel

Projet React 19, TypeScript, Vite et MUI. Le site professionnel utilise par défaut https://portfolioasrbl.vercel.app/. L’expérience automobile reste un site distinct à l’adresse https://asrbl.vercel.app/.

## Développement

La version livrée a été testée avec Node.js 24 et pnpm 11. Depuis le répertoire contenant package.json, exécuter les commandes suivantes.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Pour tester la production, arrêter le serveur de développement et exécuter ces commandes.

```sh
pnpm lint
pnpm build
pnpm preview --host 127.0.0.1 --port 4173
```

Ouvrir http://127.0.0.1:4173/ via le serveur HTTP. Le dossier dist contient les fichiers statiques. Le double-clic sur index.html ne charge pas les modules ES ni les chemins absolus.

## Déploiement et domaine

Utiliser le projet Vercel du site professionnel avec la commande de build `pnpm build` et le répertoire de sortie `dist`. La configuration fournie contient les en-têtes HTTP. Conserver la page 404 native sans réécriture systématique vers la page d’accueil.

Pour un domaine personnalisé, ajouter au projet un domaine que tu contrôles et appliquer les enregistrements indiqués par ton hébergeur chez ton gestionnaire DNS. Définir la variable de build SITE_URL avec l’origine HTTPS, sans chemin. Exemple de simulation locale sous macOS ou Linux avec un domaine réservé aux exemples.

```sh
SITE_URL=https://portfolio.example.org pnpm build
```

La commande met à jour la balise canonique, les liens des images sociales, les données Schema.org, le sitemap, robots.txt et le lien PageSpeed dans dist. Elle conserve le lien automobile. Relancer le déploiement après le changement de domaine, vérifier HTTPS, les redirections vers le domaine principal, /robots.txt, /sitemap.xml et une URL inexistante. La variable seule ne crée aucune entrée DNS.

## Contenu et identité

- Les contenus FR et EN sont dans `src/config/portfolio.ts` et `src/config/portfolio.en.ts`. Les autres libellés de navigation sont dans `src/i18n.tsx`. Pour changer le rôle, modifier également le titre du composant Hero, les métadonnées de `index.html` et les images de partage.
- Les postes Tech Lead et Product Manager chez Dev-id démarrent tous les deux en 2026. Le titre principal du site professionnel reprend ces deux fonctions. Le site automobile reste indépendant de ce dépôt.
- Le logo interactif de la première section est construit en SVG dans `src/components/Signature.tsx`. Le style et le mouvement des deux barres sont dans `src/components/signature.css`.
- La section Projets associe une liste de quatre projets à un aperçu. Sur ordinateur, le survol et le focus clavier choisissent la capture affichée. Un clic ou la touche Entrée ouvre l’étude de cas. Sur mobile, l’aperçu apparaît dans la fiche. Les captures WebP viennent de `src/assets/projects`, où sont aussi conservés les PNG d’origine. La capture ASRBL montre le showroom historique avec la GT-R. Le schéma du bot illustre son fonctionnement.
- Les cartes sociales sont dans `public/social`. Les couleurs et typographies sont définies dans `src/theme.ts` et `src/uiStyles.ts`. Les règles de mouvement et de focus se trouvent aussi dans `src/interactions.css`.

## Commandes et diagnostic

⌘ K ou Ctrl K ouvre la recherche. Les flèches changent la sélection, Entrée valide et Échap ferme. La recherche ignore les accents. La première tabulation fait apparaître un lien d’évitement. La copie de l’adresse utilise le presse-papiers en contexte sécurisé et affiche l’adresse sélectionnable si le navigateur refuse l’écriture.

Le bouton DIAG et la signature ASRBL de la première section activent le quadrillage de 48 px, le balayage, les repères d’angle et la progression. Le volet « Mesures et outils » donne accès au détail des mesures et aux commandes. « Quadrillage » masque le scan et ses repères indépendamment de la grille de douze colonnes. « Réduire » laisse les outils actifs. Échap ferme le diagnostic. Les préférences d’économie et d’animation sont mémorisées. Le réglage système de réduction des mouvements reste prioritaire. L’économie d’énergie coupe les animations, le flou d’arrière-plan et l’échantillonnage des FPS, puis espace les actualisations.

- Les FPS estiment la fréquence des rappels requestAnimationFrame de cet onglet. Le relevé s’arrête si l’onglet est masqué.
- Les Core Web Vitals viennent de web-vitals pour la visite courante. L’INP nécessite une interaction compatible. Un tiret indique une valeur en attente ou absente.
- Les poids des images et du JavaScript additionnent les tailles encodées accessibles dans Resource Timing, y compris les ressources en cache, sans en-têtes HTTP. Le transfert réseau est calculé séparément, document initial inclus. Ils varient selon le serveur et les ressources déjà chargées.
- La grille de douze colonnes suit la largeur utile. L’inspecteur reconnaît les principaux blocs et contrôles au survol et au focus clavier. Le mode Décalages affiche brièvement les anciens rectangles en orange et les nouveaux en vert, si le navigateur les fournit. Un déplacement après interaction peut être exclu du CLS.
- Le certificat Meexr du 14 septembre 2026 concerne la version précédente. Refaire la mesure sur la version déployée avant de modifier les données du pied de page et du panneau.

## Reproduire le rapport Lighthouse

Le lien Lighthouse ouvre PageSpeed Insights pour tester le site public. Les rapports locaux sont enregistrés dans `audit/`, hors du site déployé. La synthèse reprend le passage médian en performance sur le serveur de prévisualisation local. Ces résultats ne prédisent pas le score public.

Avec le serveur de prévisualisation ouvert et Chrome ou Chromium installé, lancer dans un autre terminal depuis le projet les commandes ci-dessous. Le script de synthèse reprend les valeurs et réglages du JSON. Vérifier ce fichier avant de le publier, surtout pour un test sur une URL privée.

```sh
for n in 1 2 3
do
  pnpm dlx lighthouse@13.9.1 http://127.0.0.1:4173/ --chrome-flags="--headless" --only-categories=performance,accessibility,best-practices,seo --output=json --output-path=../run-$n.json
done
node scripts/audit.mjs ../run-1.json ../run-2.json ../run-3.json
pnpm build
```
