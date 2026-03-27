import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { fakeUsers } from "../data/fakeData";
import { toast } from "react-toastify";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    const found = fakeUsers.find(
      (u) => u.email === form.email && u.password === form.password
    );

    setTimeout(() => {
      if (found) {
        login({ id: found.id, nom: found.nom, prenom: found.prenom, email: found.email, role: found.role });
        toast.success("Connexion réussie !");
        navigate("/dashboard");
      } else {
        toast.error("Email ou mot de passe incorrect");
      }
      setLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 to-blue-700 flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-2xl p-10 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="text-6xl mb-3">📚</div>
          <h1 className="text-3xl font-bold text-blue-800">PFE Archive</h1>
          <p className="text-gray-500 mt-2 text-sm">Système de gestion de documents académiques</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              placeholder="votre@email.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Mot de passe</label>
            <input
              type="password"
              placeholder="••••••••"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-700 text-white rounded-lg py-2.5 font-semibold hover:bg-blue-800 transition disabled:opacity-50 text-sm"
          >
            {loading ? "Connexion en cours..." : "Se connecter"}
          </button>
        </form>

        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <p className="text-xs font-semibold text-blue-700 mb-2">Comptes de test :</p>
          <div className="space-y-1 text-xs text-gray-600">
            <p>👑 Admin : admin@test.com / 123456</p>
            <p>👨‍🏫 Enseignant : enseignant@test.com / 123456</p>
            <p>👨‍🎓 Étudiant : etudiant@test.com / 123456</p>
          </div>
        </div>
      </div>
    </div>
  );
}