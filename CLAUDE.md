@AGENTS.md
# Instructions pour Claude Code

## Environnement de travail
- Travaille uniquement sur la branche locale courante
- Ne crée pas de worktrees
- Ne crée pas de nouvelles branches sauf si je le demande explicitement
- Tous les changements directement sur la branche actuelle

## Stack technique
- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- GSAP + ScrollTrigger

## Règles de développement
- Un seul fichier modifié à la fois, pas de changements massifs en une fois
- Toujours vérifier que le build ne casse pas après chaque modification
- Utilise `npm run dev` pour tester en local
- Pas de git commit automatique, je gère moi-même les commits

## Structure des fichiers
- Composants dans src/components/
- Pages dans src/app/
- Styles globaux dans src/app/globals.css

## Conventions de code
- Composants en PascalCase
- Fichiers en kebab-case
- Toujours typer correctement en TypeScript, pas de any
- Préférer les Server Components par défaut
- Client Components uniquement si nécessaire (animations GSAP, interactivité)

## Ce que tu ne dois pas faire
- Ne pas installer de dépendances sans me le dire d'abord
- Ne pas modifier tailwind.config.ts sans me prévenir
- Ne pas créer de worktrees
- Ne pas pusher sur le remote