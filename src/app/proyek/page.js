'use client';

import { useState } from 'react';

const proyekList = [
  {
    id: 1,
    kategori: 'HTML',
    judul: 'My First Profile',
    deskripsi: 'Halaman profil pertama saya, dibuat saat awal belajar struktur HTML.',
    gambar: "proyek1.png",
  },
  {
    id: 2,
    kategori: 'CSS',
    judul: 'Responsive Profile',
    deskripsi: 'Proyek latihan halaman profil yang responsif menggunakan CSS.',
    gambar: "proyek2.png",
  },
  {
    id: 3,
    kategori: 'JavaScript',
    judul: 'Interactive Portfolio',
    deskripsi: 'Proyek JavaScript kecil tempat saya melatih interaksi halaman.',
    gambar: "proyek3.png",
  },
];

const filters = ['Semua', 'HTML', 'CSS', 'JavaScript', 'Next.js'];

export default function ProyekPage() {
  const [selectedKategori, setSelectedKategori] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProyek = proyekList.filter((item) => {
    const matchKategori =
      selectedKategori === 'Semua' || item.kategori === selectedKategori;
    const matchSearch =
      item.judul.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.deskripsi.toLowerCase().includes(searchQuery.toLowerCase());
    return matchKategori && matchSearch;
  });

  return (
    <main className="min-h-screen bg-[#f8fafc] dark:bg-slate-900 py-10 px-6 transition-colors">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-2xl md:text-3xl font-bold text-[#0f2942] dark:text-sky-300 mb-1.5">
          Proyek Saya
        </h1>
        <p className="text-slate-600 dark:text-slate-300 text-xs md:text-sm mb-5">
          Kumpulan hasil belajar saya di Kelas Industri UBIG. Klik kartu proyek untuk melihat detailnya.
        </p>

        {/* Tombol Filter */}
        <div className="flex flex-wrap gap-2 mb-4">
          {filters.map((kategori) => (
            <button
              key={kategori}
              onClick={() => setSelectedKategori(kategori)}
              className={`px-3 py-1 rounded text-xs font-medium transition ${
                selectedKategori === kategori
                  ? 'bg-[#0f2942] text-white'
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-100'
              }`}
            >
              {kategori}
            </button>
          ))}
        </div>

        {/* Input Cari Proyek */}
        <div className="mb-3 max-w-xs">
          <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-300 mb-1">
            Cari proyek
          </label>
          <input
            type="text"
            placeholder="Contoh: kalkulator"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-3 py-1.5 text-xs bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded text-slate-800 dark:text-white focus:outline-none focus:border-[#0f2942]"
          />
        </div>

        {/* Counter Proyek */}
        <p className="text-[11px] text-slate-500 dark:text-slate-400 mb-5">
          Menampilkan {filteredProyek.length} dari {proyekList.length} proyek
        </p>

        {/* Kartu Proyek */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {filteredProyek.map((proyek) => (
            <div
              key={proyek.id}
              className="bg-white dark:bg-slate-800 rounded-md border border-slate-200 dark:border-slate-700 overflow-hidden shadow-2xs hover:shadow-md transition cursor-pointer"
            >
              <div className="h-36 bg-[#0f172a] overflow-hidden">
                <img
                  src={proyek.gambar}
                  alt={proyek.judul}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4">
                <span className="inline-block bg-amber-100 text-amber-800 text-[10px] font-semibold px-2 py-0.5 rounded mb-2">
                  {proyek.kategori}
                </span>
                <h2 className="font-bold text-slate-800 dark:text-white text-sm mb-1">
                  {proyek.judul}
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">
                  {proyek.deskripsi}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}