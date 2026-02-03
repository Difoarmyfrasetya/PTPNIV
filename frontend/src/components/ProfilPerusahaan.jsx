import { useState } from "react";
import { Link } from "react-router-dom";

import ProfilImg from "../assets/Profil.png";
import PabrikImg1 from "../assets/pabrik1.jpeg";
import PabrikImg2 from "../assets/pabrik2.jpeg";
import PabrikImg3 from "../assets/pabrik3.jpeg";
import TangkiImg4 from "../assets/Tangki.jpeg";

/* ================= NAVBAR ================= */
function Navbar() {
  const [openTentang, setOpenTentang] = useState(false);

  return (
   <nav className="absolute top-0 left-0 right-0 z-50 text-white bg-green-800">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-5">

        <div className="flex items-center gap-3 font-bold text-lg">
          <img
            src="https://www.ptpn4.co.id/icons/Logo%20PTPN%20IV.png"
            alt="Logo"
            className="w-10 h-10"
          />
          <span>PTPN IV SAWIT LANGKAT</span>
        </div>

        

          <ul className="hidden md:flex gap-8 text-sm font-medium relative">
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
            <Link to="/Media" className="hover:underline">
              Media
            </Link>
          </li>

          <li>
            <Link to="/Kontak" className="hover:underline">
              Kontak
            </Link>
          </li>

        </ul>
      </div>
    </nav>
  
  );
}

/* ================= KONSERVASI ================= */
function KonservasiPTPN4() {
  return (
    <section className="w-full bg-gradient-to-b from-[#2f6f70] to-[#b7d2d1] py-24">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* TEXT CONTENT */}
        <div className="text-white">
          <h2 className="text-lg md:text-xl font-semibold mb-4">
            🏭 Pabrik Kelapa Sawit (PKS) PTPN IV Sawit Langkat
          </h2>

          <p className="text-base md:text-lg leading-relaxed max-w-xl">
            Pabrik Kelapa Sawit (PKS) PTPN IV Sawit Langkat merupakan unit
            pengolahan strategis yang berperan penting dalam mengolah
            Tandan Buah Segar (TBS) menjadi produk utama berupa
            <strong className="font-medium"> Crude Palm Oil (CPO)</strong> dan
            <strong className="font-medium"> Palm Kernel (PK)</strong>.
            Proses pengolahan dilakukan secara terintegrasi dengan dukungan
            teknologi modern, standar operasional yang ketat, serta
            pengawasan mutu berkelanjutan.
          </p>

          <ul className="mt-6 space-y-4 text-sm md:text-base">
            <li>🌱 Perlindungan Lingkungan Berkelanjutan</li>
            <li>🦺 Penerapan Kesehatan dan Keselamatan Kerja (K3)</li>
            <li>👷‍♂️ Peningkatan Kesejahteraan Karyawan</li>
            <li>🤝 Kontribusi Positif bagi Masyarakat Sekitar</li>
          </ul>
        </div>

        {/* IMAGE GRID */}
        <div className="grid grid-cols-2 grid-rows-2 gap-4 h-[420px]">
          <img
            src={PabrikImg1}
            alt="Proses Produksi PKS PTPN IV"
            loading="lazy"
            className="rounded-xl object-cover w-full h-full"
          />

          <img
            src={PabrikImg2}
            alt="Fasilitas Pabrik Kelapa Sawit"
            loading="lazy"
            className="rounded-xl object-cover w-full h-full row-span-2"
          />

          <img
            src={PabrikImg3}
            alt="Area Operasional PKS"
            loading="lazy"
            className="rounded-xl object-cover w-full h-full"
          />
        </div>

      </div>
    </section>
  );
}


/* ================= SUSTAINABILITY ================= */
function SustainabilitySection() {
  return (
    <section className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

        <div className="relative rounded-2xl overflow-hidden shadow-xl">
          <img src={TangkiImg4} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg--700/80" />
        </div>

        <div className="space-y-10">
          <div>
            <h3 className="text-2xl font-semibold">Storage Tank 1.500 Ton</h3>
            <div className="w-12 h-1 bg-orange-500 my-4" />
            <p className="text-gray-600">
             Storage Tank 1.500 ton merupakan tangki penyimpanan industri berkapasitas besar yang digunakan untuk menampung hasil 
             produksi utama Pabrik Kelapa Sawit, seperti Crude Palm Oil (CPO) sebelum dilakukan proses distribusi atau pengolahan lanjutan.
            </p>

              <p className="text-gray-600">Tangki ini dirancang dengan struktur baja silinder vertikal yang kuat dan tahan terhadap tekanan serta pengaruh lingkungan, sehingga mampu menjaga kualitas, volume, dan keamanan produk selama masa penyimpanan.</p>
          </div>

          <div>
            <h3 className="text-2xl font-semibold">Dalam operasionalnya, storage tank berperan penting untuk:</h3>
            <div className="w-12 h-1 bg-orange-500 my-4" />
           <ul className="mt-4 space-y-3 text-gray-600">
  <li>• Menjaga stabilitas pasokan produksi</li>
  <li>• Mendukung kelancaran proses logistik</li>
  <li>• Memastikan mutu produk tetap sesuai standar industri</li>
  <li>• Mendukung penerapan keselamatan kerja dan pengendalian lingkungan</li>
</ul>

          </div>
        </div>

      </div>
    </section>
  );
}

