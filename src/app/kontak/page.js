"use client";

import { useState } from "react";

export default function KontakPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-bold text-[#c92a2a]">Ada pertanyaan?</p>
        <h1 className="text-3xl font-extrabold text-[#112236] dark:text-white mt-0.5">
          Hubungi Saya
        </h1>
        <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
          Punya pertanyaan atau ingin bekerja sama? Isi formulir berikut.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        {/* Form Kontak */}
        <form
          onSubmit={handleSubmit}
          className="md:col-span-2 bg-white dark:bg-[#1e293b] p-7 rounded-2xl border border-gray-200/80 dark:border-gray-700 shadow-2xs space-y-4"
        >
          <div>
            <label className="block text-xs font-bold text-[#112236] dark:text-gray-200 mb-1.5">
              Nama lengkap
            </label>
            <input
              type="text"
              required
              placeholder="Contoh: Budi Santoso"
              className="w-full px-3.5 py-2 text-xs rounded-md border border-gray-300 dark:border-gray-600 bg-transparent focus:outline-none focus:border-[#c92a2a]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#112236] dark:text-gray-200 mb-1.5">
              Email
            </label>
            <input
              type="email"
              required
              placeholder="nama@contoh.com"
              className="w-full px-3.5 py-2 text-xs rounded-md border border-gray-300 dark:border-gray-600 bg-transparent focus:outline-none focus:border-[#c92a2a]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#112236] dark:text-gray-200 mb-1.5">
              Nomor HP
            </label>
            <input
              type="tel"
              placeholder="081234567890"
              className="w-full px-3.5 py-2 text-xs rounded-md border border-gray-300 dark:border-gray-600 bg-transparent focus:outline-none focus:border-[#c92a2a]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#112236] dark:text-gray-200 mb-1.5">
              Keperluan
            </label>
            <select className="w-full px-3.5 py-2 text-xs rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-[#1e293b] focus:outline-none focus:border-[#c92a2a]">
              <option value="">-- Pilih keperluan --</option>
              <option value="kolaborasi">Kolaborasi Proyek</option>
              <option value="pertanyaan">Pertanyaan Umum</option>
              <option value="lainnya">Lainnya</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#112236] dark:text-gray-200 mb-1.5">
              Pesan
            </label>
            <textarea
              rows={4}
              required
              placeholder="Tulis pesan kamu di sini..."
              className="w-full px-3.5 py-2 text-xs rounded-md border border-gray-300 dark:border-gray-600 bg-transparent focus:outline-none focus:border-[#c92a2a]"
            />
          </div>

          <button
            type="submit"
            className="bg-[#c92a2a] hover:bg-[#a61e1e] text-white text-xs font-semibold px-5 py-2.5 rounded-md transition"
          >
            Kirim Pesan
          </button>

          {submitted && (
            <p className="text-xs text-green-600 dark:text-green-400 font-medium">
              Pesan berhasil dikirim! Terima kasih telah menghubungi.
            </p>
          )}
        </form>

        {/* Kartu Temukan Saya di */}
        <div className="bg-white dark:bg-[#1e293b] p-7 rounded-2xl border border-gray-200/80 dark:border-gray-700 shadow-2xs space-y-3">
          <h2 className="text-base font-bold text-[#112236] dark:text-white">
            Temukan Saya di
          </h2>
          <div className="flex flex-col space-y-2 text-xs font-semibold text-[#c92a2a]">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="hover:underline"
            >
              GitHub
            </a>
            <a
              href="mailto:emailkamu@gmail.com"
              className="hover:underline break-all"
            >
              emailkamu@gmail.com
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}