import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="mx-auto flex max-w-5xl flex-col items-center gap-8 px-6 py-12 text-center md:flex-row md:items-center md:gap-10 md:text-left">
      {/* Lingkaran foto profil di kiri dengan border merah */}
      <div className="h-44 w-44 shrink-0 overflow-hidden rounded-full border-4 border-red-500 shadow-sm dark:border-red-400">
        <img
          src="andyn.png"
          alt="Foto Profil Andini Oktavia"
          className="h-full w-full object-cover"
        />
      </div>

      {/* Blok teks & tombol di kanan */}
      <div>
        <h1 className="font-serif text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          Halo, saya Andini Oktavia Dyah Putri!
        </h1>

        <p className="mt-3 font-serif text-base text-slate-700 dark:text-slate-300">
          Siswa kelas X SMK, calon Junior Web Developer di Kelas Industri UBIG.
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-3 md:justify-start">
          <Link
            href="#proyek"
            className="rounded-md bg-[#0f172a] px-5 py-2.5 text-sm font-medium text-white transition hover:opacity-90"
          >
            Lihat Proyek
          </Link>

          <Link
            href="#kontak"
            className="rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-800 transition hover:bg-slate-50"
          >
            Hubungi Saya
          </Link>
        </div>
      </div>
    </section>
  );
}