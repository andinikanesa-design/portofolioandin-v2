import Link from "next/link";
import SkillCard from "@/components/SkillCard";
import { getSkills } from "@/lib/portfolio-data";

export const dynamic = "force-dynamic";

export default async function KeahlianPage() {
  const { skills, usingLocalFallback } = await getSkills();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold text-foreground">
          Keahlian Saya
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Teknologi dan alat yang sedang saya pelajari dan gunakan.
        </p>
      </div>

      {usingLocalFallback ? (
        <p className="text-sm text-muted-foreground">
          Menampilkan daftar keahlian awal. Tambahkan data ke tabel skills di
          Supabase untuk memperbaruinya.
        </p>
      ) : null}

      {skills.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {skills.map((skill) => (
            <Link
              key={skill.id ?? skill.slug ?? skill.nama}
              href={`/keahlian/${skill.slug}`}
              className="block rounded-xl transition hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <SkillCard nama={skill.nama} level={skill.level} />
            </Link>
          ))}
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">
          Belum ada keahlian yang ditambahkan.
        </p>
      )}
    </div>
  );
}
