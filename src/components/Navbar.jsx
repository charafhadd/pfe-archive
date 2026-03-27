import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const roleLabel = {
    admin: "Administrateur",
    enseignant: "Enseignant",
    etudiant: "Étudiant",
  };

  const roleColor = {
    admin: "bg-red-500",
    enseignant: "bg-yellow-500",
    etudiant: "bg-green-500",
  };

  return (
    <nav className="bg-blue-900 text-white px-6 py-3 flex justify-between items-center shadow-md">
      <h1 className="text-xl font-bold tracking-wide">📚 PFE Archive</h1>
      <div className="flex items-center gap-4">
        <span className={`text-xs px-3 py-1 rounded-full font-medium ${roleColor[user?.role]}`}>
          {roleLabel[user?.role]}
        </span>
        <span className="text-sm text-blue-200">{user?.prenom} {user?.nom}</span>
        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 px-3 py-1.5 rounded-lg text-sm font-medium transition"
        >
          Déconnexion
        </button>
      </div>
    </nav>
  );
}