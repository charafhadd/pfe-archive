import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { fakeDocuments, fakeComments } from "../data/fakeData";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { useAuth } from "../context/AuthContext";

export default function ViewerPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [doc, setDoc] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [showComments, setShowComments] = useState(false);

  useEffect(() => {
    const found = fakeDocuments.find((d) => d.id === parseInt(id));
    if (!found) navigate("/documents");
    else {
      setDoc(found);
      setComments(fakeComments.filter((c) => c.document_id === found.id));
    }
  }, [id]);

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    const c = {
      id: Date.now(),
      document_id: parseInt(id),
      auteur: `${user?.prenom} ${user?.nom}`,
      contenu: newComment,
      date_creation: new Date().toISOString(),
    };
    setComments([...comments, c]);
    setNewComment("");
  };

  if (!doc) return null;

  return (
    <div className="flex flex-col h-screen">
      <Navbar />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 flex flex-col bg-gray-50 overflow-hidden">
          <div className="px-6 py-3 bg-white shadow flex justify-between items-center">
            <div>
              <h2 className="font-bold text-gray-800">{doc.titre}</h2>
              <p className="text-sm text-gray-500">
                {doc.auteur} · {doc.filiere} · {doc.annee}
              </p>
            </div>
            <div className="flex gap-2">
              {(user?.role === "enseignant" || user?.role === "admin") && (
                <button
                  onClick={() => setShowComments(!showComments)}
                  className="bg-yellow-500 text-white px-4 py-2 rounded-lg text-sm hover:bg-yellow-600 transition"
                >
                  💬 Commentaires ({comments.length})
                </button>
              )}
              <button
                onClick={() => navigate(-1)}
                className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm hover:bg-gray-300 transition"
              >
                ← Retour
              </button>
            </div>
          </div>

          <div className="flex flex-1 overflow-hidden">
            <div className={`flex-1 flex items-center justify-center bg-gray-100 ${showComments ? "w-2/3" : "w-full"}`}>
              <div className="text-center p-10 bg-white rounded-xl shadow-md max-w-md w-full mx-4">
                <div className="text-7xl mb-4">📄</div>
                <h3 className="font-bold text-gray-800 text-lg mb-2">{doc.titre}</h3>
                <p className="text-gray-500 text-sm mb-1">Auteur : {doc.auteur}</p>
                <p className="text-gray-500 text-sm mb-1">Filière : {doc.filiere}</p>
                <p className="text-gray-500 text-sm mb-1">Année : {doc.annee}</p>
                <p className="text-gray-500 text-sm mb-4">Taille : {doc.taille}</p>
                <span className={`text-xs font-medium px-3 py-1 rounded-full ${
                  doc.statut === "VALIDE" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
                }`}>
                  {doc.statut}
                </span>
                <p className="text-xs text-gray-400 mt-4">
                  Le PDF sera affiché ici une fois le backend connecté
                </p>
              </div>
            </div>

            {showComments && (
              <div className="w-80 bg-white border-l flex flex-col overflow-hidden">
                <div className="p-4 border-b">
                  <h3 className="font-semibold text-gray-700">💬 Commentaires</h3>
                </div>
                <div className="flex-1 overflow-auto p-4 space-y-3">
                  {comments.map((c) => (
                    <div key={c.id} className="bg-gray-50 rounded-lg p-3">
                      <p className="text-xs font-semibold text-blue-700">{c.auteur}</p>
                      <p className="text-sm text-gray-700 mt-1">{c.contenu}</p>
                      <p className="text-xs text-gray-400 mt-1">
                        {new Date(c.date_creation).toLocaleDateString()}
                      </p>
                    </div>
                  ))}
                  {comments.length === 0 && (
                    <p className="text-sm text-gray-400 text-center mt-4">Aucun commentaire</p>
                  )}
                </div>
                {(user?.role === "enseignant" || user?.role === "admin") && (
                  <form onSubmit={handleAddComment} className="p-4 border-t">
                    <textarea
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      placeholder="Ajouter un commentaire..."
                      rows={3}
                      className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
                    />
                    <button
                      type="submit"
                      className="w-full mt-2 bg-blue-700 text-white py-2 rounded-lg text-sm font-semibold hover:bg-blue-800"
                    >
                      Envoyer
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}