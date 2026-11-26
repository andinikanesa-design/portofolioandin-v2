export default function KeahlianPage() {
  const skills = [
    { name: "HTML", level: "Menengah", desc: "Struktur halaman web semantik dan aksesibel." },
    { name: "CSS", level: "Menengah", desc: "Styling layout responsif dengan Flexbox, Grid, dan Tailwind CSS." },
    { name: "JavaScript", level: "Menengah", desc: "Manipulasi DOM, logika interaktif, dan ES6+." },
    { name: "React & Next.js", level: "Menengah", desc: "Membangun aplikasi web modern berbasis komponen dan App Router." },
    { name: "Git dan GitHub", level: "Dasar", desc: "Version control, branching, dan kolaborasi repositori." },
    { name: "Figma", level: "Dasar", desc: "Perancangan wireframe dan desain antarmuka UI." },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold text-[#112236] dark:text-white">
          Keahlian Saya
        </h1>
        <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
          Teknologi dan alat yang sedang saya pelajari dan gunakan.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {skills.map((skill) => (
          <div
            key={skill.name}
            className="bg-white dark:bg-[#1e293b] p-6 rounded-xl border border-gray-200/80 dark:border-gray-700 shadow-2xs space-y-2"
          >
            <h2 className="font-bold text-base text-[#112236] dark:text-white">
              {skill.name}
            </h2>
            <p className="text-xs font-medium text-[#c92a2a]">
              Level: {skill.level}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
              {skill.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}