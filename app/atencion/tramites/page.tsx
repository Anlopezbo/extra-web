import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CircleHelp, FileText, UsersRound } from "lucide-react";

import { Container } from "@/components/common/container";
import { InstitutionalPage } from "@/components/common/institutional-page";

export const metadata: Metadata = {
  title: "Trámites",
  description: "Consulta información sobre pago de premios, vinculación de distribuidores y otros trámites del EXTRA.",
};

const procedures = [
  { title: "Pago de premios", description: "Consulta las indicaciones oficiales para hacer efectivo un premio.", icon: FileText },
  { title: "Nuevos distribuidores", description: "Encuentra la información institucional para quienes desean vincularse como distribuidores.", icon: UsersRound },
  { title: "Otros trámites", description: "Revisa los demás procedimientos de atención que publica la entidad.", icon: CircleHelp },
];

export default function TramitesPage() {
  return (
    <InstitutionalPage
      eyebrow="Atención al ciudadano · Información de trámites"
      title="Trámites"
      description="Consulta las orientaciones institucionales para gestiones relacionadas con premios, distribución y otros servicios del EXTRA."
      icon={<FileText className="size-4" />}
      breadcrumbs={[{ label: "Inicio", href: "/" }, { label: "Atención" }, { label: "Trámites" }]}
    >
      <section className="bg-white py-14 lg:py-20">
        <Container>
          <div className="mx-auto max-w-3xl rounded-2xl border border-[#f6d331]/50 bg-[#fffbee] p-6 sm:p-8"><p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#8b6a00]">Información de la entidad</p><h2 className="mt-2 text-xl font-black text-[#21105d]">Orientaciones para el ciudadano</h2><p className="mt-3 text-sm leading-7 text-slate-700">El EXTRA explica en su portal que, por su naturaleza y actividad comercial, no cuenta con trámites administrativos estandarizados como los de una entidad que presta servicios administrativos. Aun así, publica orientaciones de atención sobre algunas gestiones.</p></div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {procedures.map(({ title, description, icon: Icon }) => (
              <article key={title} className="rounded-2xl border border-slate-200 bg-white p-6"><div className="flex size-11 items-center justify-center rounded-xl bg-[#29156f]/10 text-[#29156f]"><Icon className="size-5" /></div><h3 className="mt-5 text-lg font-extrabold text-[#21105d]">{title}</h3><p className="mt-2 min-h-16 text-sm leading-6 text-slate-600">{description}</p><a href="https://extradecolombia.com.co/tramites/" target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 text-xs font-black text-[#29156f]">Consultar guía oficial <ArrowUpRight className="size-4" /></a></article>
            ))}
          </div>
          <p className="mx-auto mt-7 max-w-3xl text-xs leading-5 text-slate-500">Los requisitos y pasos específicos pueden variar según la gestión. Consulta la guía oficial antes de iniciar.</p>
        </Container>
      </section>
      <section className="bg-slate-50 py-12"><Container><div className="flex flex-col gap-3 rounded-2xl bg-[#21105d] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8"><div><p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#f6d331]">¿Necesitas ayuda?</p><h2 className="mt-2 text-xl font-black text-white">Escríbenos o radica una solicitud.</h2></div><div className="flex flex-wrap gap-3"><Link href="/el-extra/contacto" className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-4 py-3 text-xs font-black text-white">Contacto <ArrowRight className="size-4" /></Link><Link href="/atencion/pqrsd" className="inline-flex items-center gap-2 rounded-lg bg-[#f6d331] px-4 py-3 text-xs font-black text-[#21105d]">PQRSD <ArrowRight className="size-4" /></Link></div></div></Container></section>
    </InstitutionalPage>
  );
}
