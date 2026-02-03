import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Admin() {
  const [judul, setJudul] = useState("");
  const [isi, setIsi] = useState("");
  const [gambar, setGambar] = useState(null);
  const [preview, setPreview] = useState("");
  const [status, setStatus] = useState("");

  const [berita, setBerita] = useState([]);

  /* ================= AMBIL DATA BERITA ================= */
  const fetchBerita = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/berita");
      setBerita(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchBerita();
  }, []);

  /* ================= UPLOAD ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!judul || !isi || !gambar) {
      setStatus("❌ Semua field wajib diisi");
      return;
    }

    const formData = new FormData();
    formData.append("judul", judul);
    formData.append("isi", isi);
    formData.append("gambar", gambar);

    try {
      await axios.post("http://localhost:5000/api/berita", formData);
      setStatus("✅ Berita berhasil diupload");

      setJudul("");
      setIsi("");
      setGambar(null);
      setPreview("");

      fetchBerita(); // refresh list
    } catch (error) {
      setStatus("❌ Gagal upload berita");
    }
  };

  /* ================= DELETE ================= */
  const handleDelete = async (id) => {
    if (!window.confirm("Yakin hapus berita ini?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/berita/${id}`);
      fetchBerita();
    } catch (err) {
      alert("Gagal hapus berita");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-5xl mx-auto space-y-10">

        {/* ================= UPLOAD ================= */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h1 className="text-3xl font-bold text-green-700 mb-2">
            Admin Panel
          </h1>
          <p className="text-gray-500 mb-6">
            Upload berita resmi PTPN IV Sawit Langkat
          </p>

          {status && (
            <div className="mb-4 text-center font-semibold">
              {status}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block mb-1 font-semibold">Judul Berita</label>
              <input
                type="text"
                value={judul}
                onChange={(e) => setJudul(e.target.value)}
                className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-600"
              />
            </div>

            <div>
              <label className="block mb-1 font-semibold">Isi Berita</label>
              <textarea
                rows="5"
                value={isi}
                onChange={(e) => setIsi(e.target.value)}
                className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-600"
              />
            </div>

            <div>
              <label className="block mb-1 font-semibold">Gambar Berita</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  setGambar(e.target.files[0]);
                  setPreview(URL.createObjectURL(e.target.files[0]));
                }}
              />
            </div>

            {preview && (
              <img
                src={preview}
                alt="Preview"
                className="h-40 rounded-lg object-cover border"
              />
            )}

            <button
              type="submit"
              className="w-full bg-green-700 hover:bg-green-800 text-white py-3 rounded-lg font-semibold"
            >
              Upload Berita
            </button>
          </form>
        </div>

        {/* ================= LIST BERITA ================= */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold mb-6">Daftar Berita</h2>

          <table className="w-full border">
            <thead className="bg-gray-200">
              <tr>
                <th className="p-3 text-left">Judul</th>
                <th className="p-3 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {berita.map((b) => (
                <tr key={b.id} className="border-t">
                  <td className="p-3">{b.judul}</td>
                  <td className="p-3 text-center">
                    <button
                      onClick={() => handleDelete(b.id)}
                      className="bg-red-600 hover:bg-red-700 text-white px-4 py-1 rounded"
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {berita.length === 0 && (
            <p className="text-center text-gray-500 mt-6">
              Belum ada berita
            </p>
          )}
        </div>

      </div>
    </div>
  );
}
