import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import Profil2 from "../assets/Profil2.png";


export default function Beranda() {
  const [openTentang, setOpenTentang] = useState(false);
  const sliderRef = useRef(null);
  const [berita, setBerita] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/berita")
      .then((res) => setBerita(res.data))
      .catch((err) => console.error(err));
  }, []);





  
  const statistik = [
    { icon: "🗺️", value: "6.475 ", label: "Hektar Perkebunan Milik Perusahaan" },
    { icon: "👨‍🌾", value: "288", label: "Karyawan" },
    { icon: "🌍", value: "1", label: "Perkebunan" },
    { icon: "🏭", value: "1", label: "Pabrik Kelapa Sawit" },
  ];

  const tujuanKami = [
    {
      title: "Menempatkan Kepercayaan Pelanggan Sebagai Prioritas Utama",
      desc: "Kami berkomitmen menghasilkan produk berkualitas tinggi secara konsisten melalui pengendalian mutu yang ketat, peningkatan layanan, serta pemenuhan standar keamanan dan keberlanjutan.",
    },
    {
      title: "Next Gen Operation Untuk Keberlanjutan",
      desc: "Kami membangun kapabilitas proses kerja unggul melalui perbaikan berkelanjutan dan penerapan teknologi digital.",
    },
    {
      title: "SDM Unggul dan Standar Etika Tinggi",
      desc: "Kami mengembangkan organisasi yang adaptif dengan budaya kerja profesional dan berintegritas tinggi.",
    },
    {
      title: "Circular Economy & Bumi Yang Lestari",
      desc: "Kami berperan aktif dalam menjaga kelestarian lingkungan melalui circular economy dan pengurangan emisi.",
    },
    {
      title: "Pengembangan Nilai & Pembangunan Hilirisasi",
      desc: "Kami memperkuat rantai bisnis melalui pengembangan hilirisasi terintegrasi.",
    },
    {
      title: "Kontribusi Dalam Kemandirian Pangan & Energi",
      desc: "Kami mendukung ketahanan pangan dan energi nasional melalui produksi berkelanjutan.",
    },
  ];

  return (
    <div className="w-full">

      {/* ================= NAVBAR ================= */}
      <nav className="absolute top-0 left-0 right-0 z-50 text-white">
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
            {/* DROPDOWN */}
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
              
  <Link
    to="/bisnis"
    className="hover:underline cursor-pointer"
  >
    Bisnis Kami
  </Link>
</li>

<li>
  <Link to="/keberlanjutan" className="hover:underline cursor-pointer">
    Keberlanjutan
  </Link>
</li>     

<li>
  <Link to="/Media" className="hover:underline cursor-pointer">
    Media
  </Link>
</li>     

            <li>
  <Link to="/Kontak" className="hover:underline cursor-pointer">
    Kontak
  </Link>
</li>
          </ul>
        </div>
      </nav>

      {/* ================= HERO ================= */}
     <section className="h-screen relative flex items-center overflow-hidden">
  {/* BACKGROUND IMAGE */}
  <img
    src={Profil2}
    alt="Background PTPN IV"
    className="absolute inset-0 w-full h-full object-cover"
  />

  {/* OVERLAY */}
  <div className="absolute inset-0 bg-black/40"></div>

  {/* CONTENT */}
  <div className="relative z-10 max-w-4xl px-10 text-white">
    <p className="uppercase tracking-widest mb-4 text-sm">
      Salah satu perusahaan kelapa sawit terbesar di Asia
    </p>

    <h1 className="text-5xl font-bold mb-6 leading-tight">
      Meningkatkan kualitas hidup melalui pengembangan sumber daya berkelanjutan.
    </h1>

    <button className="bg-orange-500 px-8 py-3 rounded-full font-semibold hover:bg-orange-600 transition">
      Pelajari Lebih Lanjut
    </button>
  </div>
</section>


     {/* ================= TENTANG KAMI ================= */}
<section className="bg-gray-50 py-28">
  <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-start">

    {/* KIRI */}
    <div>
      <p className="text-green-600 font-semibold uppercase tracking-widest mb-4">
        Tentang Kami
      </p>

      <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800 leading-tight mb-6">
        PTPN IV Sawit Langkat berkomitmen membangun industri kelapa sawit yang
        berkelanjutan, inklusif, dan berdaya saing global.
      </h2>

      <p className="text-gray-600 text-base leading-relaxed mb-8">
        Sebagai bagian dari Holding Perkebunan Nusantara, PTPN IV Sawit Langkat
        menempatkan kemitraan dengan petani, inovasi teknologi, serta tata kelola
        perusahaan yang baik sebagai fondasi utama dalam menjalankan operasional
        bisnis.
      </p>

      {/* Highlight Angka */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
        <div>
          <h3 className="text-3xl font-extrabold text-green-700">1979</h3>
          <p className="text-sm text-gray-600">Tahun Berdiri</p>
        </div>

        <div>
          <h3 className="text-3xl font-extrabold text-green-700">6.475+</h3>
          <p className="text-sm text-gray-600">Hektar Perkebunan</p>
        </div>

        <div>
          <h3 className="text-3xl font-extrabold text-green-700">288+</h3>
          <p className="text-sm text-gray-600">Tenaga Kerja</p>
        </div>
      </div>
    </div>

    {/* KANAN */}
    <div className="space-y-8 text-gray-600 text-sm leading-relaxed">

      <p>
        PTPN IV Sawit Langkat merupakan perusahaan yang bergerak di bidang
        perkebunan dan pengolahan kelapa sawit dengan pendekatan bisnis yang
        bertanggung jawab terhadap lingkungan dan sosial.
      </p>

      <p>
        Aktivitas bisnis mencakup seluruh rantai nilai industri sawit, mulai dari
        pembibitan, penanaman, pemeliharaan, hingga pengolahan Tandan Buah Segar
        (TBS) menjadi minyak sawit mentah (CPO) melalui pabrik berteknologi modern.
      </p>

      <p>
        Dalam menjalankan operasionalnya, perusahaan secara konsisten menerapkan
        prinsip Environmental, Social, and Governance (ESG) untuk memastikan
        keberlanjutan jangka panjang serta kontribusi positif bagi masyarakat
        sekitar dan perekonomian nasional.
      </p>

      {/* Poin Keunggulan */}
      <ul className="space-y-4">
        <li className="flex gap-3">
          <span className="text-green-600 font-bold">✓</span>
          Pengelolaan perkebunan berbasis praktik berkelanjutan
        </li>
        <li className="flex gap-3">
          <span className="text-green-600 font-bold">✓</span>
          Kemitraan strategis dengan petani plasma dan masyarakat lokal
        </li>
        <li className="flex gap-3">
          <span className="text-green-600 font-bold">✓</span>
          Penerapan teknologi modern dan standar mutu internasional
        </li>
        <li className="flex gap-3">
          <span className="text-green-600 font-bold">✓</span>
          Komitmen terhadap tata kelola perusahaan yang transparan
        </li>
      </ul>

      {/* CTA */}
      <div className="pt-4">
        <button className="bg-orange-500 text-white px-8 py-3 rounded-full font-semibold hover:bg-orange-600 transition">
          Pelajari Lebih Lanjut
        </button>
      </div>

    </div>
  </div>
</section>


      {/* ================= TUJUAN KAMI ================= */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-5xl font-extrabold mb-14">Tujuan Kami</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {tujuanKami.map((item, i) => (
              <div key={i} className="p-10 border rounded-2xl shadow hover:shadow-lg">
                <h3 className="text-xl font-bold mb-4 text-green-800">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-24">
  <div className="max-w-7xl mx-auto px-9">
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-14 text-center place-items-center">
      
      {statistik.map((item, i) => (
        <div key={i} className="flex flex-col items-center gap-4">
          <div className="text-5xl">{item.icon}</div>

          <h3 className="text-4xl font-extrabold text-green-700">
            {item.value}
          </h3>

          <p className="text-sm uppercase text-gray-600">
            {item.label}
          </p>
        </div>
      ))}

    </div>
  </div>
</section>

{/* ================= BERITA ================= */}
<section className="bg-white py-24">
  <div className="max-w-7xl mx-auto px-6 relative">

    {/* Header */}
    <div className="flex items-center justify-between mb-10">
      <h2 className="text-5xl font-extrabold">Berita</h2>

      {/* Arrow */}
      <div className="flex gap-3">
        <button
          onClick={() =>
            sliderRef.current.scrollBy({ left: -350, behavior: "smooth" })
          }
          className="w-10 h-10 rounded-full border flex items-center justify-center hover:bg-gray-100"
        >
          ‹
        </button>
        <button
          onClick={() =>
            sliderRef.current.scrollBy({ left: 350, behavior: "smooth" })
          }
          className="w-10 h-10 rounded-full border flex items-center justify-center hover:bg-gray-100"
        >
          ›
        </button>
      </div>
    </div>

    {/* Slider */}
    <div
      ref={sliderRef}
      className="flex gap-8 overflow-x-auto scroll-smooth pb-4"
    >
      {[
        {
          img: "https://www.ptpn4.co.id/storage/berita/cover/QuDJQaMMK0yyNJSKAMzNW04TmESptZOa2XvnGmRp.png",
          title:
            "Gotong Royong BUMN, PTPN Group Salurkan Bantuan dan Layanan Kemanusiaan bagi Korban Banjir",
        },
        {
          img: "https://www.ptpn4.co.id/storage/berita/cover/8UOAd9my6od9eddIothJBoe1DBJjByN93kcRehto.jpg",
          title:
            "Ratusan Petani Binaan PTPN IV Galang Donasi untuk Korban Bencana Aceh",
        },
        {
          img: "https://www.ptpn4.co.id/storage/berita/cover/5A9TrsBbYnrfWLWJEdUGdvI5l13WXKBiUtWaDwtM.png",
          title:
            "PTPN IV Palmo Percepat Pemulihan Pasca Bencana di Wilayah Sumatra",
        },
        {
          img: "https://www.ptpn4.co.id/storage/berita/cover/WzwuaTvwDBuPLNNsHKrcSI72aj1R2Cs9Akec60bw.jpg",
          title:
            "PTPN IV Siapkan Lahan Relokasi Warga Terdampak Bencana Alam",
        },
        {
          img: "https://www.ptpn4.co.id/images/news/cover-news.png",
          title:
            "PTPN IV Perkuat Program TJSL Melalui Bantuan Pendidikan dan UMKM",
        },
        {
          img: "https://pict.sindonews.net/webp/732/pena/news/2024/06/20/717/1400147/tanam-ulang-sawit-di-langkat-ptpn-iv-palmco-pecahkan-rekor-nasional-grx.webp",
          title:
            "Tanam Ulang Sawit Tercepat di Langkat, PTPN IV PalmCo Pecahkan Rekor Nasional",
        },
      ].map((item, i) => (
        <div
          key={i}
          className="
            min-w-[280px] lg:min-w-[320px]
            rounded-2xl overflow-hidden
            shadow-lg
            bg-white
            group
          "
        >
          {/* IMAGE */}
          <div className="relative aspect-[4/3] overflow-hidden bg-gray-200">
            <img
              src={item.img}
              alt={item.title}
              className="
                w-full h-full
                object-cover object-center
                transition-transform duration-700
                group-hover:scale-110
              "
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
          </div>

          {/* TEXT */}
          <div className="p-5">
            <h3 className="font-semibold text-gray-800 text-base leading-snug line-clamp-3">
              {item.title}
            </h3>
          </div>
        </div>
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




    </div>
  );
}
