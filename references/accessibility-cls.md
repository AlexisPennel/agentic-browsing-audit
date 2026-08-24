# Accessibilité pour agents + stabilité de mise en page

Lighthouse agentic browsing réutilise l'arbre d'accessibilité (c'est ce qu'un agent "voit") + CLS (stabilité pendant l'interaction).

## Accessible name (obligatoire sur tout élément interactif)

- boutons icône-only → `aria-label="Action précise"` (jamais "cliquez ici" / "en savoir plus" seul)
- liens → texte de lien explicite ou `aria-label` si icône seule
- champs de formulaire → `<label for>` associé, ou `aria-label`
- images informatives → `alt` descriptif ; images décoratives → `alt=""`
- composants custom (menu, accordéon, modale) → `role` correct + `aria-expanded`/`aria-selected` à jour

## Tree integrity

- pas de rôle ARIA orphelin (ex: `role="listitem"` hors `role="list"`)
- pas de contenu interactif caché avec `display:none`/`visibility:hidden` mais toujours focusable (tabindex qui traîne)
- hiérarchie de titres cohérente (un seul `<h1>`, pas de saut de niveau)

## Visibility

- contenu injecté dynamiquement (modales, toasts) doit apparaître dans l'arbre d'accessibilité au moment où il devient visible visuellement (pas de `display:none` sans le retirer aussi du DOM logique)

## CLS — causes fréquentes sur ce type de projet

- `<img>` sans `width`/`height` (ou `aspect-ratio` CSS) → réserver l'espace avant chargement. En Astro préférer `<Image>` de `astro:assets` qui infère les dimensions automatiquement.
- fonts custom sans `font-display: swap` + fallback de taille proche → shift au chargement
- contenu injecté au-dessus du fold après hydratation (bannières, widgets tiers) sans hauteur réservée
- animations d'entrée (Framer Motion / GSAP) qui modifient `height`/`margin` au lieu de `transform`/`opacity`

## Vérification manuelle

Le check WebMCP + accessibilité agentique n'est pas 100% scriptable hors DevTools (CDP `WebMCP` domain, Chrome 150+). Le script `scripts/scan.mjs` de ce skill ne fait qu'une passe heuristique de repérage — la vérification finale se fait via Lighthouse dans Chrome DevTools (panneau "Agentic browsing", nécessite Chrome 150+) ou `lighthouse <url> --only-categories=agentic-browsing` si supporté par la CLI installée.
