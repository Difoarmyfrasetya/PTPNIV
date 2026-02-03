import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Profilmanajemen() {
  const [openTentang, setOpenTentang] = useState(false);

  return (
    <>
      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-green-800 text-white shadow-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

          {/* LOGO */}
          <div className="flex items-center gap-3 font-bold text-lg">
            <img
              src="https://www.ptpn4.co.id/icons/Logo%20PTPN%20IV.png"
              alt="Logo PTPN IV"
              className="w-10 h-10"
            />
            <span className="hidden sm:block">PTPN IV SAWIT LANGKAT</span>
          </div>

          {/* MENU */}
          <ul className="hidden md:flex items-center gap-8 text-sm font-medium">

            {/* DROPDOWN */}
            <li
              className="relative"
              onMouseEnter={() => setOpenTentang(true)}
              onMouseLeave={() => setOpenTentang(false)}
            >
              <span className="cursor-pointer hover:underline">
                Tentang Kami
              </span>

              {openTentang && (
                <div className="absolute left-0 top-full mt-4 w-72 bg-white text-gray-700 rounded-xl shadow-xl border">
                  <ul className="py-3 text-sm">

                    <li>
                      <Link
                        to="/profil-perusahaan"
                        className="block px-6 py-3 hover:bg-gray-100"
                      >
                        Profil Perusahaan
                      </Link>
                    </li>

                    <li>
                      <Link
                        to="/profil-manajemen"
                        className="block px-6 py-3 hover:bg-gray-100"
                      >
                        Profil Manajemen
                      </Link>
                    </li>

                    <li>
                      <Link
                        to="/nilai"
                        className="block px-6 py-3 hover:bg-gray-100"
                      >
                        Nilai Perusahaan
                      </Link>
                    </li>

                    <li>
                      <Link
                        to="/visi"
                        className="block px-6 py-3 hover:bg-gray-100"
                      >
                        Visi & Misi
                      </Link>
                    </li>

                    <li>
                      <Link
                        to="/penghargan"
                        className="block px-6 py-3 hover:bg-gray-100"
                      >
                        Penghargaan
                      </Link>
                    </li>

                  </ul>
                </div>
              )}
            </li>

            <li>
              <Link to="/bisnis" className="hover:underline">
                Bisnis Kami
              </Link>
            </li>

            <li>
              <Link to="/keberlanjutan" className="hover:underline">
                Keberlanjutan
              </Link>
            </li>

            <li>
              <Link to="/media" className="hover:underline">
                Media
              </Link>
            </li>

            <li>
              <Link to="/kontak" className="hover:underline">
                Kontak
              </Link>
            </li>

          </ul>
        </div>
      </nav>

      {/* CONTENT */}
      <main className="pt-32 bg-gray-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-6">

          <h1 className="text-3xl font-bold text-green-800 mb-6">
            Profil Manajemen
          </h1>

          <p className="text-gray-600 max-w-3xl leading-relaxed">
            Profil manajemen PTPN IV Sawit Langkat mencerminkan kepemimpinan
            profesional, berintegritas, dan berkomitmen dalam mengelola
            perusahaan secara berkelanjutan guna mencapai kinerja terbaik.
          </p>

          {/* CONTOH CARD */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
              <h3 className="font-bold text-lg text-gray-800">
                General Manager
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                PTPN IV Sawit Langkat
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
              <h3 className="font-bold text-lg text-gray-800">
                Manager Produksi
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                Bidang Operasional
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
              <h3 className="font-bold text-lg text-gray-800">
                Manager SDM
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                Bidang Sumber Daya Manusia
              </p>
            </div>
          </div>

        </div>
      </main>
    </>
  );
}
