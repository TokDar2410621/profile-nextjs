# 🧪 Projet Next.js - Test Open Graph

Ce projet démontre comment **Next.js gère les métadonnées Open Graph nativement** pour le partage sur les réseaux sociaux (WhatsApp, LinkedIn, Facebook, Twitter).

## ✨ Pourquoi Next.js?

### Avantages
- ✅ **Métadonnées Open Graph natives** - Pas besoin de Prerender.io ou Cloudflare Worker
- ✅ **SSR (Server-Side Rendering)** - Les bots lisent le HTML complet
- ✅ **0$ par mois** - Hébergement gratuit sur Vercel (plan Hobby illimité)
- ✅ **Pas de configuration complexe** - Juste du code TypeScript
- ✅ **Performance optimale** - Build statique + ISR (Incremental Static Regeneration)

### Comparaison avec Lovable + Cloudflare + Prerender.io
| Feature | Lovable + Cloudflare | Next.js + Vercel |
|---------|---------------------|------------------|
| Coût mensuel | ~20-50$/mois | **0$/mois** |
| Configuration | Complexe (Worker + Prerender) | Simple (code natif) |
| Open Graph | Via Prerender.io | **Natif** |
| Maintenance | 2 services externes | Tout inclus |
| SEO | Bon | **Excellent** |

## 🚀 Installation et Test

### 1. Copier les images hybrid

Copie manuellement ces 3 fichiers depuis ton projet actuel:

```
profile-sparkle-magic/public/blog-images/
├── typescript-pour-debutants-hybrid.png
├── pourquoi-il-est-necessaire-de-savoir-utiliser-l-ia-hybrid.png
└── mise-en-place-d-un-ci-cd-avec-github-actions-hybrid.png
```

Vers:
```
profile-nextjs/public/blog-images/
```

### 2. Lancer le serveur de développement

```bash
npm run dev
```

Ouvre http://localhost:3000

### 3. Tester les pages

- **Accueil**: http://localhost:3000
- **Liste du blog**: http://localhost:3000/blog
- **Article TypeScript**: http://localhost:3000/blog/typescript-pour-debutants
- **Article IA**: http://localhost:3000/blog/pourquoi-il-est-necessaire-de-savoir-utiliser-l-ia
- **Article CI/CD**: http://localhost:3000/blog/mise-en-place-d-un-ci-cd-avec-github-actions

### 4. Tester les métadonnées Open Graph

Une fois déployé sur Vercel (gratuit), teste avec:

**Facebook Sharing Debugger:**
https://developers.facebook.com/tools/debug/

**LinkedIn Post Inspector:**
https://www.linkedin.com/post-inspector/

**Twitter Card Validator:**
https://cards-dev.twitter.com/validator

## 📁 Structure du Projet

```
profile-nextjs/
├── app/
│   ├── page.tsx                    # Page d'accueil
│   ├── blog/
│   │   ├── page.tsx                # Liste des articles
│   │   └── [slug]/
│   │       └── page.tsx            # Article individuel (avec Open Graph natif!)
├── data/
│   └── blog-posts.ts               # Données des articles
├── types/
│   └── blog.ts                     # Types TypeScript
└── public/
    └── blog-images/                # Images hybrides
```

## 🔑 Code Clé - Métadonnées Open Graph

Regarde le fichier **`app/blog/[slug]/page.tsx`** lignes 14-48:

```typescript
// ✅ Génération des métadonnées Open Graph - NATIF Next.js!
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  return {
    title: `${post.title} | Tokam Darius`,
    description: post.excerpt,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      url: articleUrl,
      images: [{
        url: imageUrl,
        width: 1024,
        height: 1024,
        alt: post.title,
      }],
      // ... etc
    },
    twitter: {
      card: "summary_large_image",
      // ... etc
    },
  };
}
```

**C'est tout!** Next.js génère automatiquement le HTML avec les bonnes balises `<meta>` pour les bots.

## 📦 Déploiement sur Vercel (GRATUIT)

### Option 1: Depuis GitHub

1. Push ce projet sur GitHub
2. Va sur https://vercel.com
3. Clique "Import Project"
4. Sélectionne ton repo
5. Clique "Deploy"

**Gratuit pour toujours!** (Plan Hobby)

### Option 2: En ligne de commande

```bash
npm install -g vercel
vercel login
vercel
```

## 🎯 Prochaines Étapes

Si tu décides de migrer ton vrai projet:

1. **Copier tout le contenu de `blog-posts.ts`** avec tes 9 articles
2. **Copier toutes les images hybrid** (9 images)
3. **Adapter ton système de génération d'articles** (Claude + Gemini + Canvas)
4. **Configurer GitHub Actions** pour l'automatisation
5. **Ajouter ton design actuel** (Header, Footer, styles)

**Temps estimé**: 4-6 heures pour une migration complète

## 🆚 Décision

**Garde Lovable si:**
- Tu veux rester sur Lovable
- Tu es prêt à payer 20-50$/mois
- Tu veux une solution rapide maintenant (avec Cloudflare Worker)

**Migre vers Next.js si:**
- Tu veux 0$/mois de coût
- Tu veux les métadonnées Open Graph natives
- Tu veux un meilleur SEO à long terme
- Tu développes activement le blog

---

**Questions?** Teste le projet et dis-moi ce que tu en penses!