/* ================= FOOTER ================= */
function Footer() {
  return (
    <footer className="bg-[#1E5A5A] text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-5 gap-12">

        <div>
          <h4 className="font-semibold mb-4">Tentang Kami</h4>
          <ul className="space-y-2 text-sm text-white/80">
            <li>Bisnis Kami</li>
            <li>Pendekatan Kami</li>
            <li>Hubungan Investor</li>
            <li>Media</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Kantor Pusat</h4>
          <p className="text-sm text-white/80">
            Gedung Agro Plaza Lt.8<br />
            Jakarta Selatan
          </p>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Kontak</h4>
          <p className="text-sm text-white/80">
            +62 21 3111 9000<br />
            ptpnusantara4@ptpn4.co.id
          </p>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Whistle Blowing</h4>
          <p className="text-sm text-white/80">
            (+62 811-6171-900)
          </p>
        </div>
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

      <div className="text-center text-xs text-white/60 mt-12 border-t border-white/20 pt-6">
        © {new Date().getFullYear()} PT Perkebunan Nusantara IV
      </div>
    </footer>
  );
}

/* ================= HALAMAN UTAMA ================= */
export default function ProfilPerusahaan() {
  return (
    <>
      <Navbar />

      {/* ================= PROFIL PERUSAHAAN ================= */}
      <section className="pt-36 pb-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* TEXT */}
          <div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-green-800 mb-6">
              Profil PTPN IV Sawit Langkat
            </h2>

            <div className="space-y-5 text-gray-700 leading-relaxed text-base md:text-lg">
              <p>
                PTPN IV Sawit Langkat merupakan unit usaha strategis di bawah
                naungan <strong>PT Perkebunan Nusantara IV (PTPN IV)</strong> yang
                bergerak di bidang budidaya, pengelolaan, dan pengolahan kelapa
                sawit.
              </p>

              <p>
                Unit usaha ini berlokasi di Kabupaten Langkat, Provinsi Sumatera
                Utara, wilayah dengan kondisi agroklimat yang sangat mendukung
                pengembangan perkebunan kelapa sawit secara berkelanjutan.
              </p>

              <p>
                Sebagai bagian dari Badan Usaha Milik Negara (BUMN) sektor
                perkebunan, PTPN IV Sawit Langkat berperan penting dalam mendukung
                ketahanan ekonomi nasional, penyediaan bahan baku industri, serta
                peningkatan kesejahteraan masyarakat di sekitar wilayah
                operasional.
              </p>
            </div>
          </div>

          {/* IMAGE */}
          <div className="relative">
            <img
              src={ProfilImg}
              alt="Profil PTPN IV Sawit Langkat"
              loading="lazy"
              className="rounded-3xl shadow-xl object-cover w-full h-[420px]"
            />
          </div>

        </div>
      </section>


      <section className="relative bg-gradient-to-b from-white to-green-50 py-28"> <div className="max-w-7xl mx-auto px-6"> {/* Judul */} <h2 className="text-4xl md:text-5xl font-extrabold text-green-800 mb-16 text-center"> Bidang Usaha dan Kegiatan Operasional </h2> {/* Grid */} <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3"> {/* Card 1 */} <div className="group rounded-3xl p-8 bg-white border border-green-100 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"> <div className="w-12 h-12 mb-6 flex items-center justify-center rounded-xl bg-green-100 text-green-700 text-xl"> 🤝 </div> <h3 className="text-xl font-bold text-green-800 mb-4 group-hover:text-green-600 transition"> Pengelolaan Perkebunan Kelapa Sawit </h3> <ul className="space-y-2 text-gray-600 text-sm leading-relaxed list-disc list-inside marker:text-green-600 marker:font-bold"> <li>Perencanaan dan pengembangan lahan perkebunan</li> <li>Pembibitan dan perawatan tanaman kelapa sawit</li> <li>Pemanenan Tandan Buah Segar (TBS) sesuai standar mutu</li> </ul> </div> {/* Card 2 */} <div className="group rounded-3xl p-8 bg-white border border-green-100 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"> <div className="w-12 h-12 mb-6 flex items-center justify-center rounded-xl bg-green-100 text-green-700 text-xl"> 🚀 </div> <h3 className="text-xl font-bold text-green-800 mb-4 group-hover:text-green-600 transition"> Pengolahan Kelapa Sawit </h3> <ul className="space-y-2 text-gray-600 text-sm leading-relaxed list-disc list-inside marker:text-green-600 marker:font-bold"> <li>Pengolahan TBS menjadi Crude Palm Oil (CPO) dan Palm Kernel (PK)</li> <li>Pengoperasian Pabrik Kelapa Sawit (PKS) dengan teknologi yang efisien</li> <li>Pengendalian mutu produk sesuai standar industri dan regulasi nasional</li> </ul> </div> {/* Card 3 */} <div className="group rounded-3xl p-8 bg-white border border-green-100 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"> <div className="w-12 h-12 mb-6 flex items-center justify-center rounded-xl bg-green-100 text-green-700 text-xl"> 👨‍👩‍👧‍👦 </div> <h3 className="text-xl font-bold text-green-800 mb-4 group-hover:text-green-600 transition"> Manajemen Produksi dan Distribusi </h3> <ul className="space-y-2 text-gray-600 text-sm leading-relaxed list-disc list-inside marker:text-green-600 marker:font-bold"> <li>Optimalisasi rantai pasok dari kebun ke pabrik</li> <li>Penerapan sistem manajemen produksi berbasis data </li> <li>Pengendalian mutu produk sesuai standar industri dan regulasi nasional</li> </ul> </div> </div> </div> </section>

      <KonservasiPTPN4 />
      <SustainabilitySection />
      <Footer />
    </>
  );
}
