import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Download,
  FileSpreadsheet,
  FileText,
  Mail,
  Phone,
  UsersRound,
} from "lucide-react";

import { Container } from "@/components/common/container";

export const metadata: Metadata = {
  title: "Directorio",
  description:
    "Consulta los canales institucionales y el directorio de funcionarios del Sorteo Extraordinario de Colombia.",
};

const directoryPdf =
  "https://extradecolombia.com.co/wp-content/uploads/2025/12/EXTRA-DE-COLOMBIA-FUNCIONARIOS-Y-CONTRATISTAS-2025.pdf";
const directorySpreadsheet =
  "https://extradecolombia.com.co/wp-content/uploads/2025/12/FUNCIONARIOS-Y-CONTRATISTAS-2025.xlsx";

export default function DirectorioPage() {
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
                <UsersRound className="size-4" />
                El Extra · Directorio
              </div>
              <h1 className="text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl">
                Estamos aquí para atenderte.
              </h1>
              <p className="mt-5 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
                Encuentra los canales institucionales de contacto y consulta el
                directorio de funcionarios y contratistas publicado por el EXTRA.
              </p>
            </div>
            <div className="relative hidden h-52 items-center justify-center md:flex">
              <div className="absolute size-48 rounded-full border border-[#f6d331]/30" />
              <div className="absolute size-36 rounded-full border border-white/15" />
              <div className="relative flex size-28 items-center justify-center rounded-3xl bg-gradient-to-br from-[#f8db52] to-[#e9ae08] text-[#21105d] shadow-[0_15px_55px_rgba(246,211,49,0.2)]">
                <Building2 className="size-12" strokeWidth={1.8} />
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
            <Link href="/el-extra/quienes-somos" className="hover:text-[#29156f]">El Extra</Link>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#29156f]">Directorio</span>
          </nav>
        </Container>
      </div>

      <section className="bg-white py-14 lg:py-20">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[10px] font-black uppercase tracking-[0.22em] text-[#d71920]">Canales institucionales</p>
            <h2 className="mt-3 text-3xl font-black text-[#21105d] sm:text-4xl">Contacto del Sorteo Extraordinario de Colombia</h2>
            <p className="mt-4 text-sm leading-6 text-slate-600">Comunícate con la entidad o consulta el directorio detallado de funcionarios y contratistas.</p>
          </div>

          <div className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-2">
            <a href="tel:+576014725725" className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-0.5 hover:border-[#29156f]/30 hover:shadow-lg">
              <div className="flex size-12 items-center justify-center rounded-xl bg-[#29156f]/10 text-[#29156f]"><Phone className="size-5" /></div>
              <p className="mt-5 text-[10px] font-black uppercase tracking-[0.18em] text-slate-500">PBX</p>
              <h3 className="mt-1 text-xl font-black text-[#21105d]">+57 (601) 472 5725</h3>
              <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-[#29156f]">Llamar <ArrowRight className="size-4 transition group-hover:translate-x-1" /></span>
            </a>
            <a href="mailto:contactenos@extradecolombia.com.co" className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-0.5 hover:border-[#29156f]/30 hover:shadow-lg">
              <div className="flex size-12 items-center justify-center rounded-xl bg-[#d71920]/10 text-[#d71920]"><Mail className="size-5" /></div>
              <p className="mt-5 text-[10px] font-black uppercase tracking-[0.18em] text-slate-500">Correo institucional</p>
              <h3 className="mt-1 break-all text-lg font-black text-[#21105d] sm:text-xl">contactenos@extradecolombia.com.co</h3>
              <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-[#29156f]">Enviar correo <ArrowRight className="size-4 transition group-hover:translate-x-1" /></span>
            </a>
          </div>
        </Container>
      </section>

      <section className="bg-slate-50 py-14 lg:py-18">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-14">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.22em] text-[#d71920]">Información pública</p>
              <h2 className="mt-3 text-3xl font-black leading-tight text-[#21105d] sm:text-4xl">Directorio de funcionarios y contratistas</h2>
              <p className="mt-4 text-sm leading-7 text-slate-600">Consulta los documentos oficiales disponibles en el portal institucional. Puedes abrir el directorio en PDF o descargar la versión detallada en Excel.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <article className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
                <div className="flex size-11 items-center justify-center rounded-xl bg-[#d71920]/10 text-[#d71920]"><FileText className="size-5" /></div>
                <p className="mt-4 text-[10px] font-black uppercase tracking-[0.16em] text-slate-500">Documento PDF · 2025</p>
                <h3 className="mt-2 text-base font-extrabold text-[#21105d]">Funcionarios y contratistas</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">Consulta el documento publicado por la entidad.</p>
                <a href={directoryPdf} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center justify-center gap-2 rounded-lg bg-[#29156f] px-4 py-3 text-xs font-black text-white transition hover:bg-[#21105d]">Abrir PDF <ArrowRight className="size-4" /></a>
              </article>
              <article className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
                <div className="flex size-11 items-center justify-center rounded-xl bg-[#16804a]/10 text-[#16804a]"><FileSpreadsheet className="size-5" /></div>
                <p className="mt-4 text-[10px] font-black uppercase tracking-[0.16em] text-slate-500">Archivo Excel · 2025</p>
                <h3 className="mt-2 text-base font-extrabold text-[#21105d]">Directorio detallado</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">Descarga la hoja de cálculo de funcionarios y contratistas.</p>
                <a href={directorySpreadsheet} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center justify-center gap-2 rounded-lg border border-[#29156f]/20 px-4 py-3 text-xs font-black text-[#29156f] transition hover:bg-[#29156f]/5">Descargar Excel <Download className="size-4" /></a>
              </article>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-white py-14 lg:py-16">
        <Container>
          <div className="overflow-hidden rounded-2xl bg-[#21105d] px-6 py-9 sm:px-10 lg:flex lg:items-center lg:justify-between lg:px-12">
            <div className="max-w-2xl">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#f6d331]">¿Necesitas más información?</p>
              <h2 className="mt-2 text-2xl font-black text-white sm:text-3xl">Estamos para atenderte.</h2>
              <p className="mt-3 text-sm leading-6 text-white/70">Encuentra otros canales de atención ciudadana del EXTRA.</p>
            </div>
            <Link href="/atencion" className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#f6d331] px-5 py-3 text-xs font-black text-[#21105d] transition hover:bg-yellow-300 lg:mt-0 lg:shrink-0">
              Atención al ciudadano <ArrowRight className="size-4" />
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
