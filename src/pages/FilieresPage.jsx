import { useState } from "react";
import { fakeFilieres } from "../data/fakeData";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { toast } from "react-toastify";

export default function FilieresPage() {
  const [filieres, setFilieres] = useState(fakeFilieres);
  const [form, setForm] = useState({ libelle: "", description: "" });
  const [showForm, setShowForm] = useState(false);

  const handleCreate = (e) => {
    e.preventDefault();
    setFilieres([...filieres, { ...form, id: Date.now() }]);
    setForm({ libelle: "", description: "" });
    setShowForm(false);
    toast.success("Filière créée !");
  };

  const handleDelete = (id) => {
    setFilieres(filieres.filter((f) => f.id !== id));
    toast.success("Filière supprimée");
  };

  return (
    <div className="flex flex-col h-screen">
      <Navbar />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 p-8 bg-gray-50 overflow-auto">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Gestion des filières</h2>
            <button
              onClick={() => setShowForm(!showForm)}
              className="bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-800"
            >
              + Nouvelle filière
            </button>
          </div>

          {showForm && (
            <form onSubmit={handleCreate} className="bg-white rounded-xl shadow p-6 mb-6 flex gap-4">
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">Libellé</label>
                <input
                  type="text"
                  value={form.libelle}
                  onChange={(e) => setForm({ ...form, libelle: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                  required
                />
              </div>
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <input
                  type="text"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>
              <div className="flex items-end">
                <button type="submit" className="bg-green-600 text-white px-5 py-2 rounded-lg text-sm font-semibold">
                  Créer
                </button>
              </div>
            </form>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {filieres.map((f) => (
              <div key={f.id} className="bg-white rounded-xl shadow p-5 flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-gray-800">🎓 {f.libelle}</h3>
                  <p className="text-sm text-gray-500 mt-1">{f.description}</p>
                </div>
                <button
                  onClick={() => handleDelete(f.id)}
                  className="text-red-400 hover:text-red-600 text-sm ml-2"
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