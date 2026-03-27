import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { fakeFilieres, fakeAnnees } from "../data/fakeData";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { toast } from "react-toastify";

export default function UploadPDF() {
  const [file, setFile] = useState(null);
  const [form, setForm] = useState({ titre: "", auteur: "", filiere_id: "", annee_id: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const onDrop = useCallback((accepted) => {
    if (accepted[0]) setFile(accepted[0]);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "application/pdf": [".pdf"] },
    maxFiles: 1,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!file) return toast.error("Veuillez sélectionner un fichier PDF");
    setLoading(true);
    setTimeout(() => {
      toast.success("Document déposé avec succès !");
      setFile(null);
      setForm({ titre: "", auteur: "", filiere_id: "", annee_id: "" });
      setSuccess(true);
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="flex flex-col h-screen">
      <Navbar />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 p-8 bg-gray-50 overflow-auto">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Déposer un document PDF</h2>
          <div className="bg-white rounded-xl shadow p-8 max-w-2xl">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div
                {...getRootProps()}
                className={`border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition ${
                  isDragActive ? "border-blue-500 bg-blue-50" : "border-gray-300 hover:border-blue-400"
                }`}
              >
                <input {...getInputProps()} />
                <div className="text-5xl mb-3">{file ? "✅" : "📄"}</div>
                {file ? (
                  <p className="text-green-600 font-medium">{file.name}</p>
                ) : isDragActive ? (
                  <p className="text-blue-600">Déposez le fichier ici...</p>
                ) : (
                  <p className="text-gray-500 text-sm">
                    Glissez-déposez un PDF ici, ou{" "}
                    <span className="text-blue-600 underline">cliquez pour sélectionner</span>
                  </p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[["titre", "Titre"], ["auteur", "Auteur"]].map(([key, label]) => (
                  <div key={key}>
                    <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
                    <input
                      type="text"
                      value={form[key]}
                      onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                      className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                      required
                    />
                  </div>
                ))}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Filière</label>
                  <select
                    value={form.filiere_id}
                    onChange={(e) => setForm({ ...form, filiere_id: e.target.value })}
                    className="w-full border rounded-lg px-3 py-2 text-sm"
                    required
                  >
                    <option value="">-- Choisir --</option>
                    {fakeFilieres.map((f) => (
                      <option key={f.id} value={f.id}>{f.libelle}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Année universitaire</label>
                  <select
                    value={form.annee_id}
                    onChange={(e) => setForm({ ...form, annee_id: e.target.value })}
                    className="w-full border rounded-lg px-3 py-2 text-sm"
                    required
                  >
                    <option value="">-- Choisir --</option>
                    {fakeAnnees.map((a) => (
                      <option key={a.id} value={a.id}>{a.libelle}</option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-700 text-white rounded-lg py-2.5 font-semibold hover:bg-blue-800 transition disabled:opacity-50"
              >
                {loading ? "Envoi en cours..." : "📤 Déposer le document"}
              </button>

              {success && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-sm text-green-700 text-center">
                  ✅ Document simulé déposé avec succès !
                </div>
              )}
            </form>
          </div>
        </main>
      </div>
    </div>
  );
}