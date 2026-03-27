import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { fakeDocuments, fakeFilieres, fakeUsers } from "../data/fakeData";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [docs, setDocs] = useState([]);

  useEffect(() => {
    setDocs(fakeDocuments.slice(0, 5));
  }, []);

  const stats = [
    { label: "Documents PDF", value: fakeDocuments.length, color: "bg-blue-100 text-blue-800", icon: "📄" },
    { label: "Utilisateurs", value: fakeUsers.length, color: "bg-green-100 text-green-800", icon: "👥" },
    { label: "Filières", value: fakeFilieres.length, color: "bg-purple-100 text-purple-800", icon: "🎓" },
    { label: "Validés", value: fakeDocuments.filter(d => d.statut === "VALIDE").length, color: "bg-yellow-100 text-yellow-800", icon: "✅" },
  ];

  return (
    <div className="flex flex-col h-screen">
      <Navbar />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 p-8 bg-gray-50 overflow-auto">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-800">
              Bonjour, {user?.prenom} 👋
            </h2>
            <p className="text-gray-500 text-sm mt-1">Bienvenue sur PFE Archive</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {stats.map((s) => (
              <div key={s.label} className={`rounded-xl p-5 shadow-sm ${s.color}`}>
                <div className="text-3xl mb-2">{s.icon}</div>
                <p className="text-2xl font-bold">{s.value}</p>
                <p className="text-sm font-medium mt-1">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-700">Derniers documents</h3>
              <button
                onClick={() => navigate("/documents")}
                className="text-sm text-blue-600 hover:underline"
              >
                Voir tout →
              </button>
            </div>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-gray-500 text-left">
                  <th className="pb-3">Titre</th>
                  <th className="pb-3">Auteur</th>
                  <th className="pb-3">Filière</th>
                  <th className="pb-3">Statut</th>
                  <th className="pb-3">Action</th>
                </tr>
              </thead>
              <tbody>
                {docs.map((d) => (
                  <tr key={d.id} className="border-b hover:bg-gray-50">
                    <td className="py-3 font-medium">{d.titre}</td>
                    <td className="py-3 text-gray-600">{d.auteur}</td>
                    <td className="py-3 text-gray-600">{d.filiere}</td>
                    <td className="py-3">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        d.statut === "VALIDE" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
                      }`}>
                        {d.statut}
                      </span>
                    </td>
                    <td className="py-3">
                      <button
                        onClick={() => navigate(`/viewer/${d.id}`)}
                        className="text-blue-600 hover:underline text-xs"
                      >
                        Voir →
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  );
}