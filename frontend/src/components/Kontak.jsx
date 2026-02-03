import { useState } from "react";
import { Link } from "react-router-dom";

export default function ContactPage() {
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
      {/* ================= HERO OVERLAY (TETAP PUNYA KAMU) ================= */}
      <section className="relative h-[300px] flex items-center">
        <div className="absolute inset-0 bg-green-900/80"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-8">
          <h1 className="text-white text-4xl font-bold">Perkebunan</h1>
        </div>
      </section>

       {/* ================= CONTACT SECTION ================= */}
      <section className="w-full bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">

          {/* TITLE */}
          <h2 className="text-4xl font-extrabold text-green-700 text-center mb-16">
            Kontak Kami
          </h2>

          {/* CONTENT */}
          <div className="grid lg:grid-cols-3 gap-16">

            {/* LEFT : OFFICE INFO */}
            <div className="lg:col-span-1 space-y-12 text-gray-700">

              {/* Jakarta */}
              <div>
                <h3 className="text-lg font-bold mb-3 relative inline-block">
                  PTPN IV Sawit Langkat
                  <span className="absolute -bottom-1 left-0 w-10 h-[3px] bg-orange-400"></span>
                </h3>

                <h4 className="font-semibold mt-6 mb-2">Kantor PTPN IV Sawit Langkat</h4>
                <p className="leading-relaxed text-sm">
                  Alamat Korespondensi<br />
                  Banjaran Raya<br />
                  Padang Tualang<br />
                  Langkat Regency<br />
                  North Sumatra 20852<br />
                  Indonesia
                </p>

                <div className="mt-4 text-sm space-y-1">
                  <p>
                    <span className="font-medium">Tel:</span> +62 21 2301 119
                  </p>
                  <p>
                    <span className="font-medium">Fax:</span> +62 21 2301 120
                  </p>
                </div>
              </div>

              {/* Medan */}
              <div>
                <h4 className="font-semibold mb-2">Kantor Medan</h4>
                <p className="leading-relaxed text-sm">
                  Gedung Uniplaza, lantai 6 Gedung Timur<br />
                  Jl. Let. Jend. Haryono MT No A-1<br />
                  Medan 20231<br />
                  Sumatra Utara, Indonesia
                </p>

                <div className="mt-4 text-sm space-y-1">
                  <p>
                    <span className="font-medium">Tel:</span> +62 61 4532155 / 388 / 532
                  </p>
                  <p>
                    <span className="font-medium">Fax:</span> +62 61 4532095 / 987
                  </p>
                </div>
              </div>

            </div>

            {/* RIGHT : FORM */}
            <div className="lg:col-span-2 relative">

              {/* decorative bg */}
              <div className="absolute right-0 top-0 w-[500px] h-[500px] bg-green-100 rounded-full blur-3xl opacity-40 -z-10"></div>

              <form className="space-y-6">

                {/* NAME */}
                <div>
                  <label className="block font-medium mb-2">
                    Nama <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Tulis nama Anda."
                    className="w-full rounded-md border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-600"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Batas karakter adalah 30 kata
                  </p>
                </div>

                {/* EMAIL */}
                <div>
                  <label className="block font-medium mb-2">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    placeholder="Tulis alamat email Anda."
                    className="w-full rounded-md border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-600"
                  />
                </div>

                {/* MESSAGE */}
                <div>
                  <label className="block font-medium mb-2">
                    Pesan <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    rows="6"
                    placeholder="Tuliskan pesan Anda."
                    className="w-full rounded-md border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-600 resize-none"
                  ></textarea>
                  <p className="text-xs text-gray-500 mt-1">
                    Batas karakter adalah 200 kata.
                  </p>
                </div>

                {/* BUTTON */}
                <button
                  type="submit"
                  className="inline-flex items-center justify-center bg-orange-400 hover:bg-orange-500 text-white font-semibold px-10 py-3 rounded-full transition duration-300"
                >
                  Kirim
                </button>

              </form>
            </div>

          </div>
        </div>
      </section>

      <div className="w-full h-[450px] rounded-lg overflow-hidden shadow">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3981.497238877156!2d98.2908767090406!3d3.701062896257358!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3030cd4c3ec203c3%3A0x267df8e1a0faded!2sPKS%20PTPN%20IV%20Sawit%20Langkat%20(SAL)!5e0!3m2!1sid!2sid!4v1769649776536!5m2!1sid!2sid"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Lokasi PKS PTPN IV Sawit Langkat"
      ></iframe>
    </div>
    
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