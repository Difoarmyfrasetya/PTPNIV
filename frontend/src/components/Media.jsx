import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

/* ================= DATA ================= */
const mediaData = [
  {
    title:
      "Curi Sawit PTPN IV hingga 3 Ton Sehari, 7 Warga di Langkat Ditangkap",
    image:
      "https://akcdn.detik.net.id/community/media/visual/2024/10/26/kasubbid-penmas-akbp-sonny-siregar-saat-merilis-kasus-pencurian-sawit-foto-dok-polda-sumut_169.jpeg?w=700&q=90",
  },
  {
    title:
      "Groundbreaking Hunian Tetap Korban Banjir Batang Toru Dimulai, Pemerintah Gandeng PTPN IV",
    image:
      "https://www.ptpn4.co.id/images/news/media/gambar-media%20(5).png",
  },
  {
    title:
      "Pondok Rangkul, Upaya Memulihkan Luka Batin Pascabanjir Batangtoru",
    image:
      "https://www.ptpn4.co.id/storage/berita/cover/f14VSOenVgQrCE0GfnYLuUHfMRtHeRtY4r6LJpOD.jpg",
  },
  {
    title:
      "Terobos Zona Rawan, Serikat Pekerja PTPN IV Bantu Warga Terdampak...",
    image:
      "https://www.ptpn4.co.id/storage/berita/cover/WzwuaTvwDBuPLNNsHKrcSI72aj1R2Cs9Akec60bw.jpg",
  },
  {
    title:
      "Sambungkan Senyum, Semangat Belajar Anak-anak Korban Banjir...",
    image:
      "https://www.ptpn4.co.id/storage/berita/cover/BjzR5Of7WXDLWb5nTcwiCQuR7Y3V6WvSsW2tawQR.jpg",
  },
  {
    title:
      "Lagi! 1.222 Petani Binaan PalmCo Raih Sertifikasi RSPO",
    image:
      "https://www.ptpn4.co.id/storage/berita/cover/20w7dDpumSamPJQ391cjXEjViXnXRfitKMTUltrm.jpg",
  },
];

export default function Media() {
  const [openTentang, setOpenTentang] = useState(false);

  return (
    <>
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
         
                           <li className="px-6 py-3 hover:bg-gray-100 cursor-pointer">
                             Penghargaan
                           </li>
         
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

      {/* ================= MEDIA SECTION ================= */}
      <section className="relative bg-[#0b4f55] py-28">
        {/* background blur */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute right-0 top-1/3 w-[600px] h-[600px] bg-emerald-400/20 blur-[140px] rounded-full"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6">
          {/* Header */}
          <div className="mb-14 flex items-end justify-between">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">
              Media & Kegiatan
            </h2>

            <button className="hidden md:flex items-center gap-2 text-white/80 hover:text-white transition">
              Lihat Semua
              <ArrowUpRight size={18} />
            </button>
          </div>

          {/* Grid */}
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {mediaData.map((item, i) => (
              <article
                key={i}
                className="group relative h-[360px] rounded-[28px] overflow-hidden bg-white/5 backdrop-blur-xl border border-white/10"
              >
                {/* image */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />

                {/* overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>

                {/* content */}
                <div className="relative h-full p-6 flex flex-col justify-end">
                  <h3 className="text-white text-xl font-semibold leading-snug line-clamp-3">
                    {item.title}
                  </h3>

                  <div className="mt-4 flex items-center gap-2 text-sm text-white/70 opacity-0 translate-y-4 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
                    <span>Baca selengkapnya</span>
                    <ArrowUpRight size={16} />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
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



    </>
  );
} 