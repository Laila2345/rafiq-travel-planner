# Rafiq : planificateur de voyage pour les supporters au Maroc

[![CI](https://github.com/Laila2345/rafiq-travel-planner/actions/workflows/ci.yml/badge.svg)](https://github.com/Laila2345/rafiq-travel-planner/actions/workflows/ci.yml)

Rafiq aide les supporters qui viennent au Maroc pour un tournoi de football à organiser leur séjour autour des matchs qu'ils veulent voir : transport entre les villes hôtes, hôtels, restaurants, visites et budget.

Le projet est né lors de l'**Oracle Hackathon CAN 2025**, réalisé en équipe et présenté devant un jury.

![Architecture](assets/image.png)

## Fonctionnalités

- **Parcours en 5 étapes** : profil du voyage (seul, couple, famille, amis), services souhaités, choix des matchs, plan de budget (minimum, standard, premium), puis plan de voyage.
- **Plan jour par jour** généré automatiquement : arrivée, trajets entre Casablanca, Rabat et Marrakech, hôtels, repas, visites et matchs, avec le coût de chaque étape.
- **Optimisation du budget** : si le plan dépasse le budget choisi, l'agent budget descend d'une gamme d'hôtel, puis remplace les visites payantes par des activités gratuites.
- **Assistant conversationnel** pour poser des questions sur le plan (budget, hôtels, horaires des matchs).
- **Mode démo** : si l'API n'est pas lancée, le site affiche un plan d'exemple et le signale clairement.

## Architecture

```
┌──────────────────────┐     POST /api/plan      ┌───────────────────────────────────────────┐
│  Front-end Next.js   │ ──────────────────────▶ │  API FastAPI (backend/)                   │
│  ou Oracle APEX      │ ◀────────────────────── │                                           │
└──────────────────────┘      plan JSON          │  Orchestrateur                            │
           │                                     │   ├─ Agent transport   ┐ exécutés         │
           ▼                                     │   ├─ Agent hôtels      │ en parallèle     │
┌──────────────────────┐                         │   ├─ Agent activités   ┘                  │
│  Oracle Database     │                         │   └─ Agent budget (ajuste le résultat)    │
│  (database/*.sql)    │                         │                                           │
└──────────────────────┘                         │  LLM Groq (optionnel) : résumé et chat   │
                                                 └───────────────────────────────────────────┘
```

| Composant | Rôle |
|---|---|
| **Orchestrateur** (`backend/app/orchestrator.py`) | Construit le squelette du séjour (une journée par date, ville du prochain match), lance les agents, assemble le plan. |
| **Agent transport** | Arrivée, trajets entre villes selon les modes choisis (train, bus, location de voiture), taxis locaux. |
| **Agent hôtels** | Un hôtel par ville et par séjour, selon la gamme de budget et le nombre de chambres. |
| **Agent activités** | Visites et repas autour des matchs, en respectant le nombre d'activités par jour. |
| **Agent budget** | Calcule le total (transport, hôtels, repas, visites, billets) et l'ajuste pour rester dans la limite. |
| **LLM Groq** | Rédige le résumé du plan et répond dans le chat. **Optionnel** : sans clé API, l'application fonctionne avec des réponses générées par règles. |

## Technologies

- **Front-end** : Next.js 15, React, TypeScript, Tailwind CSS, shadcn/ui
- **Backend** : Python, FastAPI, Pydantic, Groq (LLM, API compatible OpenAI), pytest
- **Base de données** : Oracle Database / Oracle APEX (`APEX_WEB_SERVICE` pour appeler l'API)
- **Déploiement** : Docker, Docker Compose

## Structure du dépôt

```
app/              Pages Next.js (accueil, connexion, étapes du parcours, résultats)
components/       Composants d'interface (shadcn/ui) et garde d'authentification
contexts/         État du voyage et authentification de démo
lib/api.ts        Client de l'API de planification
backend/          API FastAPI : orchestrateur, agents, tests
database/         Scripts Oracle : tables, données de démo, appel de l'API depuis APEX
Stepbystep.md     Guide de construction de l'application dans Oracle APEX
```

## Lancer le projet

### Avec Docker (le plus simple)

```bash
docker compose up --build
```

- Site : http://localhost:3000 (compte de démo : `RafiqTeam` / `RafiqTeam`)
- API : http://localhost:8000/docs (documentation interactive)

### Sans Docker

**API**

```bash
cd backend
python -m venv .venv && source .venv/bin/activate   # Windows : .venv\Scripts\activate
pip install -r requirements-dev.txt
cp .env.example .env        # ajouter une clé GROQ_API_KEY (optionnel)
uvicorn app.main:app --reload
pytest                      # lancer les tests
```

**Front-end**

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

### Base de données Oracle APEX

Dans **SQL Workshop → SQL Scripts**, exécuter dans l'ordre :

1. `database/01_schema.sql` : tables (utilisateurs, matchs, voyages, plans générés)
2. `database/02_seed_matches.sql` : matchs de démonstration
3. `database/03_planning_api.sql` : procédure `generate_trip_plan` qui appelle l'API et enregistre le plan

## API

| Méthode | Route | Description |
|---|---|---|
| GET | `/health` | État de l'API et mode du LLM (`groq` ou `rules-only`) |
| GET | `/api/matches` | Liste des matchs |
| POST | `/api/plan` | Génère un plan à partir des choix de l'utilisateur |
| POST | `/api/chat` | Répond à une question sur un plan |

## Limites connues

- Les matchs, prix d'hôtels, restaurants et activités sont des **données de démonstration** (prix indicatifs en USD), pas des données en temps réel.
- La connexion du site Next.js est un **compte de démo vérifié dans le navigateur**, pas un vrai système d'authentification.
- Les vols internationaux vers le Maroc ne sont pas inclus dans le budget.

## Historique du projet

- **Août 2025, Oracle Hackathon CAN 2025** : prototype réalisé en équipe (parcours utilisateur, interface, guide Oracle APEX) et présenté au jury.
- **Décembre 2026, version 2** : ajout de l'API de planification (orchestrateur et agents), branchement du site sur l'API, scripts Oracle, Docker et tests.

## Équipe

Projet réalisé en équipe lors de l'Oracle Hackathon CAN 2025 :

- **Zakaria El Alaoui** ([@elza02](https://github.com/elza02))
- **Laila Anflousse** ([@Laila2345](https://github.com/Laila2345))

Dépôt d'origine du prototype : [elza02/APEX_Hackathon_website](https://github.com/elza02/APEX_Hackathon_website)
