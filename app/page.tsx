import React from 'react';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* HERO SECTION */}
      <section className="relative px-6 lg:px-8 py-24 md:py-32 overflow-hidden">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 mb-8">
            Devenez la meilleure version de <span className="text-blue-600">votre business</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
            Accompagnement stratégique pour consultants et entrepreneurs. 
            Gagnez en clarté, attirez plus de clients et boostez votre chiffre d'affaires.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
  {/* Bouton Réserver */}
  <a 
    href="#contact" 
    className="bg-blue-600 text-white px-8 py-4 rounded-full font-bold hover:bg-blue-700 transition-all shadow-lg text-center cursor-pointer"
  >
    Réserver ma session gratuite
  </a>

  {/* Bouton Voir mes services */}
  <a 
    href="#services" 
    className="border border-slate-200 text-slate-900 px-8 py-4 rounded-full font-bold hover:bg-slate-50 transition-all text-center cursor-pointer"
  >
    Voir mes services
  </a>
</div>
        </div>
        
        {/* Petit décor abstrait en fond */}
        <div className="absolute top-0 -z-10 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-blue-50/50 rounded-full blur-3xl" />
      </section>
      {/* SECTION SERVICES */}
<section id="services" className="py-20 bg-slate-50">
  <div className="max-w-6xl mx-auto px-6">
    <div className="text-center mb-16">
      <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Mes Accompagnements</h2>
      <p className="text-slate-600 max-w-xl mx-auto">Des solutions sur mesure pour propulser votre carrière ou votre entreprise.</p>
    </div>

    <div className="grid md:grid-cols-3 gap-8">
      {/* Carte 1 */}
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl transition-shadow group">
        <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
          <svg xmlns="http://www.w3.org/2000/center/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
          </svg>
        </div>
        <h3 className="text-xl font-bold mb-3 text-slate-900">Coaching Flash</h3>
        <p className="text-slate-600 mb-6">Une session intensive de 90 min pour débloquer une situation précise.</p>
        <span className="text-blue-600 font-semibold">En savoir plus →</span>
      </div>

      {/* Carte 2 (Mise en avant) */}
      <div className="bg-white p-8 rounded-2xl shadow-md border-2 border-blue-600 relative overflow-hidden">
        <div className="absolute top-0 right-0 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">POPULAIRE</div>
        <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v14.25m12-14.25v14.25m-6-10.5v10.5" />
          </svg>
        </div>
        <h3 className="text-xl font-bold mb-3 text-slate-900">Programme Impact</h3>
        <p className="text-slate-600 mb-6">Accompagnement sur 3 mois pour transformer votre business de A à Z.</p>
        <span className="text-blue-600 font-semibold">En savoir plus →</span>
      </div>

      {/* Carte 3 */}
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl transition-shadow">
        <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.998 5.998 0 00-5.484-5.874M6 18.719l-.001.031c0 .225.012.447.037.666A11.944 11.944 0 0012 21c2.17 0 4.207-.576 5.963-1.584A6.062 6.062 0 0018 18.719m-12 0a5.998 5.998 0 015.484-5.874" />
          </svg>
        </div>
        <h3 className="text-xl font-bold mb-3 text-slate-900">Consulting Équipe</h3>
        <p className="text-slate-600 mb-6">Ateliers collectifs pour booster la cohésion et la performance de vos salariés.</p>
        <span className="text-blue-600 font-semibold">En savoir plus →</span>
      </div>
    </div>
  </div>
</section>
{/* SECTION À PROPOS */}
<section className="py-24 bg-white overflow-hidden">
  <div className="max-w-6xl mx-auto px-6">
    <div className="flex flex-col lg:flex-row items-center gap-16">
      
      {/* Colonne Image */}
      <div className="w-full lg:w-1/2 relative">
        <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500">
          {/* Remplacer l'URL par une vraie photo plus tard */}
         <img 
  src="/coach-photo.jpg"  // Le "/" pointe directement vers le dossier public
  alt="Ma photo de coach" 
  className="w-full h-[500px] object-cover"
/>
        </div>
        {/* Décoration derrière l'image */}
        <div className="absolute -bottom-6 -right-6 w-full h-full bg-blue-600 rounded-2xl -z-10 rotate-[-2deg]" />
      </div>

      {/* Colonne Texte */}
      <div className="w-full lg:w-1/2">
        <h3 className="text-blue-600 font-semibold tracking-wide uppercase mb-4">Mon Histoire</h3>
        <h2 className="text-4xl font-bold text-slate-900 mb-6 leading-tight">
          J'aide les entrepreneurs à briser leur plafond de verre.
        </h2>
        <p className="text-lg text-slate-600 mb-6 leading-relaxed">
          Après 10 ans à diriger des équipes en startup, j'ai réalisé que la plus grande barrière au succès n'est pas technique, mais psychologique.
        </p>
        <p className="text-lg text-slate-600 mb-8 leading-relaxed">
          Aujourd'hui, j'utilise mon expérience pour vous éviter les erreurs que j'ai commises. Mon approche combine stratégie business concrète et psychologie de la performance.
        </p>
        
        {/* Petite liste de "Succès" pour la crédibilité */}
        <div className="grid grid-cols-2 gap-6 pt-6 border-t border-slate-100">
          <div>
            <p className="text-3xl font-bold text-blue-600">+150</p>
            <p className="text-slate-500 text-sm">Entrepreneurs coachés</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-blue-600">95%</p>
            <p className="text-slate-500 text-sm">Taux de satisfaction</p>
          </div>
        </div>
      </div>

    </div>
  </div>
