import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { fakeDocuments, fakeFilieres, fakeAnnees } from "../data/fakeData";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function DocumentsPage() {
  const [filiere, setFiliere] = useState("");
  const [annee, setAnnee] = useState("");
  const navigate = useNavigate();

  const filtered = fakeDocuments.filter((d) => {
    return (
      (filiere === "" || d.filiere_id === parseInt(filiere)) &&
      (annee === "" || d.annee_id === parseInt(annee))
    );
  });

  return (
    <div className="flex flex-col h-screen">
      <Navbar />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 p-8 bg-gray-50 overflow-auto">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Tous les documents</h2>

          <div className="flex gap-4 mb-6">
            <select
              value={filiere}
              onChange={(e) => setFiliere(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option value="">Toutes les filières</option>
              {fakeFilieres.map((f) => (
                <option key={f.id} value={f.id}>{f.libelle}</option>
              ))}
            </select>
            <select
              value={annee}
              onChange={(e) => setAnnee(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option value="">Toutes les années</option>
              {fakeAnnees.map((a) => (
                <option key={a.id} value={a.id}>{a.libelle}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filtered.map((d) => (
              <div
                key={d.id}
                className="bg-white rounded-xl shadow p-5 hover:shadow-md transition cursor-pointer border border-transparent hover:border-blue-200"
                onClick={() => navigate(`/viewer/${d.id}`)}
              >
                <div className="flex items-start gap-4">
                  <div className="text-4xl">📄</div>
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-800">{d.titre}</h3>
                    <p className="text-sm text-gray-500 mt-1">✍️ {d.auteur}</p>
                    <div className="flex gap-2 mt-2 flex-wrap">
                      <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">
                        {d.filiere}
                      </span>
                      <span className="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full">
                        {d.annee}
                      </span>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        d.statut === "VALIDE"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}>
                        {d.statut}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {filtered.length === 0 && (
              <div className="col-span-2 text-center py-16">
                <div className="text-5xl mb-4">📭</div>
                <p className="text-gray-400">Aucun document trouvé</p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}