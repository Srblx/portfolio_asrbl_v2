# Vérifications du 21 décembre 2026

Le projet a été compilé et contrôlé avec TypeScript, Vite et ESLint. Les parcours ci-dessous ont été exécutés en local sous Chromium 158 en mode sans interface graphique.

| Contrôle | Constat |
| --- | --- |
| Mise en page | Aucun débordement horizontal constaté pour 320, 390, 768, 901, 1 024 et 1 440 px de largeur. |
| Accessibilité | Aucun problème remonté par axe-core sur les vues testées de la page en clair, en sombre et avec DIAG ouvert. |
| Navigation au clavier | Lien d’évitement, Ctrl K, flèches, Entrée, recherche sans accent, focus dans la fiche et retour du focus après Échap testés. Les quatre fiches ont été ouvertes à 320 px de large. |
| Copie | L’adresse a été relue dans le presse-papiers après activation de la commande de copie. |
| Diagnostic | Activation par la signature et par la palette, balayage en mouvement, quadrillage, grille de douze colonnes, inspection d’Oréus, décalage provoqué pour le test et persistance du mode économie. |
| Projets | Chaque ligne affiche son aperçu au focus clavier et ouvre la bonne fiche. Le survol a aussi été vérifié sur ordinateur. |
| Parcours | Les postes de Tech Lead et Product Manager chez Dev-id apparaissent en parallèle depuis 2026. Vérification du changement de langue vers l’anglais. |
| Animations | Aucun mouvement CSS détecté en mode économie. Titres visibles après blocage du fichier optionnel des animations. |
| Passage au site automobile | Transition et URL de destination vérifiées avec interception locale de la requête externe. Aucun changement sur le premier site. |
| Référencement | Balise canonique, Schema.org, sitemap XML, robots.txt et liens des visuels vérifiés pour l’origine professionnelle et un domaine d’essai. Le serveur de prévisualisation renvoie HTTP 404 avec le contenu personnalisé pour une route inconnue. |

Les trois rapports Lighthouse du build local sont conservés dans public/audit. Les scores mobiles de performance ont varié de 73 à 82 sur 100. Le passage médian a obtenu 74 en performance et 100 dans chacune des trois autres catégories. Lors de ce passage, le LCP était de 0,8 s, le temps de blocage total de 1 530 ms et le CLS de 0. Lighthouse a signalé une lenteur du processeur de test. Vérifier le temps de blocage après déploiement sur un téléphone physique.

Les contrôles ne couvrent pas Safari, Firefox, les appareils physiques ni l’utilisation d’un lecteur d’écran. L’hébergement, le cache public et le DNS devront être contrôlés sur le domaine de production après mise en ligne.
