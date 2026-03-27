import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { fakeDocuments } from "../data/fakeData";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [searched, setSearched] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    const q = query.toLowerCase();
    const found = fakeDocuments.filter(
      (d) =>
        d.titre.toLowerCase().includes(q) ||
        d.auteur.toLowerCase().includes(q) ||
        d.filiere.toLowerCase().includes(q)
    );
    setResults(found);
    setSearched(true);
  };

  return (
    <div className="flex flex-col h-screen">
      <Navbar />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 p-8 bg-gray-50 overflow-auto">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Recherche de documents</h2>

          <form onSubmit={handleSearch} className="flex gap-3 mb-8">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher par titre, auteur, filière..."
              className="flex-1 border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            />
            <button
              type="submit"
              className="bg-blue-700 text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-blue-800 transition text-sm"
            >
              🔍 Rechercher
            </button>
          </form>

          {searched && (
            <p className="text-sm text-gray-500 mb-4">
              {results.length} résultat(s) pour "{query}"
            </p>
          )}

          <div className="space-y-4">
            {results.map((r) => (
              <div
                key={r.id}
                onClick={() => navigate(`/viewer/${r.id}`)}
                className="bg-white rounded-xl shadow p-5 hover:shadow-md transition cursor-pointer border border-transparent hover:border-blue-200"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-gray-800">{r.titre}</h3>
                    <p className="text-sm text-gray-500 mt-1">
                      ✍️ {r.auteur} · 🎓 {r.filiere} · 📅 {r.annee}
                    </p>
                  </div>
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ml-4 ${
                    r.statut === "VALIDE" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
                  }`}>
                    {r.statut}
                  </span>
                </div>
              </div>
            ))}

            {searched && results.length === 0 && (
              <div className="text-center py-16">
                <div className="text-5xl mb-4">🔍</div>
                <p className="text-gray-400">Aucun document trouvé pour "{query}"</p>
              </div>
            )}

            {!searched && (
              <div className="text-center py-16">
                <div className="text-5xl mb-4">📚</div>
                <p className="text-gray-400">Tapez un mot-clé pour rechercher</p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}