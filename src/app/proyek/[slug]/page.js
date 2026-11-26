import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { getProjectBySlug } from "@/lib/portfolio-data";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return { title: "Proyek tidak ditemukan" };
  }

  return {
    title: project.judul,
    description: project.deskripsi,
  };
}

export default async function DetailProyek({ params }) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="mx-auto w-full max-w-4xl py-10 md:py-16">
      <Button
        render={<Link href="/proyek" />}
        variant="link"
        className="px-0"
      >
        &larr; Kembali ke daftar proyek
      </Button>

      <Card className="mt-6 overflow-hidden">
        {project.gambar_url ? (
          <div className="relative aspect-[16/9] bg-muted">
            <Image
              src={project.gambar_url}
              alt={`Gambar ${project.judul}`}
              fill
              priority
              sizes="(max-width: 896px) 100vw, 896px"
              unoptimized
              className="object-cover"
            />
          </div>
        ) : null}

        <CardHeader>
          {project.kategori ? (
            <Badge className="w-fit">{project.kategori}</Badge>
          ) : null}
          <CardTitle className="text-2xl md:text-3xl">
            {project.judul}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          {project.ringkasan ? (
            <p className="leading-7 text-muted-foreground">
              {project.ringkasan}
            </p>
          ) : null}
          <Separator />
          <p className="leading-7 text-muted-foreground">{project.deskripsi}</p>
          {Array.isArray(project.hal_yang_dipelajari) &&
          project.hal_yang_dipelajari.length > 0 ? (
            <section>
              <h2 className="mb-3 font-semibold">Yang Saya Pelajari</h2>
              <ul className="list-inside list-disc space-y-2 text-muted-foreground">
                {project.hal_yang_dipelajari.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ) : null}
          <Button render={<Link href="/proyek" />} variant="outline">
            Lihat semua proyek
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}
