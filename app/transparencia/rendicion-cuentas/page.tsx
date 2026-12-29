import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChartNoAxesCombined, FileText, Landmark } from "lucide-react";

import { Container } from "@/components/common/container";
import { InstitutionalPage } from "@/components/common/institutional-page";

export const metadata: Metadata = {
  title: "Rendición de cuentas",
  description: "Consulta informes presupuestales y estados financieros publicados por el EXTRA.",
};

const collections = [
  { title: "Ejecución presupuestal anual", count: 5, id: 11, description: "Documentos de seguimiento a la ejecución anual del presupuesto." },
  { title: "Estados financieros", count: 20, id: 9, description: "Estados e informes financieros publicados por la entidad." },
  { title: "Presupuesto general asignado", count: 5, id: 10, description: "Información del presupuesto asignado para la gestión institucional." },
];

export default function RendicionCuentasPage() {
  return (
    <InstitutionalPage
      eyebrow="Transparencia · Gestión y resultados"
      title="Rendición de cuentas"
      description="Accede a la información presupuestal y financiera que el EXTRA publica para dar cuenta de su gestión."
      icon={<ChartNoAxesCombined className="size-4" />}
      breadcrumbs={[{ label: "Inicio", href: "/" }, { label: "Transparencia" }, { label: "Rendición de cuentas" }]}
    >
      <section className="bg-white py-14 lg:py-20">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[10px] font-black uppercase tracking-[0.22em] text-[#d71920]">Información financiera</p>
            <h2 className="mt-3 text-3xl font-black text-[#21105d] sm:text-4xl">Consulta las publicaciones</h2>
            <p className="mt-4 text-sm leading-6 text-slate-600">El sitio institucional presenta los documentos en tres colecciones.</p>
          </div>
          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {collections.map(({ title, count, id, description }, index) => (
              <a key={id} href={`https://extradecolombia.com.co/centro-de-documentos/?idCat=${id}`} target="_blank" rel="noreferrer" className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-0.5 hover:border-[#29156f]/30 hover:shadow-lg">
                <div className={`flex size-12 items-center justify-center rounded-xl ${index === 0 ? "bg-[#29156f]/10 text-[#29156f]" : index === 1 ? "bg-[#d71920]/10 text-[#d71920]" : "bg-[#f6d331]/25 text-[#8b6a00]"}`}><FileText className="size-5" /></div>
                <p className="mt-5 text-[10px] font-black uppercase tracking-[0.16em] text-slate-500">{count} documentos</p>
                <h3 className="mt-2 text-lg font-extrabold text-[#21105d]">{title}</h3>
                <p className="mt-2 min-h-12 text-sm leading-6 text-slate-600">{description}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-xs font-black uppercase tracking-wide text-[#29156f]">Ver documentos <ArrowUpRight className="size-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span>
              </a>
            ))}
          </div>
          <div className="mt-8 rounded-2xl border border-[#f6d331]/50 bg-[#fffbee] p-5 sm:p-6">
            <div className="flex gap-3"><Landmark className="mt-0.5 size-5 shrink-0 text-[#8b6a00]" /><p className="text-sm leading-6 text-slate-700">Los enlaces llevan a las publicaciones oficiales. Allí puedes revisar los documentos disponibles en cada categoría.</p></div>
          </div>
        </Container>
      </section>
      <section className="bg-slate-50 py-14">
        <Container>
          <div className="flex flex-col gap-4 rounded-2xl bg-[#21105d] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div><p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#f6d331]">Consulta relacionada</p><h2 className="mt-2 text-xl font-black text-white">Explora las demás publicaciones institucionales</h2></div>
            <Link href="/transparencia/centro-documentos" className="inline-flex items-center gap-2 rounded-lg bg-[#f6d331] px-5 py-3 text-xs font-black text-[#21105d] transition hover:bg-yellow-300">Centro de documentos <ArrowRight className="size-4" /></Link>
          </div>
        </Container>
      </section>
    </InstitutionalPage>
  );
}
