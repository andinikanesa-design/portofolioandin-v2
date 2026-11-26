"use client";

import { useState } from "react";
import ProyekCard from "@/components/ProyekCard";
import { Button } from "@/components/ui/button";

const daftarKategori = ["Semua", "HTML", "CSS", "Javascript", "Next.js"];

export default function FilterProyek({ proyek }) {
  const [kategori, setKategori] = useState("Semua");
  const [kata, setKata] = useState("");

  const hasilFilter = proyek.filter((item) => {
    const cocokKategori = kategori === "Semua" || item.kategori === kategori;
    const cocokKata =
      item.judul.toLowerCase().includes(kata.toLowerCase()) ||
      item.deskripsi.toLowerCase().includes(kata.toLowerCase());
    return cocokKategori && cocokKata;
  });

  return (
    <section className="mt-6">
      {/* Tombol Filter Kategori */}
      <div className="flex flex-wrap gap-2">
        {daftarKategori.map((k) => (
          <Button
            key={k}
            variant={kategori === k ? "default" : "outline"}
            onClick={() => setKategori(k)}
          >
            {k}
          </Button>
        ))}
      </div>

      {/* Input Pencarian */}
      <div className="mt-6">
        <label htmlFor="cari-proyek" className="block text-sm font-semibold text-primary">
          Cari proyek
        </label>
        <input
          id="cari-proyek"
          type="text"
          value={kata}
          onChange={(e) => setKata(e.target.value)}
          placeholder="Contoh: modul 1"
          className="mt-2 w-full max-w-sm rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
        />
        {kata && (
          <div>
            <Button
              variant="link"
              onClick={() => setKata("")}
              className="mt-2 px-0 text-aksen"
            >
              Hapus pencarian
            </Button>
          </div>
        )}
      </div>

      {/* Info Status Filter */}
      <p className="mt-4 text-sm text-muted-foreground">
        Menampilkan {hasilFilter.length} dari {proyek.length} proyek
      </p>
      <p className="mt-2 text-sm text-muted-foreground">
        Kategori terpilih: {kategori}
      </p>

      {/* Daftar Kartu Proyek */}
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {hasilFilter.map((item) => (
          <ProyekCard key={item.id} proyek={item} />
        ))}
      </div>
    </section>
  );
}