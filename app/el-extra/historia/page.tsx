import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Building2,
  CalendarDays,
  Landmark,
  MapPinned,
  ScrollText,
  Sparkles,
  TicketCheck,
} from "lucide-react";

import { Container } from "@/components/common/container";

export const metadata: Metadata = {
  title: "Nuestra historia",
  description:
    "Conoce los principales hitos en la historia del Sorteo Extraordinario de Colombia desde su creación en 1968.",
};

const milestones = [
  {
    year: "1968",
    date: "7 de diciembre",
    title: "Nace el Sorteo Extraordinario de Colombia",
    description:
      "Se constituye la sociedad para realizar sorteos extraordinarios junto con las loterías socias. En sus primeros años la integraron entidades de Atlántico, Bogotá, Bolívar, Cúcuta, Pereira, Medellín y Risaralda.",
    icon: TicketCheck,
    tone: "red",
  },
  {
    year: "1972 – 1996",
    date: "Nuevas alianzas regionales",
    title: "La sociedad se transforma con sus socios",
    description:
      "A lo largo de este periodo se vincularon las loterías de Nariño, Córdoba, Tolima y el Sorteo Extraordinario de Armenia 100 años. Bogotá y Medellín se retiraron en 1975.",
    icon: MapPinned,
    tone: "yellow",
  },
  {
    year: "1993",
    date: "Evolución institucional",
    title: "Se actualiza su naturaleza jurídica",
    description:
      "La organización adopta la naturaleza de empresa industrial y comercial del Estado de segundo grado, manteniendo su forma de sociedad comercial de responsabilidad limitada.",
    icon: Landmark,
    tone: "blue",
  },
  {
    year: "2000",
    date: "Nueva estructura societaria",
    title: "Se consolida como empresa filial de sus socios",
    description:
      "La sociedad pasa a ser filial de empresas industriales y comerciales del Estado, entidades territoriales y entidades descentralizadas que participan como socias.",
    icon: Building2,
    tone: "purple",
  },
];

const roles = [
  {
    title: "Organizar sorteos extraordinarios",
    description:
      "Gestionamos los derechos de los sorteos que corresponden a los entes asociados y coordinamos su realización conforme a las reglas aplicables.",
    icon: CalendarDays,
  },
  {
    title: "Operar y comercializar juegos autorizados",
    description:
      "Administramos, organizamos y comercializamos modalidades de lotería y juegos de suerte y azar permitidas por la ley, directamente o con aliados.",
    icon: ScrollText,
  },
  {
    title: "Acercar el juego y sus premios a Colombia",
    description:
      "Trabajamos con canales y sistemas de distribución para que los jugadores puedan participar y recibir sus premios de manera confiable.",
    icon: Award,
  },
];

