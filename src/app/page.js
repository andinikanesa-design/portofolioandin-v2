import Hero from '@/components/Hero';
import Link from 'next/link';

const keahlianData = [
  { nama: 'HTML', level: 'Level: Menengah' },
  { nama: 'CSS', level: 'Level: Menengah' },
  { nama: 'Git dan GitHub', level: 'Level: Dasar' },
  { nama: 'Desain poster dengan Canva', level: 'Level: Mahir' },
  { nama: 'JavaScript', level: 'Level: Dasar' },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8fafc] dark:bg-slate-900 pb-16 transition-colors">
      <Hero />

      <section id="keahlian" className="max-w-5xl mx-auto px-6 mt-4">
        <h2 className="text-base md:text-lg font-bold text-[#0f2942] dark:text-sky-300 mb-4">
          Keahlian
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-5">
          {keahlianData.map((skill, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-slate-800 p-4 rounded-md border border-slate-200 dark:border-slate-700 shadow-2xs"
            >
              <h3 className="font-semibold text-slate-800 dark:text-white text-xs md:text-sm mb-1">
                {skill.nama}
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {skill.level}
              </p>
            </div>
          ))}
        </div>

        <Link
          href="#keahlian"
          className="inline-block bg-[#0f2942] text-white px-3.5 py-1.5 rounded text-xs font-medium hover:bg-[#1a3f63] transition"
        >
          Lihat semua keahlian
        </Link>
      </section>
    </main>
  );
}