import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Sidebar() {
  const { user } = useAuth();

  const links = [
    { to: "/dashboard", label: "🏠 Tableau de bord", roles: ["admin", "enseignant", "etudiant"] },
    { to: "/upload", label: "📤 Déposer un PDF", roles: ["admin"] },
    { to: "/filieres", label: "🎓 Filières", roles: ["admin"] },
    { to: "/annees", label: "📅 Années", roles: ["admin"] },
    { to: "/users", label: "👥 Utilisateurs", roles: ["admin"] },
    { to: "/search", label: "🔍 Recherche", roles: ["admin", "enseignant", "etudiant"] },
    { to: "/documents", label: "📄 Documents", roles: ["admin", "enseignant", "etudiant"] },
  ];

  return (
    <aside className="w-56 bg-gray-900 text-white min-h-screen p-4 flex-shrink-0">
      <p className="text-xs text-gray-500 uppercase tracking-widest mb-4 px-2">Menu</p>
      <ul className="space-y-1">
        {links
          .filter((l) => l.roles.includes(user?.role))
          .map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                className={({ isActive }) =>
                  `block px-4 py-2.5 rounded-lg text-sm font-medium transition ${
                    isActive
                      ? "bg-blue-600 text-white"
                      : "text-gray-300 hover:bg-gray-700 hover:text-white"
                  }`
                }
              >
                {l.label}
              </NavLink>
            </li>
          ))}
      </ul>
    </aside>
  );
}