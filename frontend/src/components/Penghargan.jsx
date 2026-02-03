import React, { useState } from "react";
import { Link } from "react-router-dom";

import Smk3Img from "../assets/smk3.png";

export default function Penghargan() {
  const [openTentang, setOpenTentang] = useState(false);

  const dataPenghargaan = [
    {
      tahun: "2024",
      judul: "Sertifikat Penghargaan SMK3 Tingkat Lanjutan",
      instansi: "Kementerian Ketenagakerjaan RI",
      deskripsi:
        "PT Perkebunan Nusantara IV Unit Usaha Sawit Langkat memperoleh Sertifikat Penghargaan Sistem Manajemen Keselamatan dan Kesehatan Kerja (SMK3) Tingkat Lanjutan dari Kementerian Ketenagakerjaan Republik Indonesia dengan capaian 95,78%. Sertifikat berlaku selama 3 tahun.",
      gambar: Smk3Img,
    },
    {
      tahun: "2023",
      judul: "Tanam Ulang Sawit Tercepat di Langkat, PTPN IV PalmCo Pecahkan Rekor Nasional ",
      instansi: "KLHK",
      deskripsi:
        "PT Perkebunan Nusantara IV (PTPN IV) atau PalmCo, anak usaha PTPN III (Persero), menorehkan prestasi membanggakan. Mereka berhasil memecahkan rekor nasional dalam hal proses tumbang dan tanam tercepat untuk program Peremajaan Sawit Rakyat (PSR) pola off taker aktif..",
      gambar: "https://pict.sindonews.net/webp/732/pena/news/2024/06/20/717/1400147/tanam-ulang-sawit-di-langkat-ptpn-iv-palmco-pecahkan-rekor-nasional-grx.webp",
    },
    {
      tahun: "2021",
      judul: "Zero Accident Award",
      instansi: "Kementerian Ketenagakerjaan",
      deskripsi:
        "Penghargaan atas komitmen tinggi terhadap keselamatan kerja.",
      gambar: "/images/zero-accident.png",
    },
  ];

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
     
                               <Link
  to="/visi"
  className="block px-6 py-3 hover:bg-gray-100 "
>
  Visi Dan Misi
</Link>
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
      {/* ================= CONTENT ================= */}
      <section className="min-h-screen bg-gray-50 pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-14">
            <h1 className="text-3xl md:text-4xl font-bold text-green-800">
              Penghargaan Perusahaan
            </h1>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              Pengakuan atas komitmen perusahaan dalam keselamatan kerja,
              tata kelola, dan keberlanjutan.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {dataPenghargaan.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition"
              >
                <div className="h-56 flex items-center justify-center bg-gray-100">
                  <img
                    src={item.gambar}
                    alt={item.judul}
                    className="max-h-full max-w-full object-contain hover:scale-105 transition"
                  />
                </div>

                <div className="p-6">
                  <span className="text-sm text-green-700 font-semibold">
                    {item.tahun}
                  </span>

                  <h3 className="text-xl font-bold text-gray-800 mt-2">
                    {item.judul}
                  </h3>

                  <p className="text-sm text-gray-500 mt-1">
                    {item.instansi}
                  </p>

                  <p className="text-gray-600 mt-4 text-sm leading-relaxed">
                    {item.deskripsi}
                  </p>
                </div>
              </div>
            ))}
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
