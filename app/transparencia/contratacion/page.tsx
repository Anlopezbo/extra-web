import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BriefcaseBusiness, FileText } from "lucide-react";

import { Container } from "@/components/common/container";
import { InstitutionalPage } from "@/components/common/institutional-page";

export const metadata: Metadata = {
  title: "Contratación",
  description: "Consulta los procesos contractuales del Sorteo Extraordinario de Colombia.",
};

const categories = [
  {
    title: "Contratación directa",
    count: 8,
    id: 4,
    description: "Procesos de contratación directa publicados por la entidad.",
  },
  {
    title: "Invitaciones públicas",
    count: 10,
    id: 2,
    description: "Invitaciones y oportunidades abiertas para participar en procesos contractuales.",
  },
];

export default function ContratacionPage() {
  return (
    <InstitutionalPage
      eyebrow="Transparencia · Gestión contractual"
      title="Contratación"
      description="Consulta los procesos de contratación y las invitaciones públicas del Sorteo Extraordinario de Colombia."
      icon={<BriefcaseBusiness className="size-4" />}
      breadcrumbs={[{ label: "Inicio", href: "/" }, { label: "Transparencia" }, { label: "Contratación" }]}
    >
      <section className="bg-white py-14 lg:py-20">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[10px] font-black uppercase tracking-[0.22em] text-[#d71920]">Procesos publicados</p>
            <h2 className="mt-3 text-3xl font-black text-[#21105d] sm:text-4xl">Explora las modalidades</h2>
            <p className="mt-4 text-sm leading-6 text-slate-600">El portal institucional agrupa sus publicaciones en estas categorías.</p>
          </div>
          <div className="mx-auto mt-10 grid max-w-4xl gap-5 md:grid-cols-2">
            {categories.map(({ title, count, id, description }) => (
              <a key={id} href={`https://extradecolombia.com.co/contratacion/?idCat=${id}`} target="_blank" rel="noreferrer" className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-0.5 hover:border-[#29156f]/30 hover:shadow-lg sm:p-8">
                <div className="flex items-center justify-between">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-[#29156f]/10 text-[#29156f]"><FileText className="size-5" /></div>
                  <span className="rounded-full bg-[#f6d331]/25 px-3 py-1 text-xs font-black text-[#21105d]">{count} publicaciones</span>
                </div>
                <h3 className="mt-5 text-xl font-black text-[#21105d]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-xs font-black uppercase tracking-wide text-[#29156f]">Consultar procesos <ArrowUpRight className="size-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span>
              </a>
            ))}
          </div>
          <p className="mx-auto mt-7 max-w-4xl text-xs leading-5 text-slate-500">Las publicaciones y documentos de cada proceso se consultan en el catálogo oficial de contratación.</p>
        </Container>
      </section>
      <section className="bg-slate-50 py-14">
        <Container>
          <div className="flex flex-col gap-4 rounded-2xl bg-[#21105d] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#f6d331]">Más información pública</p>
              <h2 className="mt-2 text-xl font-black text-white">Consulta el Centro de documentos</h2>
            </div>
            <Link href="/transparencia/centro-documentos" className="inline-flex items-center gap-2 rounded-lg bg-[#f6d331] px-5 py-3 text-xs font-black text-[#21105d] transition hover:bg-yellow-300">Ir al centro <ArrowRight className="size-4" /></Link>
          </div>
        </Container>
      </section>
    </InstitutionalPage>
  );
}
