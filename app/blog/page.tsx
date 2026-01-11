import React from 'react';
import Link from 'next/link';

const articles = [
  {
    id: 1,
    title: "5 conseils pour doubler sa productivité",
    excerpt: "Découvrez les méthodes éprouvées pour mieux gérer votre temps au quotidien.",
    date: "12 Mai 2026",
    category: "Productivité"
  },
  {
    id: 2,
    title: "Comment fixer ses tarifs en tant que consultant",
    excerpt: "Ne sous-estimez plus votre valeur. Apprenez à facturer au résultat plutôt qu'à l'heure.",
    date: "05 Juin 2026",
    category: "Business"
  }
];

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-slate-50 py-20">
      <div className="max-w-4xl mx-auto px-6">
        <Link href="/" className="text-blue-600 hover:underline mb-8 inline-block">← Retour à l'accueil</Link>
        <h1 className="text-4xl font-bold text-slate-900 mb-12">Mon Blog & Conseils</h1>

        <div className="space-y-8">
          {articles.map((article) => (
            <div key={article.id} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-slate-100">
              <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider">{article.category}</span>
              <h2 className="text-2xl font-bold text-slate-900 mt-2 mb-4">{article.title}</h2>
              <p className="text-slate-600 mb-6">{article.excerpt}</p>
              <div className="flex justify-between items-center">
                <span className="text-slate-400 text-sm">{article.date}</span>
                <button className="text-slate-900 font-bold hover:text-blue-600">Lire l'article →</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}