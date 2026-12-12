# agentic-testing-with-e2e

> Agentic end-to-end testing with [e2e](https://github.com/e2e-inc/e2e), demonstrated on [SauceDemo](https://www.saucedemo.com).

**Statut : en cours de construction.** Le test de login passe, avec rejeu depuis le cache.

## Objectif

Explorer une approche hybride du test end-to-end :

- **des actions en langage naturel**, réalisées par un agent IA ;
- **des assertions déterministes**, pour les vérifications exactes ;
- **un cache de rejeu**, pour limiter les appels au modèle.

## Stack

| Élément | Choix |
| --- | --- |
| Framework | e2e v0.26.1 (moteur web, Playwright) |
| Langage | TypeScript |
| Modèle | Gemini `gemini-3.5-flash-lite` |
| Application testée | SauceDemo |
| CI | GitHub Actions (prévue) |

## Installation

Prérequis : Node.js 24.8 ou plus (ou 22.22.3+ en branche 22), Git et une clé Gemini ([Google AI Studio](https://aistudio.google.com/apikey)).

```bash
git clone https://github.com/VOTRE_COMPTE/agentic-testing-with-e2e.git
cd agentic-testing-with-e2e
npm install
npx @e2e-dev/web install chromium
```

Créer un fichier `.env` à la racine :

```text
GEMINI_API_KEY=votre_cle
```

Ce fichier est ignoré par Git.

## Lancer les tests

```bash
npx tsc        # vérification des types
npx e2e run    # exécution des tests
```

## Structure

```text
.
├── e2e.config.ts    # modèle, navigateur, application testée
├── tests/           # scénarios de test
├── tsconfig.json    # configuration TypeScript
└── package.json
```

## Scénarios prévus

- [x] Login avec `standard_user`
- [ ] Parcours d'achat : tri par prix, 2 produits, checkout, total extrait et vérifié
- [ ] Erreur de connexion avec `locked_out_user`
- [ ] Exploration autonome avec `problem_user`
- [ ] CI GitHub Actions avec `--strict-cache`

## Architecture hybride

| Primitive | Usage | Appel au modèle |
| --- | --- | --- |
| `agent.act` | Réaliser une action | Au premier passage, puis rejeu depuis le cache |
| `agent.assert` | Vérification sémantique | À chaque exécution |
| `agent.extract` | Lire une donnée | À chaque exécution |
| `expect` | Vérification exacte | Aucun |

## Cold Run vs Warm Run

Test de login (`tests/01-login.e2e.ts`), une exécution de chaque, en local sous Windows.

| Mesure | Cold Run | Warm Run |
| --- | --- | --- |
| Durée totale | 14,97 s | 9,92 s |
| Durée du test | 11,41 s | 1,88 s |
| Étape `agent.act` | 4,03 s | 620 ms |
| Appels au modèle | 2 | 0 |
| Tokens | 15,5 k | 0 |
| Cache | 1 missed | 1 replayed |

Avec le cache, le test lui-même est environ 6 fois plus rapide. La durée totale, qui inclut le démarrage, varie davantage d'une exécution à l'autre.

## Gestion des secrets

Le mot de passe est déclaré dans `secrets` (`e2e.config.ts`) et transmis à l'agent avec `secrets.get()`. Il est masqué dans les requêtes au modèle et dans les rapports. Ici, il s'agit du mot de passe public de démonstration de SauceDemo.


**Imen Rachdi**, QA Automation Engineer