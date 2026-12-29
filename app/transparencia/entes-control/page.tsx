import type { Metadata } from "next";
import { ArrowUpRight, Building2, Landmark, UsersRound } from "lucide-react";

import { Container } from "@/components/common/container";
import { InstitutionalPage } from "@/components/common/institutional-page";

export const metadata: Metadata = {
  title: "Entes de control",
  description: "Conoce los organismos externos e instancias internas de control relacionados con EXTRADEC.",
};

const externalEntities = [
  { name: "Superintendencia Nacional de Salud", short: "Supersalud", description: "Inspecciona, vigila y controla el recaudo y la aplicación de los recursos del monopolio de juegos de suerte y azar.", href: "https://www.supersalud.gov.co/" },
  { name: "Contraloría General de la República", short: "Control fiscal", description: "Vigila la gestión fiscal de la administración y de particulares o entidades que manejan fondos o bienes públicos.", href: "https://www.contraloria.gov.co/" },
  { name: "Procuraduría General de la Nación", short: "Ministerio Público", description: "Vela por el correcto ejercicio de las funciones de los servidores públicos mediante sus funciones preventiva, de intervención y disciplinaria.", href: "https://www.procuraduria.gov.co/" },
  { name: "Contaduría General de la Nación", short: "Contabilidad pública", description: "Lleva, uniforma y consolida la contabilidad general de la Nación y define normas contables para el sector público.", href: "https://www.contaduria.gov.co/" },
  { name: "Consejo Nacional de Juegos de Suerte y Azar", short: "CNJSA", description: "Vigila el cumplimiento de las reglas aplicables a las modalidades territoriales de juegos de suerte y azar.", href: "https://cnjsa.coljuegos.gov.co/" },
  { name: "Ministerio de Hacienda y Crédito Público", short: "Hacienda nacional", description: "Coordina la política macroeconómica y fiscal, y gestiona los recursos públicos de la Nación.", href: "https://www.minhacienda.gov.co/" },
];

const internalEntities = [
  { name: "Revisoría fiscal", description: "Ejerce las funciones de fiscalización asignadas por el Código de Comercio y las demás normas aplicables a la sociedad." },
  { name: "Junta Directiva", description: "La Junta de Socios actúa como Junta Directiva y orienta el control, las políticas y el cumplimiento de los objetivos de la empresa." },
];

export default function EntesControlPage() {
  return (
    <InstitutionalPage
      eyebrow="Transparencia · Vigilancia y control"
      title="Entes de control"
      description="Conoce las entidades externas y las instancias internas que ejercen funciones de vigilancia y control relacionadas con el EXTRA."
      icon={<Landmark className="size-4" />}
      breadcrumbs={[{ label: "Inicio", href: "/" }, { label: "Transparencia" }, { label: "Entes de control" }]}
    >
      <section className="bg-white py-14 lg:py-20">
        <Container>
          <div className="flex items-end justify-between gap-6">
            <div className="max-w-2xl"><p className="text-[10px] font-black uppercase tracking-[0.22em] text-[#d71920]">Vigilancia externa</p><h2 className="mt-3 text-3xl font-black text-[#21105d] sm:text-4xl">Entidades de control</h2><p className="mt-4 text-sm leading-6 text-slate-600">Consulta la labor general de cada organismo y visita su sitio institucional.</p></div>
            <div className="hidden size-12 items-center justify-center rounded-xl bg-[#29156f]/10 text-[#29156f] sm:flex"><Building2 className="size-5" /></div>
          </div>
          <div className="mt-9 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {externalEntities.map(({ name, short, description, href }) => (
              <article key={name} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
                <p className="text-[10px] font-black uppercase tracking-[0.16em] text-[#d71920]">{short}</p>
                <h3 className="mt-2 text-lg font-extrabold leading-snug text-[#21105d]">{name}</h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">{description}</p>
                <a href={href} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-xs font-black uppercase tracking-wide text-[#29156f] hover:text-[#d71920]">Sitio oficial <ArrowUpRight className="size-4" /></a>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <section className="bg-slate-50 py-14 lg:py-18">
        <Container>
          <div className="mx-auto max-w-2xl text-center"><p className="text-[10px] font-black uppercase tracking-[0.22em] text-[#d71920]">Control interno</p><h2 className="mt-3 text-3xl font-black text-[#21105d] sm:text-4xl">Instancias de la organización</h2><p className="mt-4 text-sm leading-6 text-slate-600">El portal oficial también describe estas responsabilidades dentro del EXTRA.</p></div>
          <div className="mx-auto mt-9 grid max-w-4xl gap-4 md:grid-cols-2">
            {internalEntities.map(({ name, description }) => (
              <article key={name} className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7"><div className="flex size-11 items-center justify-center rounded-xl bg-[#f6d331]/25 text-[#8b6a00]"><UsersRound className="size-5" /></div><h3 className="mt-4 text-lg font-extrabold text-[#21105d]">{name}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{description}</p></article>
            ))}
          </div>
        </Container>
      </section>
    </InstitutionalPage>
  );
}
