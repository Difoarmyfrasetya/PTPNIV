import React, { useState } from "react";
import { Link } from "react-router-dom";

import pabrik4 from "../assets/pabrik4.png";
import pabrik5 from "../assets/pabrik5.JPG";

export default function Visi() {
  const [openTentang, setOpenTentang] = useState(false);

  return (
    <>
      {/* ================= NAVBAR ================= */}
      <nav className="absolute top-0 left-0 right-0 z-50 bg-green-800 text-white">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-5">

          <div className="flex items-center gap-3 font-bold text-lg">
            <img
              src="https://www.ptpn4.co.id/icons/Logo%20PTPN%20IV.png"
              alt="Logo"
              className="w-10 h-10"
            />
            <span>PTPN IV SAWIT LANGKAT</span>
          </div>

          <ul className="hidden md:flex gap-8 text-sm font-medium">
           <li
    className="relative"
    onMouseEnter={() => setOpenTentang(true)}
  >
    <span className="hover:underline cursor-pointer">
      Tentang Kami
    </span>

            
    {openTentang && (
      <div
        className="absolute top-full left-0 mt-4 w-[280px] bg-white rounded-xl shadow-xl border z-50"
        onMouseLeave={() => setOpenTentang(false)}
      >
        <ul className="py-4 text-gray-700 text-sm">

          <li className="px-6 py-3 hover:bg-gray-100">
            <Link
              to="/profil-perusahaan"
              className="block w-full h-full cursor-pointer"
              onClick={() => setOpenTentang(false)}
            >
              Profil Perusahaan
            </Link>
          </li>

          
                               

                    <Link
  to="/nilai"
  className="block px-6 py-3 hover:bg-gray-100 "
>
  Nilai Perusahaan
</Link>

                  <li className="px-6 py-3 hover:bg-gray-100 cursor-pointer">
                    Visi Dan Misi                  </li>

                    <Link
  to="/penghargan"
  className="block px-6 py-3 hover:bg-gray-100 "
>
  penghargan
</Link>

                  </ul>
                </div>
              )}
            </li>

            <li><Link to="/bisnis" className="hover:underline">Bisnis Kami</Link></li>
            <li><Link to="/keberlanjutan" className="hover:underline">Keberlanjutan</Link></li>
            <li><Link to="/media" className="hover:underline">Media</Link></li>
            <li><Link to="/kontak" className="hover:underline">Kontak</Link></li>
          </ul>
        </div>
      </nav>

      {/* ================= VISI & MISI ================= */}
      <section className="relative bg-gradient-to-br from-emerald-50 via-lime-50 to-white py-32 overflow-hidden">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-emerald-200/40 rounded-full blur-3xl" />
        <div className="absolute top-1/3 -right-32 w-96 h-96 bg-lime-200/40 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-extrabold text-emerald-900">
              Visi & Misi Perusahaan
            </h2>
            <p className="mt-6 text-lg text-emerald-900/70">
              Perseroan didirikan untuk memberikan kontribusi nyata
              bagi perekonomian nasional.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            {/* Images */}
            <div className="relative w-full max-w-[520px] h-[420px]">
              <div className="absolute top-0 left-0 w-[420px] h-[260px] rounded-2xl overflow-hidden shadow-xl">
                <img src={pabrik5} className="w-full h-full object-cover" />
              </div>
              <div className="absolute top-40 left-24 w-[440px] h-[280px] rounded-2xl overflow-hidden shadow-xl border-4 border-white">
                <img src={pabrik4} className="w-full h-full object-cover" />
              </div>
            </div>

            {/* Text */}
            <div className="space-y-10">
              <div className="bg-white/80 backdrop-blur rounded-3xl p-8 shadow-lg">
                <h3 className="text-2xl font-bold text-emerald-900 mb-3">
                  Visi
                </h3>
                <p className="text-emerald-900/80">
                  Menjadi perusahaan agribisnis nasional berdaya saing global.
                </p>
              </div>

              <div className="bg-white/80 backdrop-blur rounded-3xl p-8 shadow-lg">
                <h3 className="text-2xl font-bold text-emerald-900 mb-4">
                  Misi
                </h3>
                <ul className="space-y-2 text-emerald-900/80">
                  <li>• Produk berkualitas tinggi</li>
                  <li>• Inovasi berkelanjutan</li>
                  <li>• SDM profesional</li>
                  <li>• Optimalisasi aset</li>
                  <li>• Keberlanjutan lingkungan</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#1E5A5A] text-white pt-20 pb-10">
  <div className="max-w-7xl mx-auto px-6 grid gap-12 lg:grid-cols-5">

    {/* Kolom 1 */}
    <div className="space-y-4">
      <h4 className="font-semibold text-lg">Tentang Kami</h4>

      <ul className="space-y-2 text-sm text-white/80">

        <li className="hover:underline cursor-pointer">Bisnis Kami</li>
        <li className="hover:underline cursor-pointer">Pendekatan Kami</li>
        <li className="hover:underline cursor-pointer">Hubungan Investor</li>
        <li className="hover:underline cursor-pointer">Media</li>

        {/* DROPDOWN TENTANG KAMI */}
        <li
          className="relative"
          onMouseEnter={() => setOpenTentang(true)}
          onMouseLeave={() => setOpenTentang(false)}
        >
          <span className="hover:underline cursor-pointer">
            Tentang Kami
          </span>

          {openTentang && (
            <div className="absolute top-full left-0 mt-4 w-[280px] bg-white rounded-xl shadow-xl border z-50">
              <ul className="py-4 text-gray-700 text-sm">
                

                <li className="px-6 py-3 hover:bg-gray-100 cursor-pointer">
                  Profil Perusahaan
                </li>

                <li className="px-6 py-3 hover:bg-gray-100 cursor-pointer flex items-center justify-between">
                  Profil Manajemen
                  <span className="text-gray-400">›</span>
                </li>

                <li className="px-6 py-3 hover:bg-gray-100 cursor-pointer">
                  Nilai Perusahaan
                </li>

                <li className="px-6 py-3 hover:bg-gray-100 cursor-pointer">
                  Tata Kelola Perusahaan
                </li>

                <li className="px-6 py-3 hover:bg-gray-100 cursor-pointer">
                  Penghargaan
                </li>

              </ul>
            </div>
          )}
        </li>

      </ul>
    </div>



    {/* Kolom 2 */}
    <div className="space-y-4">
      <h4 className="font-semibold text-lg">PT Perkebunan Nusantara IV</h4>
      <p className="text-sm text-white/80 leading-relaxed">
        Kantor Pusat <br />
        Gedung Agro Plaza Lt.8 <br />
        Jl HR Rasuna Said Kav X2, No.1 <br />
        Jakarta Selatan
      </p>
    </div>

    {/* Kolom 3 */}
    <div className="space-y-4">
      <h4 className="font-semibold text-lg">Kontak</h4>
      <p className="text-sm text-white/80">
        <span className="font-semibold text-white">Telepon</span><br />
        +62 21 3111 9000
      </p>
      <p className="text-sm text-white/80">
        <span className="font-semibold text-white">Email</span><br />
        ptpnusantara4@ptpn4.co.id
      </p>
    </div>

    {/* Kolom 4 */}
    <div className="space-y-4">
      <h4 className="font-semibold text-lg">
        Saluran Laporan Whistle Blowing System 📣
      </h4>
      <p className="text-sm text-white/80">
        SMS / WhatsApp <br />
        (+62 811-6171-900)
      </p>
      <p className="text-sm text-white/80">
        Email <br />
        pengaduan@ptpn4.co.id
      </p>
    </div>

     {/* Kolom 5 (Logo) */}
    <div className="flex flex-col items-start lg:items-end gap-6">
      <img
        src="https://www.ptpn4.co.id/icons/Logo%20Danantara%20cp.png"
        alt="Danantara Indonesia"
        className="h-12 object-contain"
      />
      <div className="flex items-center gap-3">
        <img
          src="https://www.ptpn4.co.id/icons/Logo%20PTPN%20IV.png"
          alt="PTPN IV"
          className="h-14"
        />
        
      <div className="flex items-center gap-3">
        <img
          src="https://www.ptpn4.co.id/icons/Logo%20Holding%20(2).png"
          alt="PTPN IV"
          className="h-14"
        />
       
        </div>
      </div>
    </div>

  </div>

  {/* Divider */}
  <div className="border-t border-white/20 mt-14 pt-6 text-center text-xs text-white/60">
    © {new Date().getFullYear()} PT Perkebunan Nusantara IV. All rights reserved.
  </div>
</footer>


     
    </>
  );
}
