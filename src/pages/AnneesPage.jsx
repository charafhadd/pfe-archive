import { useState } from "react";
import { fakeAnnees } from "../data/fakeData";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { toast } from "react-toastify";

export default function AnneesPage() {
  const [annees, setAnnees] = useState(fakeAnnees);
  const [form, setForm] = useState({ libelle: "", dateDebut: "", dateFin: "" });
  const [showForm, setShowForm] = useState(false);

  const handleCreate = (e) => {
    e.preventDefault();
    setAnnees([...annees, { ...form, id: Date.now() }]);
    setForm({ libelle: "", dateDebut: "", dateFin: "" });
    setShowForm(false);
    toast.success("Année créée !");
  };

  const handleDelete = (id) => {
    setAnnees(annees.filter((a) => a.id !== id));
  };

  return (
    <div className="flex flex-col h-screen">
      <Navbar />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 p-8 bg-gray-50 overflow-auto">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Années universitaires</h2>
            <button
              onClick={() => setShowForm(!showForm)}
              className="bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-800"
            >
              + Nouvelle année
            </button>
          </div>

          {showForm && (
            <form onSubmit={handleCreate} className="bg-white rounded-xl shadow p-6 mb-6 grid grid-cols-3 gap-4">
              {[["libelle","Libellé (ex: 2025-2026)","text"],["dateDebut","Date début","date"],["dateFin","Date fin","date"]].map(([key, label, type]) => (
                <div key={key}>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
                  <input
                    type={type}
                    value={form[key]}
                    onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                    className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                    required
                  />
                </div>
              ))}
              <div className="col-span-3">
                <button type="submit" className="bg-green-600 text-white px-6 py-2 rounded-lg text-sm font-semibold">
                  Créer
                </button>
              </div>
            </form>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {annees.map((a) => (
              <div key={a.id} className="bg-white rounded-xl shadow p-5 flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-gray-800">📅 {a.libelle}</h3>
                  <p className="text-sm text-gray-500 mt-1">{a.dateDebut} → {a.dateFin}</p>
                </div>
                <button
                  onClick={() => handleDelete(a.id)}
                  className="text-red-400 hover:text-red-600 text-sm"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}