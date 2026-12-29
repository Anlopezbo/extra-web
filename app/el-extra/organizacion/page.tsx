import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Building2,
  Download,
  FileText,
  Landmark,
  Network,
  UsersRound,
} from "lucide-react";

import { Container } from "@/components/common/container";

export const metadata: Metadata = {
  title: "Organización",
  description:
    "Conoce la estructura institucional del Sorteo Extraordinario de Colombia y consulta sus documentos oficiales.",
};

const officialsUrl =
  "https://extradecolombia.com.co/wp-content/uploads/2023/08/Funcionarios.pdf";
const chartUrl =
  "https://extradecolombia.colombiavip.com/wp-content/uploads/2018/07/Presentaci%C3%B3n1.jpg";

const levels = [
  {
    number: "01",
    title: "Entidades socias",
    subtitle: "Asamblea de socios",
    description:
      "Las entidades asociadas participan en las decisiones de la sociedad y orientan su desarrollo institucional.",
    icon: UsersRound,
    style: "border-[#f6d331] bg-[#fff9dc] text-[#21105d]",
  },
  {
    number: "02",
    title: "Dirección y gobierno",
    subtitle: "Junta directiva",
    description:
      "La instancia directiva acompaña la orientación y el seguimiento de la gestión de la organización.",
    icon: Landmark,
    style: "border-[#d9d1f0] bg-[#f4f1fb] text-[#29156f]",
  },
  {
    number: "03",
    title: "Gestión institucional",
    subtitle: "Gerencia y equipos de trabajo",
    description:
      "La gerencia y sus equipos desarrollan la operación, los servicios y las funciones que hacen posible la misión del EXTRA.",
    icon: Building2,
    style: "border-[#f1c9cb] bg-[#fff3f3] text-[#a91019]",
  },
];

export default function OrganizacionPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#21105d]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_40%,rgba(246,211,49,0.16),transparent_18%),radial-gradient(circle_at_76%_45%,rgba(104,72,196,0.5),transparent_43%),linear-gradient(110deg,#21105d_42%,#351783_100%)]" />
        <div className="absolute -right-24 -top-32 size-[420px] rounded-full border border-white/10" />
        <div className="absolute -right-8 -top-16 size-[290px] rounded-full border border-[#f6d331]/20" />
        <Container>
          <div className="relative grid min-h-[320px] items-center gap-8 py-14 md:grid-cols-[1.2fr_0.8fr] md:py-16">
            <div className="max-w-2xl">
              <div className="mb-5 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#f6d331]">
                <Network className="size-4" />
                El Extra · Organización
              </div>
              <h1 className="text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl">
                Una organización que trabaja en equipo.
              </h1>
              <p className="mt-5 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
                Conoce cómo se articulan las instancias de gobierno y gestión
                del Sorteo Extraordinario de Colombia para cumplir su propósito.
              </p>
            </div>
            <div className="relative hidden h-52 items-center justify-center md:flex">
              <div className="absolute size-48 rounded-full border border-[#f6d331]/30" />
              <div className="absolute size-36 rounded-full border border-white/15" />
              <div className="relative flex size-28 items-center justify-center rounded-3xl bg-gradient-to-br from-[#f8db52] to-[#e9ae08] text-[#21105d] shadow-[0_15px_55px_rgba(246,211,49,0.2)]">
                <Network className="size-12" strokeWidth={1.8} />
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
            <span className="font-semibold text-[#29156f]">Organización</span>
          </nav>
        </Container>
      </div>

      <section className="bg-white py-14 lg:py-20">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[10px] font-black uppercase tracking-[0.22em] text-[#d71920]">Estructura institucional</p>
            <h2 className="mt-3 text-3xl font-black text-[#21105d] sm:text-4xl">Así se organiza el EXTRA</h2>
            <p className="mt-4 text-sm leading-6 text-slate-600">
              Una estructura que conecta a las entidades socias con la dirección
              y la gestión diaria de la organización.
            </p>
          </div>

          <div className="mx-auto mt-12 max-w-4xl">
            {levels.map(({ number, title, subtitle, description, icon: Icon, style }, index) => (
              <div key={number}>
                <article className={`grid gap-4 rounded-2xl border p-5 shadow-sm sm:grid-cols-[64px_1fr_auto] sm:items-center sm:gap-6 sm:p-6 ${style}`}>
                  <div className="flex size-14 items-center justify-center rounded-2xl bg-white/80 shadow-sm">
                    <Icon className="size-6" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.18em] opacity-65">{title}</p>
                    <h3 className="mt-1 text-xl font-black">{subtitle}</h3>
                    <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">{description}</p>
                  </div>
                  <span className="hidden text-3xl font-black opacity-15 sm:block">{number}</span>
                </article>
                {index < levels.length - 1 && (
                  <div className="flex h-12 items-center justify-center text-[#29156f]/50" aria-hidden="true">
                    <div className="h-full border-l border-dashed border-[#29156f]/30" />
                    <ArrowDown className="absolute size-4 translate-y-4 bg-white" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-slate-50 py-14 lg:py-18">
        <Container>
          <div className="grid gap-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center lg:p-10">
            <div className="flex gap-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#29156f]/10 text-[#29156f]"><FileText className="size-5" /></div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#d71920]">Documentación oficial</p>
                <h2 className="mt-2 text-xl font-black text-[#21105d] sm:text-2xl">Consulta el organigrama y el listado de funcionarios</h2>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
                  El portal institucional publica estos documentos para ampliar
                  la información sobre su estructura y las personas vinculadas.
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <a href={chartUrl} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#29156f] px-5 py-3 text-xs font-black text-white transition hover:bg-[#21105d]">
                Ver organigrama <ArrowRight className="size-4" />
              </a>
              <a href={officialsUrl} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#29156f]/20 px-5 py-3 text-xs font-black text-[#29156f] transition hover:bg-[#29156f]/5">
                Listado de funcionarios <Download className="size-4" />
              </a>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-white py-14 lg:py-16">
        <Container>
          <div className="overflow-hidden rounded-2xl bg-[#21105d] px-6 py-9 sm:px-10 lg:flex lg:items-center lg:justify-between lg:px-12">
            <div className="max-w-2xl">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#f6d331]">Nuestro propósito</p>
              <h2 className="mt-2 text-2xl font-black text-white sm:text-3xl">Una estructura al servicio de Colombia.</h2>
              <p className="mt-3 text-sm leading-6 text-white/70">Conoce la misión y visión que orientan el trabajo del EXTRA.</p>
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
