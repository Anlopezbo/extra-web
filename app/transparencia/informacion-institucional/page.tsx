import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, FileText, Landmark, Network, ScrollText, Sparkles, UsersRound } from "lucide-react";

import { Container } from "@/components/common/container";
import { InstitutionalPage } from "@/components/common/institutional-page";

export const metadata: Metadata = {
  title: "Información institucional",
  description: "Encuentra la información institucional del Sorteo Extraordinario de Colombia y sus rutas públicas.",
};

const sections = [
  { title: "Quiénes somos", description: "Conoce el perfil institucional y el propósito del EXTRA.", href: "/el-extra/quienes-somos", icon: Building2, label: "El Extra" },
  { title: "Misión y visión", description: "Consulta los principios y objetivos que orientan la gestión.", href: "/el-extra/mision-vision", icon: Sparkles, label: "El Extra" },
  { title: "Historia", description: "Recorre los principales hitos de la organización desde su creación.", href: "/el-extra/historia", icon: ScrollText, label: "El Extra" },
  { title: "Organización", description: "Revisa la estructura institucional y los documentos oficiales disponibles.", href: "/el-extra/organizacion", icon: Network, label: "El Extra" },
  { title: "Directorio", description: "Consulta los canales institucionales y el directorio publicado.", href: "/el-extra/directorio", icon: UsersRound, label: "El Extra" },
  { title: "Centro de documentos", description: "Explora publicaciones por categoría y accede al catálogo oficial.", href: "/transparencia/centro-documentos", icon: FileText, label: "Transparencia" },
];

export default function InformacionInstitucionalPage() {
  return (
    <InstitutionalPage
      eyebrow="Transparencia · Conoce la entidad"
      title="Información institucional"
      description="Encuentra en un solo lugar la información sobre la identidad, el propósito, la trayectoria y la organización del Sorteo Extraordinario de Colombia."
      icon={<Landmark className="size-4" />}
      breadcrumbs={[{ label: "Inicio", href: "/" }, { label: "Transparencia" }, { label: "Información institucional" }]}
    >
      <section className="bg-white py-14 lg:py-20">
        <Container>
          <div className="mx-auto max-w-2xl text-center"><p className="text-[10px] font-black uppercase tracking-[0.22em] text-[#d71920]">Conoce al EXTRA</p><h2 className="mt-3 text-3xl font-black text-[#21105d] sm:text-4xl">Información clave de la entidad</h2><p className="mt-4 text-sm leading-6 text-slate-600">Accede a cada tema en su página correspondiente.</p></div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sections.map(({ title, description, href, icon: Icon, label }) => (
              <Link key={href} href={href} className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-[#29156f]/30 hover:shadow-lg sm:p-6">
                <div className="flex items-center justify-between"><div className="flex size-11 items-center justify-center rounded-xl bg-[#29156f]/10 text-[#29156f]"><Icon className="size-5" /></div><span className="text-[10px] font-bold uppercase tracking-wide text-slate-400">{label}</span></div>
                <h3 className="mt-5 text-lg font-extrabold text-[#21105d]">{title}</h3><p className="mt-2 min-h-12 text-sm leading-6 text-slate-600">{description}</p><span className="mt-4 inline-flex items-center gap-2 text-xs font-black text-[#29156f]">Ver información <ArrowRight className="size-4 transition group-hover:translate-x-1" /></span>
              </Link>
            ))}
          </div>
        </Container>
      </section>
      <section className="bg-slate-50 py-14">
        <Container>
          <div className="flex flex-col gap-4 rounded-2xl bg-[#21105d] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8"><div><p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#f6d331]">Rendición y control</p><h2 className="mt-2 text-xl font-black text-white">Consulta cómo se informa y vigila la gestión</h2></div><Link href="/transparencia/rendicion-cuentas" className="inline-flex items-center gap-2 rounded-lg bg-[#f6d331] px-5 py-3 text-xs font-black text-[#21105d] transition hover:bg-yellow-300">Rendición de cuentas <ArrowRight className="size-4" /></Link></div>
        </Container>
      </section>
    </InstitutionalPage>
  );
}
