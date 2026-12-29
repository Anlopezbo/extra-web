import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  HeartHandshake,
  MapPinned,
  ShieldCheck,
  Sparkles,
  TicketCheck,
  UsersRound,
} from "lucide-react";

import { Container } from "@/components/common/container";

export const metadata: Metadata = {
  title: "Quiénes somos",
  description:
    "Conoce al Sorteo Extraordinario de Colombia, su trayectoria y el trabajo que lo conecta con los colombianos.",
};

const pillars = [
  {
    icon: TicketCheck,
    title: "Una tradición colombiana",
    description:
      "Hace más de 60 años acompañamos a los colombianos con sorteos, premios y momentos que se convierten en parte de sus historias.",
  },
  {
    icon: UsersRound,
    title: "Cerca de las personas",
    description:
      "Nuestra red de distribuidores y canales digitales acerca el EXTRA a jugadores de distintas regiones del país.",
  },
  {
    icon: ShieldCheck,
    title: "Confianza en cada sorteo",
    description:
      "Trabajamos para ofrecer información clara sobre nuestros sorteos, resultados y premios, y para que las personas puedan consultar nuestros canales oficiales.",
  },
  {
    icon: HeartHandshake,
    title: "Compromiso con Colombia",
    description:
      "Como juego de suerte y azar autorizado, hacemos parte de una actividad que contribuye a la financiación del sistema de salud colombiano.",
  },
];

const quickFacts = [
  { value: "+60", label: "años de trayectoria", icon: Award },
  { value: "Nacional", label: "presencia en Colombia", icon: MapPinned },
  { value: "Cada sorteo", label: "una nueva oportunidad", icon: Sparkles },
];

export default function QuienesSomosPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#21105d]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_36%,rgba(246,211,49,0.18),transparent_15%),radial-gradient(circle_at_78%_36%,rgba(104,72,196,0.55),transparent_42%),linear-gradient(110deg,#21105d_42%,#351783_100%)]" />
        <div className="absolute -right-24 -top-32 size-[420px] rounded-full border border-white/10" />
        <div className="absolute -right-8 -top-16 size-[290px] rounded-full border border-[#f6d331]/20" />
        <Container>
          <div className="relative grid min-h-[330px] items-center gap-8 py-14 md:grid-cols-[1.2fr_0.8fr] md:py-16">
            <div className="max-w-2xl">
              <div className="mb-5 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#f6d331]">
                <Sparkles className="size-4" />
                El Extra · Quiénes somos
              </div>
              <h1 className="text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl">
                Somos parte de la historia de Colombia.
              </h1>
              <p className="mt-5 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
                Desde hace más de seis décadas, el Sorteo Extraordinario de Colombia
                reúne tradición, emoción y nuevas oportunidades para miles de
                jugadores en todo el país.
              </p>
            </div>
            <div className="relative hidden h-56 items-center justify-center md:flex">
              <div className="absolute size-52 rounded-full border border-[#f6d331]/35" />
              <div className="absolute size-40 rounded-full border border-white/15" />
              <div className="relative flex size-32 flex-col items-center justify-center rounded-full bg-gradient-to-br from-[#f8db52] to-[#e9ae08] text-center text-[#21105d] shadow-[0_15px_55px_rgba(246,211,49,0.2)]">
                <span className="text-3xl font-black italic tracking-tight">EXTRA</span>
                <span className="mt-1 text-[9px] font-bold uppercase tracking-[0.2em]">de Colombia</span>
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
            <span className="font-semibold text-[#29156f]">Quiénes somos</span>
          </nav>
        </Container>
      </div>

      <section className="bg-white py-14 lg:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.22em] text-[#d71920]">Nuestra identidad</p>
              <h2 className="mt-3 text-3xl font-black leading-tight text-[#21105d] sm:text-4xl">
                Un sorteo con tradición y vocación de país.
              </h2>
            </div>
            <div className="space-y-4 text-sm leading-7 text-slate-600 sm:text-base">
              <p>
                El Sorteo Extraordinario de Colombia es una marca reconocida por
                sus sorteos y por la relación cercana que ha construido con los
                jugadores a lo largo de generaciones. Nuestra historia está hecha
                de ilusión, confianza y miles de historias alrededor de un billete.
              </p>
              <p>
                Hoy mantenemos esa tradición mientras acercamos la información y
                la experiencia de juego a nuevos canales. Aquí puedes conocer
                cómo jugar, consultar el calendario y revisar los resultados en
                los espacios oficiales del EXTRA.
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            {quickFacts.map(({ value, label, icon: Icon }) => (
              <article key={label} className="flex items-center gap-4 rounded-xl border border-slate-200 bg-slate-50 p-5">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#29156f]/10 text-[#29156f]">
                  <Icon className="size-5" />
                </div>
                <div>
                  <p className="text-xl font-black text-[#21105d]">{value}</p>
                  <p className="mt-0.5 text-xs text-slate-500">{label}</p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-slate-50 py-14 lg:py-18">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[10px] font-black uppercase tracking-[0.22em] text-[#d71920]">Lo que nos representa</p>
            <h2 className="mt-3 text-3xl font-black text-[#21105d] sm:text-4xl">Una historia que seguimos construyendo</h2>
            <p className="mt-4 text-sm leading-6 text-slate-600">La experiencia del EXTRA se sostiene en el trabajo de muchas personas y en una relación de confianza con Colombia.</p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {pillars.map(({ icon: Icon, title, description }, index) => (
              <article key={title} className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-0.5 hover:border-[#29156f]/30 hover:shadow-lg sm:p-7">
                <div className="flex items-start gap-4">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#29156f]/10 text-[#29156f] transition group-hover:bg-[#29156f] group-hover:text-white">
                    <Icon className="size-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.16em] text-[#d71920]">0{index + 1}</p>
                    <h3 className="mt-1 text-lg font-extrabold text-[#21105d]">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-14 lg:py-16">
        <Container>
          <div className="overflow-hidden rounded-2xl bg-[#21105d] px-6 py-9 sm:px-10 lg:flex lg:items-center lg:justify-between lg:px-12">
            <div className="max-w-2xl">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#f6d331]">Conoce más</p>
              <h2 className="mt-2 text-2xl font-black text-white sm:text-3xl">Descubre lo que hay detrás del EXTRA.</h2>
              <p className="mt-3 text-sm leading-6 text-white/70">Explora nuestra historia, conoce nuestra misión y visión o consulta cómo participar en los sorteos.</p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3 lg:mt-0 lg:shrink-0">
              <Link href="/el-extra/historia" className="inline-flex items-center gap-2 rounded-lg bg-[#f6d331] px-5 py-3 text-xs font-black text-[#21105d] transition hover:bg-yellow-300">
                Nuestra historia <ArrowRight className="size-4" />
              </Link>
              <Link href="/el-extra/mision-vision" className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-5 py-3 text-xs font-bold text-white transition hover:bg-white/10">
                Misión y visión <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
