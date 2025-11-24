import { BlogPost } from "@/types/blog";

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "TypeScript pour débutants",
    slug: "typescript-pour-debutants",
    excerpt: "Salut ! Quand j'ai commencé mes études en informatique au Cégep de Jonquière, JavaScript était mon langage de prédilection pour le développement frontend. Mais rapidement, en travaillant sur des projets de plus en plus complexes avec React, j'ai découvert TypeScript.",
    content: `# TypeScript pour débutants

## Pourquoi j'ai adopté TypeScript dans mes projets

Salut ! Quand j'ai commencé mes études en informatique au Cégep de Jonquière, JavaScript était mon langage de prédilection pour le développement frontend. Mais rapidement, en travaillant sur des projets de plus en plus complexes avec React, j'ai découvert TypeScript - et ça a complètement transformé ma façon de coder.

TypeScript, c'est essentiellement JavaScript avec des superpouvoir. Imagine pouvoir détecter tes erreurs avant même d'exécuter ton code, avoir une autocomplétion intelligente, et rendre ton code plus lisible et maintenable.`,
    author: "Tokam Darius",
    publishedAt: "2025-01-20",
    tags: ["TypeScript", "JavaScript", "Développement Web"],
    category: "Développement Web",
    readingTime: 8,
    featured: true,
    coverImage: "/blog-images/typescript-pour-debutants-hybrid.png"
  },
  {
    id: "2",
    title: "Pourquoi il est nécessaire de savoir utiliser l'IA",
    slug: "pourquoi-il-est-necessaire-de-savoir-utiliser-l-ia",
    excerpt: "L'intelligence artificielle transforme le développement logiciel. Découvrez pourquoi maîtriser l'IA est devenu essentiel pour les développeurs modernes.",
    content: `# Pourquoi il est nécessaire de savoir utiliser l'IA

L'intelligence artificielle n'est plus une technologie du futur - c'est notre présent. En tant que développeur, maîtriser l'IA est devenu aussi essentiel que connaître Git ou savoir déboguer du code.

## L'IA comme assistant de développement

Les outils comme GitHub Copilot, Claude, et ChatGPT ont révolutionné notre façon de coder. Ils nous aident à écrire du code plus rapidement, à comprendre des concepts complexes, et à résoudre des problèmes plus efficacement.`,
    author: "Tokam Darius",
    publishedAt: "2025-01-22",
    tags: ["IA", "Intelligence Artificielle", "Productivité"],
    category: "Intelligence Artificielle",
    readingTime: 6,
    featured: true,
    coverImage: "/blog-images/pourquoi-il-est-necessaire-de-savoir-utiliser-l-ia-hybrid.png"
  },
  {
    id: "3",
    title: "Mise en place d'un CI/CD avec GitHub Actions",
    slug: "mise-en-place-d-un-ci-cd-avec-github-actions",
    excerpt: "Apprenez à automatiser vos déploiements avec GitHub Actions. Guide pratique pour mettre en place un pipeline CI/CD moderne et efficace.",
    content: `# Mise en place d'un CI/CD avec GitHub Actions

## Introduction au CI/CD

Le CI/CD (Continuous Integration / Continuous Deployment) est une pratique essentielle du développement moderne. GitHub Actions rend cette mise en place simple et accessible.

## Créer votre premier workflow

Un workflow GitHub Actions est défini dans un fichier YAML. Voici comment commencer.`,
    author: "Tokam Darius",
    publishedAt: "2025-01-23",
    tags: ["CI/CD", "GitHub Actions", "DevOps"],
    category: "Tutoriels",
    readingTime: 10,
    featured: false,
    coverImage: "/blog-images/mise-en-place-d-un-ci-cd-avec-github-actions-hybrid.png"
  }
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find(post => post.slug === slug);
}

export function getAllPosts(): BlogPost[] {
  return blogPosts.sort((a, b) =>
    new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}
