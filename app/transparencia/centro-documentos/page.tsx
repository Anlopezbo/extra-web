import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, FileText, FolderOpen, Search } from "lucide-react";

import { Container } from "@/components/common/container";

export const metadata: Metadata = {
  title: "Centro de documentos",
  description:
    "Consulta las categorías de documentos, normas, formatos e informes institucionales del Sorteo Extraordinario de Colombia.",
};

const officialDocuments = "https://extradecolombia.com.co/centro-de-documentos/";

const categories = [
  { name: "Convocatorias", count: 1, id: 20, accent: "bg-[#fff4cc] text-[#8b6800]" },
  { name: "Formatos", count: 3, id: 50, accent: "bg-[#e8f3ff] text-[#175a9b]" },
  { name: "Normativa", count: 4, id: 6, accent: "bg-[#f2ecff] text-[#5937a8]" },
  { name: "Ofertas de empleo", count: 1, id: 18, accent: "bg-[#e8f7ef] text-[#167044]" },
  { name: "Plan de premios", count: 3, id: 49, accent: "bg-[#fff0e8] text-[#b54d15]" },
  { name: "Políticas, lineamientos y manuales", count: 11, id: 14, accent: "bg-[#fcebed] text-[#b51f2b]" },
  { name: "Procesos y procedimientos", count: 2, id: 19, accent: "bg-[#e8f5f5] text-[#176f71]" },
  { name: "Proyectos de normas para comentarios", count: 1, id: 40, accent: "bg-[#eff2f7] text-[#40516d]" },
  { name: "Rendición de cuentas", count: null, id: 8, accent: "bg-[#f1efff] text-[#4f46a5]" },
  { name: "Reportes de control interno", count: 4, id: 7, accent: "bg-[#eaf1fc] text-[#315c9a]" },
  { name: "Resultados en PDF", count: null, id: 33, accent: "bg-[#fff1f0] text-[#b3382c]" },
  { name: "SARLAFT", count: 2, id: 16, accent: "bg-[#eaf6ee] text-[#32774a]" },
  { name: "Secretaría General", count: 1, id: 48, accent: "bg-[#f4eff9] text-[#704b85]" },
  { name: "Transparencia", count: 7, id: 4, accent: "bg-[#edf3fb] text-[#244f86]" },
];

export default function CentroDocumentosPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#21105d]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_40%,rgba(246,211,49,0.16),transparent_18%),radial-gradient(circle_at_76%_45%,rgba(104,72,196,0.5),transparent_43%),linear-gradient(110deg,#21105d_42%,#351783_100%)]" />
        <div className="absolute -right-24 -top-32 size-[420px] rounded-full border border-white/10" />
        <div className="absolute -right-8 -top-16 size-[290px] rounded-full border border-[#f6d331]/20" />
        <Container>
          <div className="relative grid min-h-[320px] items-center gap-8 py-14 md:grid-cols-[1.2fr_0.8fr] md:py-16">
            <div className="max-w-2xl">
              <div className="mb-5 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#f6d331]">
                <FolderOpen className="size-4" />
                Transparencia · Documentación pública
              </div>
              <h1 className="text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl">
                Centro de documentos.
              </h1>
              <p className="mt-5 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
                Encuentra documentos institucionales organizados por tema:
                normativa, formatos, informes, políticas y más.
              </p>
            </div>
            <div className="relative hidden h-52 items-center justify-center md:flex">
              <div className="absolute size-48 rounded-full border border-[#f6d331]/30" />
              <div className="absolute size-36 rounded-full border border-white/15" />
              <div className="relative flex size-28 items-center justify-center rounded-3xl bg-gradient-to-br from-[#f8db52] to-[#e9ae08] text-[#21105d] shadow-[0_15px_55px_rgba(246,211,49,0.2)]">
                <FileText className="size-12" strokeWidth={1.8} />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <div className="border-b border-slate-200 bg-white">
        <Container>
          <nav aria-label="Ruta de navegación" className="flex h-12 items-center gap-2 overflow-x-auto whitespace-nowrap text-xs text-slate-500">
            <Link href="/" className="hover:text-[#29156f]">Inicio</Link>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#29156f]">Transparencia</span>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#29156f]">Centro de documentos</span>
          </nav>
        </Container>
      </div>

      <section className="bg-white py-14 lg:py-20">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[10px] font-black uppercase tracking-[0.22em] text-[#d71920]">Consulta por categoría</p>
            <h2 className="mt-3 text-3xl font-black text-[#21105d] sm:text-4xl">¿Qué documento estás buscando?</h2>
            <p className="mt-4 text-sm leading-6 text-slate-600">
              Explora las colecciones publicadas por la entidad. Cada categoría
              te lleva al catálogo institucional para consultar o descargar sus archivos.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map(({ name, count, id, accent }) => (
              <a
                key={id}
                href={`${officialDocuments}?idCat=${id}`}
                target="_blank"
                rel="noreferrer"
                className="group flex min-h-40 flex-col rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-[#29156f]/30 hover:shadow-lg sm:p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${accent}`}>
                    <FolderOpen className="size-5" />
                  </div>
                  <ArrowUpRight className="mt-1 size-4 text-slate-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#29156f]" />
                </div>
                <h3 className="mt-5 text-base font-extrabold leading-snug text-[#21105d]">{name}</h3>
                <p className="mt-2 text-xs text-slate-500">
                  {count === null ? "Ver documentos disponibles" : `${count} ${count === 1 ? "documento publicado" : "documentos publicados"}`}
                </p>
              </a>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl bg-slate-50 p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="flex gap-4">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#29156f]/10 text-[#29156f]"><Search className="size-5" /></div>
              <div>
                <h3 className="font-extrabold text-[#21105d]">¿No encuentras lo que necesitas?</h3>
                <p className="mt-1 text-sm leading-6 text-slate-600">Abre el catálogo completo del portal institucional y revisa todas sus publicaciones.</p>
              </div>
            </div>
            <a href={officialDocuments} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#29156f] px-5 py-3 text-xs font-black text-white transition hover:bg-[#21105d]">
              Ver catálogo oficial <ArrowRight className="size-4" />
            </a>
          </div>
        </Container>
      </section>

      <section className="bg-slate-50 py-14 lg:py-16">
        <Container>
          <div className="overflow-hidden rounded-2xl bg-[#21105d] px-6 py-9 sm:px-10 lg:flex lg:items-center lg:justify-between lg:px-12">
            <div className="max-w-2xl">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#f6d331]">Información pública</p>
              <h2 className="mt-2 text-2xl font-black text-white sm:text-3xl">Conoce más sobre la gestión del EXTRA.</h2>
              <p className="mt-3 text-sm leading-6 text-white/70">Consulta la sección de transparencia y sus contenidos institucionales.</p>
            </div>
            <Link href="/transparencia/informacion-institucional" className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#f6d331] px-5 py-3 text-xs font-black text-[#21105d] transition hover:bg-yellow-300 lg:mt-0 lg:shrink-0">
              Ver información institucional <ArrowRight className="size-4" />
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