export default function HistoriaPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#21105d]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_82%_35%,rgba(246,211,49,0.17),transparent_17%),radial-gradient(circle_at_78%_40%,rgba(104,72,196,0.5),transparent_42%),linear-gradient(110deg,#21105d_40%,#351783_100%)]" />
        <div className="absolute -right-24 -top-32 size-[420px] rounded-full border border-white/10" />
        <div className="absolute -right-8 -top-16 size-[290px] rounded-full border border-[#f6d331]/20" />
        <Container>
          <div className="relative grid min-h-[320px] items-center gap-8 py-14 md:grid-cols-[1.2fr_0.8fr] md:py-16">
            <div className="max-w-2xl">
              <div className="mb-5 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#f6d331]">
                <Sparkles className="size-4" />
                El Extra · Desde 1968
              </div>
              <h1 className="text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl">
                Una historia que sigue avanzando.
              </h1>
              <p className="mt-5 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
                Desde su creación, el Sorteo Extraordinario de Colombia ha
                evolucionado junto a sus entidades socias para mantener viva la
                tradición de los sorteos extraordinarios.
              </p>
            </div>
            <div className="relative hidden h-52 items-center justify-center md:flex">
              <div className="absolute size-48 rounded-full border border-[#f6d331]/30" />
              <div className="absolute size-36 rounded-full border border-white/15" />
              <div className="relative flex size-28 items-center justify-center rounded-full bg-gradient-to-br from-[#f8db52] to-[#e9ae08] text-[#21105d] shadow-[0_15px_55px_rgba(246,211,49,0.2)]">
                <span className="text-3xl font-black">1968</span>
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
            <span className="font-semibold text-[#29156f]">Historia</span>
          </nav>
        </Container>
      </div>

      <section className="bg-white py-14 lg:py-20">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[10px] font-black uppercase tracking-[0.22em] text-[#d71920]">Nuestra trayectoria</p>
            <h2 className="mt-3 text-3xl font-black text-[#21105d] sm:text-4xl">Hitos de una historia compartida</h2>
            <p className="mt-4 text-sm leading-6 text-slate-600">Estos momentos resumen la creación y evolución institucional del Sorteo Extraordinario de Colombia.</p>
          </div>

          <div className="relative mx-auto mt-12 max-w-4xl">
            <div className="absolute bottom-6 left-[27px] top-6 w-px bg-gradient-to-b from-[#d71920] via-[#29156f]/30 to-[#f6c400] md:left-1/2" />
            <div className="space-y-7 md:space-y-9">
              {milestones.map(({ year, date, title, description, icon: Icon, tone }, index) => {
                const color = tone === "red"
                  ? "bg-[#d71920] text-white"
                  : tone === "yellow"
                    ? "bg-[#f6d331] text-[#21105d]"
                    : tone === "blue"
                      ? "bg-[#29156f] text-white"
                      : "bg-[#5937a8] text-white";
                return (
                  <article key={year} className={`relative grid gap-4 pl-16 md:grid-cols-2 md:gap-12 md:pl-0 ${index % 2 === 0 ? "" : "md:[&>div:first-child]:order-2"}`}>
                    <div className={`absolute left-0 top-5 z-10 flex size-14 items-center justify-center rounded-2xl border-4 border-white shadow-md md:left-1/2 md:-translate-x-1/2 ${color}`}>
                      <Icon className="size-5" />
                    </div>
                    <div className={`rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 ${index % 2 === 0 ? "md:col-start-1 md:text-right" : "md:col-start-2"}`}>
                      <div className={`flex items-center gap-3 ${index % 2 === 0 ? "md:justify-end" : ""}`}>
                        <span className="text-2xl font-black tracking-tight text-[#29156f]">{year}</span>
                        <span className="rounded-full bg-[#29156f]/8 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-[#29156f]">{date}</span>
                      </div>
                      <h3 className="mt-3 text-lg font-extrabold text-[#21105d]">{title}</h3>
                      <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-slate-50 py-14 lg:py-18">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.22em] text-[#d71920]">Nuestro propósito</p>
              <h2 className="mt-3 text-3xl font-black leading-tight text-[#21105d] sm:text-4xl">Tradición con una labor institucional.</h2>
              <p className="mt-4 text-sm leading-7 text-slate-600">El trabajo del EXTRA reúne a sus entidades socias alrededor de la gestión de sorteos extraordinarios y de otras actividades de juego autorizadas.</p>
              <Link href="/el-extra/quienes-somos" className="mt-6 inline-flex items-center gap-2 text-xs font-black uppercase tracking-wide text-[#29156f] transition hover:text-[#d71920]">
                Conoce quiénes somos <ArrowRight className="size-4" />
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {roles.map(({ title, description, icon: Icon }, index) => (
                <article key={title} className={`rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 ${index === 0 ? "sm:col-span-2" : ""}`}>
                  <div className="flex size-11 items-center justify-center rounded-xl bg-[#29156f]/10 text-[#29156f]"><Icon className="size-5" /></div>
                  <h3 className="mt-4 text-base font-extrabold text-[#21105d]">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-white py-14 lg:py-16">
        <Container>
          <div className="overflow-hidden rounded-2xl bg-[#21105d] px-6 py-9 sm:px-10 lg:flex lg:items-center lg:justify-between lg:px-12">
            <div className="max-w-2xl">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#f6d331]">Seguimos construyendo futuro</p>
              <h2 className="mt-2 text-2xl font-black text-white sm:text-3xl">Conoce el propósito que nos guía.</h2>
              <p className="mt-3 text-sm leading-6 text-white/70">Nuestra misión y visión reúnen las prioridades que orientan el trabajo del EXTRA.</p>
            </div>
            <Link href="/el-extra/mision-vision" className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#f6d331] px-5 py-3 text-xs font-black text-[#21105d] transition hover:bg-yellow-300 lg:mt-0 lg:shrink-0">
              Misión y visión <ArrowRight className="size-4" />
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
