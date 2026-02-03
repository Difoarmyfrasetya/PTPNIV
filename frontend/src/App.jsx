import { Routes, Route } from "react-router-dom";

import Beranda from "./components/Beranda";
import Bisnis from "./components/Bisnis";
import Keberlanjutan from "./components/Keberlanjutan";
import Kontak from "./components/Kontak";
import Media from "./components/Media";
import ProfilPerusahaan from "./components/ProfilPerusahaan";
import Profilmanajemen from "./components/Profilmanajemen";
import Visi from "./components/Visi";
import Nilai from "./components/Nilai";
import Penghargan from "./components/Penghargan";
import Admin from "./components/Admin";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Beranda />} />
      <Route path="/bisnis" element={<Bisnis />} />
      <Route path="/keberlanjutan" element={<Keberlanjutan />} />
      <Route path="/media" element={<Media />} />
      <Route path="/kontak" element={<Kontak />} />

      <Route path="/profil-perusahaan" element={<ProfilPerusahaan />} />
      <Route path="/profil-manajemen" element={<Profilmanajemen />} />
      <Route path="/visi" element={<Visi />} />
      <Route path="/nilai" element={<Nilai />} />
      <Route path="/penghargan" element={<Penghargan />} />

      {/* ADMIN */}
      <Route path="/admin" element={<Admin />} />
    </Routes>
  );
}
