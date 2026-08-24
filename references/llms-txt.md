# llms.txt — format et génération

Spec: https://llmstxt.org (v2). Fichier Markdown à la racine publique (`public/llms.txt` en Astro → servi à `/llms.txt`).

## Structure obligatoire

```markdown
# Nom du site / de la marque

> Résumé en une phrase (ce que fait le site, pour qui).

Paragraphe(s) de contexte optionnels : positionnement, offre, zone géographique.
Pas de sous-titres dans cette section.

## Pages principales

- [Accueil](https://domaine.fr/): résumé court
- [Prestations](https://domaine.fr/prestations/): résumé court
- [Contact](https://domaine.fr/contact/): résumé court

## Optional

- [Mentions légales](https://domaine.fr/mentions-legales/): à ignorer si contexte limité
```

Règles :
- H1 = nom (obligatoire, un seul)
- blockquote juste après H1 = résumé une phrase (obligatoire)
- sections `##` = listes de liens `[Nom](URL): description`
- section `## Optional` = entrées que l'agent peut ignorer si besoin de réduire le contexte
- pas de HTML, pas de JS — Markdown pur

## Sources à utiliser dans ce projet

Avant de rédiger, lire dans l'ordre :
1. `docs/brand.md` — positionnement, ton, offres (contexte de marque du site)
2. `docs/seo.md` — architecture de pages, mots-clés cibles, mapping metadata
3. `src/pages/*.astro` — liste réelle des routes publiées (titres/descriptions déjà écrits)

Ne jamais inventer d'offres ou de chiffres absents de ces sources. Si une info manque (résumé une phrase, liste des pages à inclure, ton), la demander à l'utilisateur via questionnaire plutôt que de deviner.

## Génération

Écrire `public/llms.txt` avec une entrée par page indexable (exclure mentions légales, CGV en section `## Optional`). URLs absolues avec le domaine de prod.
