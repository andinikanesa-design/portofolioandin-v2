import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { getSkillBySlug } from "@/lib/portfolio-data";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const skill = await getSkillBySlug(slug);

  if (!skill) {
    return { title: "Keahlian tidak ditemukan" };
  }

  return { title: skill.nama };
}

export default async function DetailKeahlian({ params }) {
  const { slug } = await params;
  const skill = await getSkillBySlug(slug);

  if (!skill) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-3xl space-y-6 py-10">
      <Button
        render={<Link href="/keahlian" />}
        variant="link"
        className="px-0"
      >
        &larr; Kembali ke daftar keahlian
      </Button>

      <Card>
        <CardHeader>
          <CardTitle className="text-3xl md:text-4xl">{skill.nama}</CardTitle>
          {skill.level ? (
            <Badge variant="outline" className="w-fit">
              Tingkat kemahiran: {skill.level}
            </Badge>
          ) : null}
        </CardHeader>
        {skill.deskripsi ? (
          <CardContent>
            <Separator className="mb-4" />
            <p className="leading-relaxed text-muted-foreground">
              {skill.deskripsi}
            </p>
          </CardContent>
        ) : null}
      </Card>
    </main>
  );
}
