import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Compass,
  HeartPulse,
  Lightbulb,
  ShieldCheck,
  Target,
  UsersRound,
} from "lucide-react";

import { Container } from "@/components/common/container";

export const metadata: Metadata = {
  title: "Misión y visión",
  description:
    "Conoce la misión, visión, política de calidad y objetivos del Sorteo Extraordinario de Colombia.",
};

const objectives = [
  "Aumentar los recursos que se transfieren al sector salud.",
  "Fortalecer la rentabilidad y el uso responsable de los recursos.",
  "Gestionar de manera eficiente los costos y gastos de operación y administración.",
  "Atender con oportunidad las necesidades y cambios del mercado.",
  "Mejorar continuamente los procesos de la organización.",
  "Desarrollar las competencias de las personas que hacen parte del equipo.",
  "Administrar y comercializar los derechos de los sorteos extraordinarios pertenecientes a los entes asociados.",
  "Crear productos y estrategias que respondan a las expectativas de jugadores actuales y potenciales.",
  "Pagar los premios de forma confiable y oportuna.",
];

export default function MisionVisionPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#21105d]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_82%_35%,rgba(246,211,49,0.17),transparent_17%),radial-gradient(circle_at_78%_40%,rgba(104,72,196,0.5),transparent_42%),linear-gradient(110deg,#21105d_40%,#351783_100%)]" />
        <div className="absolute -right-24 -top-32 size-[420px] rounded-full border border-white/10" />
        <div className="absolute -right-8 -top-16 size-[290px] rounded-full border border-[#f6d331]/20" />
        <Container>
          <div className="relative grid min-h-[310px] items-center gap-8 py-14 md:grid-cols-[1.2fr_0.8fr] md:py-16">
            <div className="max-w-2xl">
              <div className="mb-5 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#f6d331]">
                <Compass className="size-4" />
                El Extra · Nuestro rumbo
              </div>
              <h1 className="text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl">
                Misión y visión
              </h1>
              <p className="mt-5 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
                El propósito que orienta nuestro trabajo y la visión que nos
                impulsa a evolucionar junto a Colombia.
              </p>
            </div>
            <div className="relative hidden h-52 items-center justify-center md:flex">
              <div className="absolute size-48 rounded-full border border-[#f6d331]/30" />
              <div className="absolute size-36 rounded-full border border-white/15" />
              <div className="relative flex size-28 items-center justify-center rounded-full bg-gradient-to-br from-[#f8db52] to-[#e9ae08] text-[#21105d] shadow-[0_15px_55px_rgba(246,211,49,0.2)]">
                <Target className="size-12" strokeWidth={1.7} />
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
            <span className="font-semibold text-[#29156f]">Misión y visión</span>
          </nav>
        </Container>
      </div>

      <section className="bg-slate-50 py-14 lg:py-20">
        <Container>
          <div className="grid gap-5 lg:grid-cols-2">
            <article className="relative overflow-hidden rounded-2xl bg-white p-7 shadow-sm ring-1 ring-slate-200 sm:p-9">
              <div className="absolute right-0 top-0 h-1.5 w-28 rounded-bl-full bg-[#d71920]" />
              <div className="flex size-12 items-center justify-center rounded-xl bg-[#d71920]/10 text-[#d71920]">
                <HeartPulse className="size-6" />
              </div>
              <p className="mt-6 text-[10px] font-black uppercase tracking-[0.2em] text-[#d71920]">Nuestro propósito</p>
              <h2 className="mt-2 text-2xl font-black text-[#21105d]">Misión</h2>
              <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                Trabajamos para generar más recursos para la salud mediante la
                promoción y comercialización de loterías y juegos de suerte y
                azar en Colombia. Nuestra experiencia, respaldo y credibilidad
                nos comprometen a ofrecer bienestar y una atención de calidad a
                jugadores, colaboradores y comunidad.
              </p>
            </article>

            <article className="relative overflow-hidden rounded-2xl bg-[#21105d] p-7 shadow-sm sm:p-9">
              <div className="absolute right-0 top-0 h-1.5 w-28 rounded-bl-full bg-[#f6d331]" />
              <div className="flex size-12 items-center justify-center rounded-xl bg-white/10 text-[#f6d331]">
                <Compass className="size-6" />
              </div>
              <p className="mt-6 text-[10px] font-black uppercase tracking-[0.2em] text-[#f6d331]">Hacia dónde vamos</p>
              <h2 className="mt-2 text-2xl font-black text-white">Visión</h2>
              <p className="mt-4 text-sm leading-7 text-white/75 sm:text-base">
                Aspiramos a ser referentes nacionales en loterías y juegos de
                suerte y azar, aportando recursos para la salud. Para lograrlo,
                impulsamos un equipo comprometido y una oferta diversa que
                combine creatividad, innovación, tecnología, eficiencia y
                amabilidad, y que encuentre nuevas formas de brindar alegría a
                nuestros clientes.
              </p>
            </article>
          </div>
        </Container>
      </section>

      <section className="bg-white py-14 lg:py-18">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.22em] text-[#d71920]">Nuestro compromiso</p>
              <h2 className="mt-3 text-3xl font-black leading-tight text-[#21105d] sm:text-4xl">Calidad, confianza y mejora continua.</h2>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                La política institucional guía la forma en que organizamos y
                realizamos nuestros sorteos, atendemos a nuestros públicos y
                fortalecemos el trabajo con nuestros aliados.
              </p>
            </div>
            <div className="space-y-4">
              <article className="flex gap-4 rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#29156f]/10 text-[#29156f]"><BadgeCheck className="size-5" /></div>
                <div>
                  <h3 className="font-extrabold text-[#21105d]">Política de calidad</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">Promovemos sorteos y una comercialización confiables, transparentes y seguras. Buscamos responder a las necesidades de clientes y socios mediante controles adecuados, equipos competentes y la mejora constante de nuestros procesos.</p>
                </div>
              </article>
              <article className="flex gap-4 rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#29156f]/10 text-[#29156f]"><ShieldCheck className="size-5" /></div>
                <div>
                  <h3 className="font-extrabold text-[#21105d]">Gestión del riesgo</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">Identificamos y valoramos los riesgos que pueden afectar los objetivos institucionales para planear respuestas, fortalecer los controles y apoyar la gestión de cada proceso.</p>
                </div>
              </article>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-slate-50 py-14 lg:py-18">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <div className="mx-auto flex size-12 items-center justify-center rounded-xl bg-[#29156f]/10 text-[#29156f]"><Lightbulb className="size-6" /></div>
            <p className="mt-5 text-[10px] font-black uppercase tracking-[0.22em] text-[#d71920]">Cómo avanzamos</p>
            <h2 className="mt-2 text-3xl font-black text-[#21105d] sm:text-4xl">Objetivos de calidad</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">Estos objetivos convierten nuestro propósito institucional en prioridades de trabajo.</p>
          </div>
          <div className="mt-9 grid gap-3 md:grid-cols-2">
            {objectives.map((objective, index) => (
              <div key={objective} className="flex gap-4 rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#29156f]/10 text-[11px] font-black text-[#29156f]">{String(index + 1).padStart(2, "0")}</span>
                <p className="pt-1 text-sm leading-6 text-slate-700">{objective}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-14 lg:py-16">
        <Container>
          <div className="overflow-hidden rounded-2xl bg-[#21105d] px-6 py-9 sm:px-10 lg:flex lg:items-center lg:justify-between lg:px-12">
            <div className="flex max-w-2xl gap-4">
              <div className="hidden size-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#f6d331] sm:flex"><UsersRound className="size-6" /></div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#f6d331]">Conoce nuestra entidad</p>
                <h2 className="mt-2 text-2xl font-black text-white sm:text-3xl">El propósito se construye entre todos.</h2>
                <p className="mt-3 text-sm leading-6 text-white/70">Conoce nuestra trayectoria y las personas que hacen posible el trabajo del EXTRA.</p>
              </div>
            </div>
            <Link href="/el-extra/quienes-somos" className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#f6d331] px-5 py-3 text-xs font-black text-[#21105d] transition hover:bg-yellow-300 lg:mt-0 lg:shrink-0">
              Quiénes somos <ArrowRight className="size-4" />
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
