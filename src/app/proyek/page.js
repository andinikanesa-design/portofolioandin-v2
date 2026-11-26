import FilterProyek from "@/components/Filterproyek";
import { getProjects } from "@/lib/portfolio-data";

export const dynamic = "force-dynamic";

export default async function ProyekPage() {
  const projects = await getProjects();

  return (
    <div className="min-h-screen py-10 transition-colors">
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-1.5 text-2xl font-bold text-foreground md:text-3xl">
          Proyek Saya
        </h1>
        <p className="text-sm text-muted-foreground">
          Kumpulan hasil belajar saya di Kelas Industri UBIG. Klik kartu proyek
          untuk melihat detailnya.
        </p>

        {projects.length > 0 ? (
          <FilterProyek proyek={projects} />
        ) : (
          <p className="mt-6 text-sm text-muted-foreground">
            Belum ada proyek yang ditambahkan.
          </p>
        )}
      </div>
    </div>
  );
}
