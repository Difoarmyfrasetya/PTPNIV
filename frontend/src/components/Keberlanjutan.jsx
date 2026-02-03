import React, { useState } from "react";
import { Link } from "react-router-dom";

/* ================= KOMPONEN KONSERVASI ================= */
function KonservasiPTPN4() {
  return (
    <section className="w-full bg-gradient-to-b from-[#2f6f70] to-[#b7d2d1] py-24">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* ===== KIRI : TEXT ===== */}
        <div className="text-white">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Penciptaan Nilai Keberlanjutan
          </h2>

          <p className="text-lg leading-relaxed max-w-xl">
            PTPN IV Sawit Langkat berkomitmen untuk menciptakan nilai jangka
            panjang bagi pemangku kepentingan melalui kinerja keuangan yang
            kuat, portofolio bisnis yang berdaya saing, serta pertumbuhan usaha
            yang berkelanjutan. Komitmen ini dijalankan seiring dengan upaya
            memberikan dampak positif bagi masyarakat dan menjaga kelestarian
            lingkungan, sebagaimana tertuang dalam Pernyataan Tujuan
            Perusahaan.
          </p>
        </div>

        {/* ===== KANAN : IMAGE GRID ===== */}
        <div className="grid grid-cols-2 grid-rows-2 gap-4 h-[420px]">
          <img
            src="https://www.ptpn4.co.id/images/sustainability/tbs.png"
            alt="Buah Sawit"
            className="w-full h-full object-cover rounded-lg"
          />

          <img
            src="https://www.ptpn4.co.id/images/sustainability/wheel-loader.png"
            alt="Perkebunan Sawit"
            className="w-full h-full object-cover rounded-lg row-span-2"
          />

          <img
            src="https://www.ptpn4.co.id/images/sustainability/kebun-sawit.png"
            alt="Operasional Sawit"
            className="w-full h-full object-cover rounded-lg"
          />
        </div>

      </div>
    </section>
  );
}

/* ================= HALAMAN KEBERLANJUTAN ================= */
export default function Keberlanjutan() {
  const [openTentang, setOpenTentang] = useState(false);

  return (
    <div className="w-full bg-white">

      {/* NAVBAR */}
     <nav className="absolute top-0 left-0 right-0 z-50  text-white">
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
    

      {/* HERO */}
      <section className="relative w-full min-h-[420px] flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://www.asianagri.com/wp-content/uploads/2021/06/aa-large-2.jpeg)",
          }}
        />
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 text-center text-white px-6 max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6">
            Keberlanjutan Perkebunan
          </h1>
          <p className="text-lg text-white/90">
            Komitmen PTPN IV Sawit Langkat terhadap ekonomi, sosial, dan lingkungan.
          </p>
        </div>
      </section>

      {/* CONTENT */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-gray-700">
            <h2 className="text-3xl font-bold text-[#1E5A5A]">
              Komitmen Keberlanjutan
            </h2>
            <p>
             PTPN IV Sawit Langkat menjalankan operasional perkebunan kelapa sawit secara bertanggung jawab dan berkelanjutan.
            </p>
            <p>
              Kami berkomitmen menjaga keseimbangan antara kinerja bisnis, perlindungan lingkungan, serta keselamatan dan kesejahteraan manusia melalui praktik terbaik di setiap aktivitas operasional.
            </p>
            <p>
              Fokus utama kami meliputi:

<p>🌱 Perlindungan lingkungan dan pengelolaan sumber daya secara berkelanjutan</p>

<p>🦺 Penerapan keselamatan dan kesehatan kerja (K3) yang konsisten</p>

<p>👨‍🌾 Peningkatan kesejahteraan karyawan</p>

<p>🤝 Kontribusi positif bagi masyarakat sekitar</p>
            </p>
          </div>

          <img
            src="https://www.ptpn4.co.id/images/sustainability/tbs2.png"
            alt="Keberlanjutan"
            className="rounded-2xl shadow-lg"
          />
        </div>
      </section>

      {/* KONSERVASI */}
      <KonservasiPTPN4 />

            {/* ================= FOOTER ================= */}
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




    </div>
  );
}
