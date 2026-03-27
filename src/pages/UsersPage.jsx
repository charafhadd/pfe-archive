import { useState } from "react";
import { fakeUsers } from "../data/fakeData";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { toast } from "react-toastify";

export default function UsersPage() {
  const [users, setUsers] = useState(fakeUsers);
  const [form, setForm] = useState({ nom: "", prenom: "", email: "", password: "", role: "etudiant" });
  const [showForm, setShowForm] = useState(false);

  const handleCreate = (e) => {
    e.preventDefault();
    const newUser = { ...form, id: Date.now(), actif: true };
    setUsers([...users, newUser]);
    setForm({ nom: "", prenom: "", email: "", password: "", role: "etudiant" });
    setShowForm(false);
    toast.success("Utilisateur créé !");
  };

  const handleToggle = (id) => {
    setUsers(users.map((u) => u.id === id ? { ...u, actif: !u.actif } : u));
  };

  const roleColor = { admin: "bg-red-100 text-red-700", enseignant: "bg-blue-100 text-blue-700", etudiant: "bg-gray-100 text-gray-700" };

  return (
    <div className="flex flex-col h-screen">
      <Navbar />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 p-8 bg-gray-50 overflow-auto">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Gestion des utilisateurs</h2>
            <button
              onClick={() => setShowForm(!showForm)}
              className="bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-800"
            >
              + Nouvel utilisateur
            </button>
          </div>

          {showForm && (
            <div className="bg-white rounded-xl shadow p-6 mb-6">
              <form onSubmit={handleCreate} className="grid grid-cols-2 gap-4">
                {[["nom","Nom"],["prenom","Prénom"],["email","Email"],["password","Mot de passe"]].map(([key, label]) => (
                  <div key={key}>
                    <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
                    <input
                      type={key === "password" ? "password" : key === "email" ? "email" : "text"}
                      value={form[key]}
                      onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                      className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                      required
                    />
                  </div>
                ))}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Rôle</label>
                  <select
                    value={form.role}
                    onChange={(e) => setForm({ ...form, role: e.target.value })}
                    className="w-full border rounded-lg px-3 py-2 text-sm"
                  >
                    <option value="etudiant">Étudiant</option>
                    <option value="enseignant">Enseignant</option>
                    <option value="admin">Administrateur</option>
                  </select>
                </div>
                <div className="col-span-2">
                  <button type="submit" className="bg-green-600 text-white px-6 py-2 rounded-lg text-sm font-semibold">
                    Créer l'utilisateur
                  </button>
                </div>
              </form>
            </div>
          )}

          <div className="bg-white rounded-xl shadow overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-100 text-gray-600">
                <tr>
                  <th className="px-4 py-3 text-left">Nom</th>
                  <th className="px-4 py-3 text-left">Email</th>
                  <th className="px-4 py-3 text-left">Rôle</th>
                  <th className="px-4 py-3 text-left">Statut</th>
                  <th className="px-4 py-3 text-left">Action</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id} className="border-t hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium">{u.prenom} {u.nom}</td>
                    <td className="px-4 py-3 text-gray-600">{u.email}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${roleColor[u.role]}`}>{u.role}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-xs font-medium ${u.actif ? "text-green-600" : "text-red-500"}`}>
                        {u.actif ? "✅ Actif" : "❌ Inactif"}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => handleToggle(u.id)}
                        className={`text-xs px-3 py-1 rounded-lg font-medium ${
                          u.actif ? "bg-red-100 text-red-600 hover:bg-red-200" : "bg-green-100 text-green-600 hover:bg-green-200"
                        }`}
                      >
                        {u.actif ? "Désactiver" : "Activer"}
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