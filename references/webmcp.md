# WebMCP — outils machine-actionnables

⚠️ Expérimental : Chrome 150+, nécessite inscription à l'origin trial. Ne pas bloquer une livraison client sur ça — proposer en amélioration optionnelle, jamais en prérequis.

## API déclarative (préférée pour formulaires simples)

Transforme un `<form>` HTML existant en outil WebMCP via attributs, sans JS.

```html
<form toolname="envoyerDemandeContact" tooldescription="Envoie une demande de contact au studio Alexis Pennel.">
  <input
    name="email"
    type="email"
    required
    toolparamdescription="Adresse email du client pour le recontacter"
  />
  <textarea
    name="message"
    required
    toolparamdescription="Message décrivant le besoin du client"
  ></textarea>
</form>
```

- `toolname` : identifiant camelCase de l'outil, unique dans la page
- `tooldescription` : ce que fait l'action, à l'impératif, orienté agent
- `toolparamdescription` (par champ) : mappe la description dans le JSON Schema généré automatiquement à partir des champs du form
- le navigateur met le form au focus et le pré-remplit quand un agent appelle l'outil ; le form reste visible à l'utilisateur (pas d'action invisible)

## API impérative (JS, cas complexes)

Pour logique custom hors formulaire natif (ex: actions SPA, filtres, panier). Référence : `navigator.modelContext` (nom d'API en évolution — vérifier la doc Chrome à jour avant implémentation, ne pas coder en aveugle depuis ce fichier).

## Ce qu'audite Lighthouse

- **Registered WebMCP tools** — présence d'outils enregistrés (déclaratifs ou impératifs)
- **Forms missing declarative WebMCP** — formulaires candidats (contact, recherche, inscription) sans `toolname`/`tooldescription`
- **WebMCP schema validity** — schema JSON généré valide (noms de champs cohérents, pas de collision `toolname`)

## Dans ce projet

Formulaires candidats typiques : formulaire de contact (`ContactSection.astro`). Ne pas ajouter ces attributs sans confirmation utilisateur — feature expérimentale, impact visuel nul mais à valider avant mise en prod client.
