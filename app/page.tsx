export default function Accueil() {
  return (
    <div className="text-slate-800">
      {/* ===== NAVIGATION ===== */}
      <nav className="sticky top-0 z-10 flex items-center justify-between bg-white px-8 py-4 shadow-sm">
        <div className="text-2xl font-extrabold text-green-800">
          Gere<span className="text-green-600">Ma</span>Boutik
        </div>
        <div className="flex items-center gap-6">
          <a href="#fonctions" className="hidden font-semibold hover:text-green-700 md:inline">
            Fonctionnalités
          </a>
          <a href="#prix" className="hidden font-semibold hover:text-green-700 md:inline">
            Prix
          </a>
          <a href="#" className="rounded-xl border-2 border-green-600 px-5 py-2.5 font-bold text-green-800 hover:bg-green-100">
            Se connecter
          </a>
          <a href="#" className="rounded-xl bg-green-600 px-5 py-2.5 font-bold text-white hover:bg-green-700">
            Essai gratuit
          </a>
        </div>
      </nav>

      {/* ===== HÉRO ===== */}
      <section className="grid items-center gap-10 bg-gradient-to-br from-green-50 to-white px-8 py-16 md:grid-cols-2 md:py-24">
        <div>
          <h1 className="mb-5 text-4xl font-extrabold leading-tight md:text-5xl">
            Gérez votre boutique <span className="text-green-600">depuis votre téléphone</span>
          </h1>
          <p className="mb-8 text-lg leading-relaxed text-slate-500">
            Ventes, stock, dépenses, factures : tout dans une seule application.
            Fini le cahier et les calculs de tête — sachez enfin combien vous
            gagnez vraiment, chaque jour.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#" className="rounded-xl bg-green-600 px-7 py-3.5 font-bold text-white hover:bg-green-700">
              Démarrer l'essai gratuit
            </a>
            <a
              href="https://wa.me/221762337640"
              className="rounded-xl border-2 border-green-600 px-7 py-3.5 font-bold text-green-800 hover:bg-green-100"
            >
              💬 Nous écrire sur WhatsApp
            </a>
          </div>
        </div>

        {/* Aperçu tableau de bord */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-green-600/10">
          <h3 className="mb-4 font-bold text-green-800">📊 Tableau de bord — Aujourd'hui</h3>
          <div className="mb-3 rounded-xl bg-green-100 p-4">
            <div className="text-sm text-slate-500">Ventes du jour</div>
            <div className="text-2xl font-extrabold text-green-800">145 000 FCFA</div>
          </div>
          <div className="mb-3 rounded-xl bg-green-100 p-4">
            <div className="text-sm text-slate-500">Bénéfice estimé</div>
            <div className="text-2xl font-extrabold text-green-800">38 500 FCFA</div>
          </div>
          <div className="mb-3 rounded-xl bg-red-100 p-4">
            <div className="text-sm text-slate-500">⚠️ Stock bas : Huile 5L (3 restants)</div>
            <div className="text-2xl font-extrabold text-red-700">Réapprovisionner</div>
          </div>
          <div className="rounded-xl bg-green-100 p-4">
            <div className="text-sm text-slate-500">Factures créées ce mois</div>
            <div className="text-2xl font-extrabold text-green-800">86</div>
          </div>
        </div>
      </section>

      {/* ===== FONCTIONNALITÉS ===== */}
      <section id="fonctions" className="px-8 py-20">
        <h2 className="mb-3 text-center text-3xl font-extrabold">Tout pour gérer votre business</h2>
        <p className="mb-12 text-center text-slate-500">
          Pensé pour les boutiques au Sénégal — simple comme WhatsApp.
        </p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ["🧾", "Ventes & Factures", "Enregistrez une vente en 10 secondes et envoyez la facture PDF à votre client sur WhatsApp."],
            ["📦", "Stock en temps réel", "Sachez toujours ce qu'il reste en rayon. Alerte automatique quand un produit baisse."],
            ["💰", "Dépenses contrôlées", "Notez chaque dépense avec photo du justificatif. Vos comptes restent propres."],
            ["📈", "Tableau de bord", "Chiffre d'affaires, bénéfices, meilleurs produits : tout en un coup d'œil."],
            ["👥", "Vendeurs & rôles", "Ajoutez vos employés : ils enregistrent les ventes, vous gardez le contrôle."],
            ["📱", "Mobile Money", "Payez votre abonnement avec Wave ou Orange Money, sans carte bancaire."],
          ].map(([icone, titre, texte]) => (
            <div key={titre} className="rounded-2xl border border-slate-200 bg-white p-7 hover:-translate-y-1 hover:shadow-lg hover:shadow-green-600/10">
              <div className="mb-3 text-3xl">{icone}</div>
              <h3 className="mb-2 font-bold">{titre}</h3>
              <p className="text-sm leading-relaxed text-slate-500">{texte}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== PRIX ===== */}
      <section id="prix" className="bg-slate-50 px-8 py-20">
        <h2 className="mb-3 text-center text-3xl font-extrabold">Un prix simple, sans surprise</h2>
        <p className="mb-12 text-center text-slate-500">Essai gratuit de 14 jours. Sans engagement.</p>
        <div className="mx-auto max-w-sm rounded-3xl border-[3px] border-green-600 bg-white p-10 text-center shadow-xl shadow-green-600/15">
          <h3 className="font-bold">Formule Boutique</h3>
          <div className="my-3 text-5xl font-black text-green-800">3 000 FCFA</div>
          <div className="mb-7 text-slate-500">par mois · paiement Wave ou Orange Money</div>
          <ul className="mb-8 space-y-2 text-left">
            {[
              "Ventes illimitées & factures PDF",
              "Stock & alertes en temps réel",
              "Dépenses avec justificatifs",
              "Jusqu'à 5 employés",
              "Rapports mensuels",
              "Support WhatsApp 7j/7",
            ].map((item) => (
              <li key={item} className="border-b border-dashed border-slate-200 py-2">
                <span className="mr-1 font-black text-green-600">✓</span> {item}
              </li>
            ))}
          </ul>
          <a href="#" className="block w-full rounded-xl bg-green-600 px-7 py-3.5 font-bold text-white hover:bg-green-700">
            Commencer l'essai gratuit
          </a>
        </div>
      </section>

      {/* ===== PIED DE PAGE ===== */}
      <footer className="bg-green-800 px-8 py-10 text-center text-white">
        <p className="font-bold">GereMaBoutik — fait avec ❤️ au Sénégal.</p>
        <p className="mt-3 text-sm">
          <a href="#" className="text-green-200 hover:underline">Conditions d'utilisation</a>
          {" · "}
          <a href="#" className="text-green-200 hover:underline">Confidentialité</a>
          {" · "}
          <a href="https://wa.me/221762337640" className="text-green-200 hover:underline">Support WhatsApp</a>
        </p>
      </footer>
    </div>
  );
}