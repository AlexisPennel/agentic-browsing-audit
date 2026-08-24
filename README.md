# agentic-browsing-audit

Skill [Claude Code](https://docs.claude.com/en/docs/claude-code) qui audite et complète un projet web pour le scoring **Agentic Browsing** de Lighthouse (Chrome) : `llms.txt`, WebMCP, noms accessibles pour agents, stabilité de layout (CLS).

Les navigateurs pilotés par IA (Chrome inclus) commencent à naviguer et remplir des formulaires pour l'internaute — un site qui ne s'y prête pas perd cette audience avant même qu'elle arrive.

## Installation

Copier le dossier dans `.claude/skills/` (projet) ou `~/.claude/skills/` (global) :

```bash
git clone https://github.com/AlexisPennel/agentic-browsing-audit.git ~/.claude/skills/agentic-browsing-audit
```

## Utilisation

Dans Claude Code, sur un projet Astro ou Next.js :

```
/agentic-browsing-audit
```

Ou en langage naturel : "prépare le site pour le score agentic browsing de Lighthouse".

## Ce que fait le skill

1. Repère le contexte du projet (stack, docs de marque/SEO existantes)
2. Scanne l'existant (`scripts/scan.mjs`) : `llms.txt` manquant, images sans dimensions, formulaires sans attributs WebMCP, boutons icône sans label, H1 multiples
3. Génère `public/llms.txt` à partir de la documentation du projet (pose des questions plutôt que d'inventer si l'info manque)
4. Corrige l'accessibilité pour agents et les sources de CLS
5. Propose (sans l'imposer) des attributs WebMCP déclaratifs sur les formulaires candidats
6. Revérifie via un second scan

Référence Lighthouse : https://developer.chrome.com/docs/lighthouse/agentic-browsing/scoring

## Structure

```
SKILL.md                        — instructions du skill
scripts/scan.mjs                — scanner heuristique
references/llms-txt.md          — format llms.txt
references/webmcp.md            — attributs WebMCP, API impérative
references/accessibility-cls.md — checklist accessible name / CLS
```

---

Fait par [Alexis Pennel](https://github.com/AlexisPennel), développeur web freelance.
