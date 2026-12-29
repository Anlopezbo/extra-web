import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CircleHelp, FileText, MessageSquareText } from "lucide-react";

import { Container } from "@/components/common/container";
import { InstitutionalPage } from "@/components/common/institutional-page";

export const metadata: Metadata = {
  title: "PQRSD",
  description: "Radica o consulta una petición, queja, reclamo, sugerencia o denuncia ante el EXTRA.",
};

const officialPqrsd = "https://extradecolombia.com.co/pqrsd/";
const requestTypes = ["Pregunta", "Queja", "Reclamo", "Sugerencia", "Solicitud de información pública", "Denuncia"];

export default function PqrsdPage() {
  return (
    <InstitutionalPage
      eyebrow="Atención al ciudadano · PQRSD"
      title="Tu solicitud es importante."
      description="Radica una petición, queja, reclamo, sugerencia o denuncia, o consulta el estado de una solicitud ya enviada."
      icon={<MessageSquareText className="size-4" />}
      breadcrumbs={[{ label: "Inicio", href: "/" }, { label: "Atención" }, { label: "PQRSD" }]}
    >
      <section className="bg-white py-14 lg:py-20">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
            <div><p className="text-[10px] font-black uppercase tracking-[0.22em] text-[#d71920]">Canal de atención</p><h2 className="mt-3 text-3xl font-black leading-tight text-[#21105d] sm:text-4xl">Escoge el tipo de solicitud</h2><p className="mt-4 text-sm leading-7 text-slate-600">El formulario institucional permite presentar una solicitud formal o anónima y seleccionar el asunto que mejor corresponda.</p><a href={officialPqrsd} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#29156f] px-5 py-3 text-xs font-black text-white transition hover:bg-[#21105d]">Ir al formulario oficial <ArrowUpRight className="size-4" /></a></div>
            <div className="grid gap-3 sm:grid-cols-2">
              {requestTypes.map((type, index) => (
                <div key={type} className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4"><span className={`flex size-9 shrink-0 items-center justify-center rounded-lg text-xs font-black ${index % 2 === 0 ? "bg-[#29156f]/10 text-[#29156f]" : "bg-[#f6d331]/25 text-[#806100]"}`}>{String(index + 1).padStart(2, "0")}</span><span className="text-sm font-bold text-[#21105d]">{type}</span></div>
              ))}
            </div>
          </div>
        </Container>
      </section>
      <section className="bg-slate-50 py-14 lg:py-18">
        <Container>
          <div className="grid gap-5 md:grid-cols-2">
            <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"><div className="flex size-11 items-center justify-center rounded-xl bg-[#29156f]/10 text-[#29156f]"><FileText className="size-5" /></div><p className="mt-5 text-[10px] font-black uppercase tracking-[0.18em] text-[#d71920]">Presentar una solicitud</p><h3 className="mt-2 text-xl font-black text-[#21105d]">Formal o anónima</h3><p className="mt-3 text-sm leading-6 text-slate-600">Elige la modalidad en el formulario oficial y sigue sus instrucciones. Allí se solicitan los datos requeridos para el tipo de radicación seleccionado.</p><a href={officialPqrsd} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-xs font-black text-[#29156f]">Abrir PQRSD <ArrowUpRight className="size-4" /></a></article>
            <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"><div className="flex size-11 items-center justify-center rounded-xl bg-[#d71920]/10 text-[#d71920]"><CircleHelp className="size-5" /></div><p className="mt-5 text-[10px] font-black uppercase tracking-[0.18em] text-[#d71920]">Seguimiento</p><h3 className="mt-2 text-xl font-black text-[#21105d]">Consulta el estado de tu PQRSD</h3><p className="mt-3 text-sm leading-6 text-slate-600">El portal oficial cuenta con un módulo para consultar el avance de una solicitud. Ten a la mano los datos que allí se solicitan.</p><a href={officialPqrsd} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-xs font-black text-[#29156f]">Ir a consulta oficial <ArrowUpRight className="size-4" /></a></article>
          </div>
          <p className="mt-6 text-xs leading-5 text-slate-500">La radicación y el seguimiento se realizan en el sitio oficial. Esta página te dirige a ese canal para que uses su formulario vigente.</p>
        </Container>
      </section>
      <section className="bg-white py-12">
        <Container><div className="flex flex-col gap-3 rounded-2xl bg-[#21105d] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8"><div><p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#f6d331]">¿Tienes una duda antes de escribir?</p><h2 className="mt-2 text-xl font-black text-white">Revisa las preguntas frecuentes</h2></div><Link href="/atencion/preguntas-frecuentes" className="inline-flex items-center gap-2 rounded-lg bg-[#f6d331] px-5 py-3 text-xs font-black text-[#21105d] transition hover:bg-yellow-300">Ver respuestas <ArrowRight className="size-4" /></Link></div></Container>
      </section>
    </InstitutionalPage>
  );
}
