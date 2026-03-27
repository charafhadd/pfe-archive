import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { toast } from "react-toastify";

export default function CommentsPage() {
  const { id } = useParams();
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");

  const load = () => API.get(`/documents/${id}/comments`).then((r) => setComments(r.data));

  useEffect(() => { load(); }, [id]);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    try {
      await API.post(`/documents/${id}/comments`, { contenu: text });
      setText("");
      load();
      toast.success("Commentaire ajouté");
    } catch {
      toast.error("Erreur");
    }
  };

  const handleDelete = async (cid) => {
    await API.delete(`/comments/${cid}`);
    load();
  };

  return (
    <div className="flex flex-col h-screen">
      <Navbar />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 p-8 bg-gray-50 overflow-auto">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Commentaires du document</h2>

          <form onSubmit={handleAdd} className="bg-white rounded-xl shadow p-5 mb-6 flex gap-3">
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Ajouter un commentaire..."
              rows={2}
              className="flex-1 border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
            />
            <button
              type="submit"
              className="bg-blue-700 text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-blue-800 self-start"
            >
              Envoyer
            </button>
          </form>

          <div className="space-y-4">
            {comments.map((c) => (
              <div key={c.id} className="bg-white rounded-xl shadow p-4 flex justify-between items-start">
                <div>
                  <p className="text-sm font-semibold text-blue-700">{c.auteur}</p>
                  <p className="text-gray-700 mt-1 text-sm">{c.contenu}</p>
                  <p className="text-xs text-gray-400 mt-1">{new Date(c.date_creation).toLocaleString()}</p>
                </div>
                <button
                  onClick={() => handleDelete(c.id)}
                  className="text-red-400 hover:text-red-600 text-sm ml-4"
                >
                  ✕
                </button>
              </div>
            ))}
            {comments.length === 0 && (
              <p className="text-center text-gray-400 mt-6">Aucun commentaire pour ce document.</p>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}