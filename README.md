# agentic-testing-with-e2e

[![E2E tests](https://github.com/Rachdi-imen/agentic-testing-with-e2e/actions/workflows/e2e.yml/badge.svg)](https://github.com/Rachdi-imen/agentic-testing-with-e2e/actions/workflows/e2e.yml)

> Agentic end-to-end testing with [e2e](https://github.com/e2e-inc/e2e) on [SauceDemo](https://www.saucedemo.com): AI steps, exact assertions and replay cache.

Projet de démonstration : tester une boutique en ligne avec un agent IA, puis vérifier ses résultats en tant que QA.

## Stack

| Élément | Choix |
| --- | --- |
| Framework | e2e v0.26.1 (moteur web, Playwright) |
| Langage | TypeScript |
| Modèle | Gemini `gemini-3.5-flash-lite` (offre gratuite) |
| CI | GitHub Actions |

## Tests

| Fichier | Vérifie | Dans la CI |
| --- | --- | --- |
| `tests/checkout/checkout-successful-order.e2e.ts` | Une commande complète, avec contrôle du total | Oui |
| `tests/auth/login-locked-user.e2e.ts` | Le message d'erreur d'un compte bloqué | Non |
| `tests/bugs/products-wrong-images.e2e.ts` | Des images différentes par produit (échoue : bug connu) | Non |

## Installation

Prérequis : Node.js 24.8+ (ou 22.22.3+ en branche 22), Git et une clé Gemini ([Google AI Studio](https://aistudio.google.com/apikey)).

```bash
git clone https://github.com/Rachdi-imen/agentic-testing-with-e2e   
cd agentic-testing-with-e2e
npm install
npx @e2e-dev/web install chromium
```

Créer un fichier `.env` à la racine (ignoré par Git) :

```text
GEMINI_API_KEY=votre_cle
```

## Commandes

```bash
npx tsc                        # vérifier les types
npx e2e run tests/checkout     # lancer le checkout
npx e2e run tests/auth         # lancer le test du compte bloqué
```

Le rapport HTML est généré dans `.e2e/report.html`.

## Architecture hybride

| Primitive | Usage | Appel au modèle |
| --- | --- | --- |
| `agent.act` | Réaliser une action | Au premier passage, puis rejeu depuis le cache |
| `agent.assert` | Vérification en langage naturel | À chaque exécution |
| `agent.extract` | Lire une donnée | À chaque exécution |
| `expect` | Vérification exacte | Aucun |

Le mot de passe est déclaré dans `secrets` et transmis avec `secrets.get()`, ce qui le masque pour le modèle et dans les rapports.

## Résultats du cache (checkout)

| Mesure | Avant cache* | Avec cache |
| --- | --- | --- |
| Durée du test | 19,86 s | 6,43 s |
| Appels au modèle | 10 | 2 |
| Tokens | 71,4 k | 2,9 k |

\* L'étape de connexion était déjà en cache. Une exécution de chaque, en local sous Windows.

## Exploration avec `problem_user`

```bash
npx e2e explore "Log in as problem_user with password secret_sauce and find bugs on the products page" --max-steps 5
```

En 90 secondes (25 appels, 223,5 k tokens), l'agent a signalé 3 anomalies, confirmées ensuite à la main :

1. L'ajout au panier ne fonctionne pas correctement.
2. Le formulaire de checkout ne se remplit pas correctement.
3. Le tri des produits ne fonctionne pas.

Il n'a pas signalé que **tous les produits affichent la même image**. Un test ciblé avec `vision: true` l'a détecté :

![Le test visuel échoue : tous les produits ont la même image](docs/visual-bug.png)

**Ce que j'en retiens :** l'agent accélère l'exploration, mais il ne remplace pas la vérification par un QA.

## CI

À chaque push sur `main`, GitHub Actions lance le test de checkout avec `--strict-cache` : les actions `agent.act` sont rejouées sans appel au modèle. `agent.extract` et `agent.assert` l'appellent toujours, d'où le secret `GEMINI_API_KEY`.



**Imen Rachdi**, QA Automation Engineer