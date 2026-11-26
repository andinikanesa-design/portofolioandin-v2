import Hero from "@/components/Hero";
import SkillCard from "@/components/SkillCard";
import { getSkills } from "@/lib/portfolio-data";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function Home() {
  const { skills, usingLocalFallback } = await getSkills();

  return (
    <div className="min-h-screen pb-16 transition-colors">
      <Hero />

      <section id="keahlian" className="mx-auto mt-4 max-w-5xl">
        <h2 className="mb-4 text-base font-bold text-foreground md:text-lg">
          Keahlian
        </h2>

        {usingLocalFallback ? (
          <p className="mb-4 text-sm text-muted-foreground">
            Menampilkan daftar keahlian awal. Tambahkan data ke tabel skills di
            Supabase untuk memperbaruinya.
          </p>
        ) : null}

        {skills.length > 0 ? (
          <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
            {skills.slice(0, 6).map((skill) => (
              <SkillCard
                key={skill.id ?? skill.slug ?? skill.nama}
                nama={skill.nama}
                level={skill.level}
              />
            ))}
          </div>
        ) : (
          <p className="mb-5 text-sm text-muted-foreground">
            Belum ada keahlian yang ditambahkan.
          </p>
        )}

        <Link
          href="/keahlian"
          className="inline-flex rounded-md bg-primary px-3.5 py-1.5 text-xs font-medium text-primary-foreground transition hover:opacity-90"
        >
          Lihat semua keahlian
        </Link>
      </section>
    </div>
  );
}