</section>
{/* SECTION TÉMOIGNAGES */}
<section className="py-24 bg-slate-900 text-white">
  <div className="max-w-6xl mx-auto px-6">
    <div className="text-center mb-16">
      <h2 className="text-blue-400 font-semibold mb-2">Ils ont sauté le pas</h2>
      <h3 className="text-3xl md:text-4xl font-bold">Ce que mes clients disent</h3>
    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {/* Témoignage 1 */}
      <div className="bg-slate-800 p-8 rounded-3xl border border-slate-700 flex flex-col justify-between">
        <p className="text-slate-300 italic mb-8">
          "Grâce au programme Impact, j'ai doublé mon chiffre d'affaires en seulement 4 mois. La clarté stratégique apportée est incroyable."
        </p>
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-500 rounded-full flex-shrink-0 flex items-center justify-center font-bold">
            MS
          </div>
          <div>
            <p className="font-bold">Marc Simon</p>
            <p className="text-slate-400 text-sm">Fondateur de TechFlow</p>
          </div>
        </div>
      </div>

      {/* Témoignage 2 */}
      <div className="bg-slate-800 p-8 rounded-3xl border border-slate-700 flex flex-col justify-between">
        <p className="text-slate-300 italic mb-8">
          "Une approche humaine et percutante. Je recommande vivement le coaching flash pour débloquer des situations complexes."
        </p>
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-purple-500 rounded-full flex-shrink-0 flex items-center justify-center font-bold">
            SL
          </div>
          <div>
            <p className="font-bold">Sophie Laurent</p>
            <p className="text-slate-400 text-sm">Consultante Indépendante</p>
          </div>
        </div>
      </div>

      {/* Témoignage 3 */}
      <div className="bg-slate-800 p-8 rounded-3xl border border-slate-700 flex flex-col justify-between">
        <p className="text-slate-300 italic mb-8">
          "L'accompagnement d'équipe a totalement transformé notre culture d'entreprise. On a gagné en cohésion et en productivité."
        </p>
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-green-500 rounded-full flex-shrink-0 flex items-center justify-center font-bold">
            JP
          </div>
          <div>
            <p className="font-bold">Jean-Philippe</p>
            <p className="text-slate-400 text-sm">Manager chez Innova</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
{/* SECTION CONTACT & RDV */}
<section className="py-24 bg-white" id="contact">
  <div className="max-w-6xl mx-auto px-6">
    <div className="bg-blue-600 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
      
      {/* Côté Gauche : Texte d'appel à l'action */}
      <div className="p-12 md:w-1/2 text-white flex flex-col justify-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">Prêt à transformer votre vision en réalité ?</h2>
        <p className="text-blue-100 mb-8 text-lg">
          Réservez un créneau de 15 minutes pour faire le point sur vos objectifs. C'est gratuit et sans engagement.
        </p>
        <ul className="space-y-4 mb-8">
          <li className="flex items-center gap-3">
            <span className="bg-blue-500 p-1 rounded-full">✓</span> Diagnostic gratuit
          </li>
          <li className="flex items-center gap-3">
            <span className="bg-blue-500 p-1 rounded-full">✓</span> Plan d'action personnalisé
          </li>
        </ul>
      </div>

      {/* Côté Droit : Le Formulaire */}
      <div className="bg-white p-12 md:w-1/2">
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Nom complet</label>
            <input type="text" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-600 outline-none transition-all" placeholder="Jean Dupont" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
            <input type="email" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-600 outline-none transition-all" placeholder="jean@email.com" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Votre message</label>
            <textarea className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-600 outline-none transition-all h-32" placeholder="Comment puis-je vous aider ?"></textarea>
          </div>
          <button className="w-full bg-blue-600 text-white font-bold py-4 rounded-lg hover:bg-blue-700 transition-colors shadow-lg">
            Envoyer ma demande
          </button>
        </form>
      </div>
    </div>
  </div>
</section>

{/* FOOTER SIMPLE */}
<footer className="py-12 bg-slate-900 text-slate-400 text-sm border-t border-slate-800">
  <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
    <p>© 2026 COACH Phillipe. Tous droits réservés.</p>
    <div className="flex gap-6">
      <a href="#" className="hover:text-white transition-colors">Mentions Légales</a>
      <a href="#" className="hover:text-white transition-colors">Politique de confidentialité</a>
    </div>
  </div>
</footer>
    </main>
  );
}