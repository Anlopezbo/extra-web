import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CalendarDays, FileText, TicketCheck, UsersRound } from "lucide-react";

import { Container } from "@/components/common/container";
import { InstitutionalPage } from "@/components/common/institutional-page";

export const metadata: Metadata = {
  title: "Información de interés",
  description: "Accede a resultados, planes de premios, calendario y demás información útil del EXTRA.",
};

const resources = [
  { title: "Resultados", description: "Consulta los resultados publicados de los sorteos.", href: "/resultados", external: false, label: "Sorteos", icon: TicketCheck },
  { title: "Planes de premios", description: "Revisa las modalidades de premio y condiciones de cada sorteo.", href: "/juega/plan-de-premios", external: false, label: "Juego", icon: FileText },
  { title: "Calendario de sorteos", description: "Consulta las fechas programadas para los próximos sorteos.", href: "/juega/calendario", external: false, label: "Juego", icon: CalendarDays },
  { title: "Reglamento de promocionales", description: "Revisa los términos y condiciones de las promociones vigentes.", href: "https://extradecolombia.com.co/promocionales/", external: true, label: "Reglamento", icon: FileText },
  { title: "Distribuidores", description: "Encuentra canales y puntos de distribución del EXTRA.", href: "/juega/distribuidores", external: false, label: "Compra", icon: UsersRound },
  { title: "Conoce nuestro billete", description: "Consulta las características del billete y sus elementos de seguridad.", href: "https://extradecolombia.com.co/nuestro-billete/", external: true, label: "Billete", icon: TicketCheck },
  { title: "Compra en línea", description: "Conoce los distribuidores virtuales disponibles en el portal institucional.", href: "https://extradecolombia.com.co/distribuidoresvirtuales/", external: true, label: "Compra", icon: ArrowRight },
];

export default function InformacionInteresPage() {
  return (
    <InstitutionalPage
      eyebrow="Atención al ciudadano · Recursos útiles"
      title="Información de interés"
      description="Accede de forma rápida a contenidos y servicios del EXTRA que pueden ayudarte a jugar, consultar o resolver tus dudas."
      icon={<FileText className="size-4" />}
      breadcrumbs={[{ label: "Inicio", href: "/" }, { label: "Atención" }, { label: "Información de interés" }]}
    >
      <section className="bg-white py-14 lg:py-20">
        <Container>
          <div className="mx-auto max-w-2xl text-center"><p className="text-[10px] font-black uppercase tracking-[0.22em] text-[#d71920]">Accesos rápidos</p><h2 className="mt-3 text-3xl font-black text-[#21105d] sm:text-4xl">Encuentra lo que buscas</h2><p className="mt-4 text-sm leading-6 text-slate-600">Seleccionamos recursos de juego, compra y consulta que el portal institucional destaca.</p></div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {resources.map(({ title, description, href, external, label, icon: Icon }) => {
              const card = <><div className="flex items-center justify-between"><div className="flex size-11 items-center justify-center rounded-xl bg-[#29156f]/10 text-[#29156f]"><Icon className="size-5" /></div><span className="text-[10px] font-bold uppercase tracking-wide text-slate-400">{label}</span></div><h3 className="mt-5 text-lg font-extrabold text-[#21105d]">{title}</h3><p className="mt-2 min-h-12 text-sm leading-6 text-slate-600">{description}</p><span className="mt-5 inline-flex items-center gap-2 text-xs font-black text-[#29156f]">{external ? "Abrir sitio oficial" : "Ver información"}{external ? <ArrowUpRight className="size-4" /> : <ArrowRight className="size-4 transition group-hover:translate-x-1" />}</span></>;
              return external ? <a key={title} href={href} target="_blank" rel="noreferrer" className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-[#29156f]/30 hover:shadow-lg sm:p-6">{card}</a> : <Link key={title} href={href} className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-[#29156f]/30 hover:shadow-lg sm:p-6">{card}</Link>;
            })}
          </div>
        </Container>
      </section>
      <section className="bg-slate-50 py-12"><Container><div className="flex flex-col gap-3 rounded-2xl bg-[#21105d] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8"><div><p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#f6d331]">Atención al ciudadano</p><h2 className="mt-2 text-xl font-black text-white">¿Necesitas radicar una solicitud?</h2></div><Link href="/atencion/pqrsd" className="inline-flex items-center gap-2 rounded-lg bg-[#f6d331] px-5 py-3 text-xs font-black text-[#21105d] transition hover:bg-yellow-300">Ir a PQRSD <ArrowRight className="size-4" /></Link></div></Container></section>
    </InstitutionalPage>
  );
}
