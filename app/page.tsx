import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-6 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Tokam Darius
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8">
            Développeur Web | Étudiant en Informatique
          </p>
          <p className="text-lg text-gray-500 mb-12">
            Passionné par React, TypeScript, l'IA et l'automatisation.
            <br />
            Cégep de Jonquière, Québec 🇨🇦
          </p>

          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              href="/blog"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Voir le blog
            </Link>
            <Link
              href="https://tokamdarius.ca"
              target="_blank"
              className="bg-white border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-blue-50 transition-colors"
            >
              Site principal
            </Link>
          </div>

          {/* Info Box */}
          <div className="mt-20 bg-white rounded-lg shadow-lg p-8 text-left">
            <h2 className="text-2xl font-bold mb-4">✨ Projet de Test Next.js</h2>
            <p className="text-gray-700 mb-4">
              Ceci est un projet de <strong>test Next.js</strong> créé pour démontrer comment les métadonnées Open Graph fonctionnent <strong>nativement</strong> avec Next.js.
            </p>

            <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-4">
              <h3 className="font-semibold text-green-900 mb-2">✅ Avantages de cette solution:</h3>
              <ul className="list-disc list-inside text-green-800 space-y-1">
                <li><strong>Métadonnées Open Graph natives</strong> - Fonctionnent automatiquement!</li>
                <li><strong>SSR (Server-Side Rendering)</strong> - Les bots voient le HTML complet</li>
                <li><strong>Pas de Cloudflare Worker</strong> - Pas de configuration complexe</li>
                <li><strong>Pas de Prerender.io</strong> - Pas de coût mensuel (0$/mois)</li>
                <li><strong>Déploiement gratuit</strong> - Vercel offre un plan gratuit illimité</li>
              </ul>
            </div>

            <div className="bg-blue-50 border-l-4 border-blue-500 p-4">
              <h3 className="font-semibold text-blue-900 mb-2">🧪 Pour tester:</h3>
              <ol className="list-decimal list-inside text-blue-800 space-y-1">
                <li>Copie manuellement les 3 images hybrid dans <code className="bg-blue-100 px-1 rounded">public/blog-images/</code></li>
                <li>Lance le serveur: <code className="bg-blue-100 px-1 rounded">npm run dev</code></li>
                <li>Visite <code className="bg-blue-100 px-1 rounded">/blog/typescript-pour-debutants</code></li>
                <li>Teste les métadonnées avec les outils Facebook/LinkedIn</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
