---
name: agentic-browsing-audit
description: Audite et complète un projet web pour le scoring "Agentic Browsing" de Lighthouse (Chrome) — llms.txt, WebMCP, accessible names pour agents, stabilité de layout (CLS). Utiliser quand l'utilisateur demande de préparer/optimiser le site pour la navigation agentique, le score Lighthouse "agentic browsing", llms.txt, ou WebMCP.
---

# Agentic Browsing Audit

Prépare un projet pour le scoring Lighthouse "agentic browsing" (https://developer.chrome.com/docs/lighthouse/agentic-browsing/scoring). Ce n'est pas un score 0-100 mais un ratio de checks passés : Registered WebMCP tools, Forms missing declarative WebMCP, WebMCP schema validity, llms.txt, Accessibility for agents, Layout stability (CLS).

## Workflow

### 1. Repérer le contexte projet
- Confirmer stack (Astro ou Next.js — voir CLAUDE.md du projet)
- Lire `docs/brand.md` et `docs/seo.md` s'ils existent (positionnement, offres, pages, mots-clés)
- Repérer le domaine de prod (fichier `astro.config.mjs`/`next.config.js`, ou demander)

### 2. Scanner l'existant
Lancer le scanner heuristique :
```bash
node "<chemin-du-skill>/scripts/scan.mjs" <racine-du-projet>
```
Sort un JSON avec : `llmsTxt` (found/missing), `imagesNoDimensions`, `formsWithoutToolAttrs`, `iconOnlyButtonsNoLabel`, `multipleH1`. C'est un repérage, pas un verdict — vérifier chaque item avant correction (faux positifs possibles sur composants type `<Image>` d'astro:assets).

### 3. llms.txt (obligatoire — check simple pass/fail)
Si `llmsTxt: "missing"` : lire `references/llms-txt.md` pour le format exact, puis rédiger `public/llms.txt` à partir de `docs/brand.md`/`docs/seo.md`. Si le résumé une phrase, le positionnement ou la liste de pages à inclure ne sont pas clairement déductibles des docs existantes, **poser un questionnaire** à l'utilisateur (voir `AskUserQuestion`) plutôt que d'inventer — ex : "résumé du site en une phrase", "pages à exclure (mentions légales → section Optional)", "domaine de prod si différent de celui détecté".

### 4. Accessibilité pour agents + CLS
Lire `references/accessibility-cls.md`. Pour chaque item du scan :
- `imagesNoDimensions` → ajouter `width`/`height`, ou migrer vers `<Image>` d'`astro:assets` si Astro
- `iconOnlyButtonsNoLabel` → ajouter `aria-label` ; si le libellé exact n'est pas évident depuis le contexte (icône ambiguë), demander à l'utilisateur plutôt que deviner
- `multipleH1` → corriger la hiérarchie de titres
- Vérifier aussi manuellement : labels de formulaire (`<label for>`), `aria-expanded` sur menus/accordéons, `font-display: swap` sur fonts custom, animations Framer Motion/GSAP qui touchent `height`/`margin` au lieu de `transform`

### 5. WebMCP (optionnel — expérimental, ne jamais imposer)
Lire `references/webmcp.md`. Sur `formsWithoutToolAttrs`, proposer à l'utilisateur (ne pas appliquer sans accord) d'ajouter `toolname`/`tooldescription`/`toolparamdescription` aux formulaires candidats (contact, recherche, inscription). Rappeler : Chrome 150+, origin trial requis, aucun impact visuel/fonctionnel si non supporté par le navigateur.

### 6. Vérifier
- Relancer `scripts/scan.mjs` → confirmer que les items corrigés ont disparu
- Rappeler à l'utilisateur que le score final (WebMCP registration, schema validity, arbre d'accessibilité réel) ne se vérifie qu'via Chrome DevTools (panneau Lighthouse "Agentic browsing", Chrome 150+) — le scan de ce skill est un pré-check, pas le score officiel
- Commit séparé si le projet suit des commits conventionnels (`feat(seo): add llms.txt and agentic browsing readiness`)

## Références
- `references/llms-txt.md` — format llms.txt + sources à utiliser dans ce projet
- `references/webmcp.md` — attributs déclaratifs, API impérative, ce qu'audite Lighthouse
- `references/accessibility-cls.md` — checklist accessible name / tree integrity / CLS
