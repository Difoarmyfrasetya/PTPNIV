import { useState } from "react";
import { Link } from "react-router-dom";
import Profil2 from "../assets/Profil2.png";


/* ================= SUSTAINABILITY SECTION ================= */
function SustainabilitySection() {
  return (
    <section className="relative bg-white py-24 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute right-0 bottom-0 w-[500px] h-[500px] bg-green-100 rounded-full blur-3xl opacity-40"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-6 text-gray-600 leading-relaxed">
          <h2 className="text-4xl font-extrabold text-gray-800">
            Pengelolaan Perkebunan Kelapa Sawit Terintegrasi
          </h2>

          <p>
            Versi rekomendasi (resmi & profesional)

PT Perkebunan Nusantara IV (PTPN IV) Sawit Langkat mengelola perkebunan kelapa sawit yang tersebar di wilayah operasional perusahaan. Selain kebun inti yang dikelola secara langsung, PTPN IV Sawit Langkat juga menjalin kemitraan dengan petani swadaya. Secara keseluruhan, area perkebunan yang dikelola dan didukung melalui kemitraan tersebut mencerminkan komitmen perusahaan dalam meningkatkan produktivitas, kesejahteraan masyarakat, serta keberlanjutan usaha perkebunan kelapa sawit.
          </p>

          <button className="mt-8 rounded-full bg-orange-400 px-10 py-4 text-white font-semibold shadow-lg hover:bg-orange-500 transition">
            Kunjungi Fire Free Alliance
          </button>
        </div>

        <div className="flex flex-col gap-10">
          <img
            src="https://www.ptpn4.co.id/images/about/plantations-image%20%20(3).png"
            alt="Perkebunan"
            className="rounded-2xl shadow-xl h-[280px] object-cover"
          />
          <img
            src="https://www.asianagri.com/wp-content/uploads/2021/08/sustainability-cover.jpg"
            alt="Tim Fire Free"
            className="rounded-2xl shadow-xl h-[280px] object-cover"
          />
        </div>
      </div>
    </section>
  );
}

/* ================= PALM KERNEL FACTORY ================= */
function PalmKernelFactory() {
  return (
   <section className="relative w-full min-h-[520px] flex items-center overflow-hidden">
  {/* IMAGE */}
  <img
    src={Profil2}
    alt="Pabrik Pengolahan Inti Sawit"
    className="absolute inset-0 w-full h-full object-cover"
  />

  {/* OVERLAY */}
  <div className="absolute inset-0 bg-black/60"></div>

  {/* CONTENT */}
  <div className="relative z-10 max-w-7xl mx-auto px-6">
    <div className="max-w-3xl text-white">
      <h1 className="text-4xl md:text-5xl font-extrabold mb-6">
        Pabrik Pengolahan Inti Sawit
      </h1>

      <p className="text-base md:text-lg text-gray-200 leading-relaxed">
        PT Perkebunan Nusantara IV (PTPN IV) Sawit Langkat mengoperasikan 5 unit
        pabrik pengolahan inti sawit yang berperan penting dalam mendukung rantai
        nilai industri kelapa sawit. Pada tahun 2024, pabrik-pabrik tersebut
        berhasil memproduksi lebih dari{" "}
        <span className="font-semibold">139.379 metrik ton</span> Palm Kernel Oil
        (PKO) dengan mengedepankan efisiensi operasional, mutu produk, dan prinsip
        keberlanjutan.
      </p>
    </div>
  </div>
</section>

  );
}

/* ================= MAIN PAGE ================= */
export default function BisnisPerkebunan() {
  const [openTentang, setOpenTentang] = useState(false);

  return (
    <div className="w-full relative">
      {/* ================= NAVBAR ================= */}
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
     

      {/* ================= HERO ================= */}
      <section
        className="relative h-[260px] flex items-center"
        style={{
          backgroundImage:
            "url(https://www.ptpn4.co.id/images/about/Mill-images%20(1).png)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-green-900/80"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-8">
          <h1 className="text-white text-4xl font-bold">Perkebunan</h1>
        </div>
      </section>

      {/* ================= CONTENT ================= */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-20">
          <div>
            <span className="block w-16 h-[2px] bg-orange-400 mb-6"></span>
            <p className="uppercase tracking-widest text-green-700 font-semibold text-sm mb-4">
              Bisnis Kami – Perkebunan
            </p>
          </div>

          <div>
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-800 mb-6">
              Mengelola perkebunan kelapa sawit secara berkelanjutan
            </h2>
            <p className="text-gray-600 leading-relaxed">
             PT Perkebunan Nusantara IV (PTPN IV) Sawit Langkat merupakan bagian dari Holding Perkebunan Nusantara yang mengelola perkebunan kelapa sawit secara terintegrasi dengan mengedepankan prinsip keberlanjutan, produktivitas, dan tata kelola perusahaan yang baik. Dalam menjalankan kegiatan operasionalnya, perusahaan menerapkan praktik terbaik di seluruh rantai bisnis, mulai dari pengelolaan kebun hingga pengolahan hasil, dengan tetap memperhatikan aspek pelestarian lingkungan, efisiensi penggunaan sumber daya, serta kepatuhan terhadap regulasi yang berlaku.

Selain fokus pada kinerja operasional, PTPN IV Sawit Langkat juga berkomitmen menjalankan tanggung jawab sosial perusahaan melalui program kemitraan dan pemberdayaan masyarakat di sekitar wilayah operasional. Perusahaan secara konsisten berupaya meningkatkan kesejahteraan karyawan dan masyarakat, membangun hubungan yang harmonis dengan para pemangku kepentingan, serta memberikan kontribusi nyata terhadap pembangunan ekonomi daerah. Dengan mengintegrasikan aspek ekonomi, sosial, dan lingkungan, PTPN IV Sawit Langkat terus berupaya menciptakan nilai tambah yang berkelanjutan bagi perusahaan dan masyarakat.
            </p>
          </div>
        </div>
      </section>

      {/* ================= EXTRA SECTIONS ================= */}
      <SustainabilitySection />
      <PalmKernelFactory />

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
