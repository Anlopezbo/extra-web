import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Clock3,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

import { Container } from "@/components/common/container";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Encuentra los canales de contacto, dirección y horario de atención del Sorteo Extraordinario de Colombia.",
};

const contactMethods = [
  {
    label: "Llámanos",
    value: "+57 (601) 472 5725",
    href: "tel:+576014725725",
    note: "PBX institucional",
    icon: Phone,
    tone: "bg-[#29156f]/10 text-[#29156f]",
  },
  {
    label: "Escríbenos",
    value: "contactenos@extradecolombia.com.co",
    href: "mailto:contactenos@extradecolombia.com.co",
    note: "Correo institucional",
    icon: Mail,
    tone: "bg-[#d71920]/10 text-[#d71920]",
  },
];

const officeHours = [
  { label: "Lunes a viernes", value: "8:00 a. m. – 12:30 p. m." },
  { label: "Lunes a viernes", value: "1:30 p. m. – 4:00 p. m." },
];

const socialLinks = [
  { label: "Facebook", href: "https://www.facebook.com/extradecolombia/", mark: "f" },
  { label: "Instagram", href: "https://www.instagram.com/extradecolombia/", mark: "ig" },
  { label: "YouTube", href: "https://www.youtube.com/c/SorteoExtraordinarioDeColombia", mark: "▶" },
];

const mapUrl =
  "https://maps.google.com/?q=Calle+72+No.+10-07+Of.+903,+Bogot%C3%A1,+Colombia";

export default function ContactoPage() {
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
                <MapPin className="size-4" />
                El Extra · Contacto
              </div>
              <h1 className="text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl">
                Conversemos.
              </h1>
              <p className="mt-5 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
                Estamos disponibles por teléfono, correo y en nuestra oficina en
                Bogotá. Aquí encuentras los canales y horarios para comunicarte
                con el Sorteo Extraordinario de Colombia.
              </p>
            </div>
            <div className="relative hidden h-52 items-center justify-center md:flex">
              <div className="absolute size-48 rounded-full border border-[#f6d331]/30" />
              <div className="absolute size-36 rounded-full border border-white/15" />
              <div className="relative flex size-28 items-center justify-center rounded-3xl bg-gradient-to-br from-[#f8db52] to-[#e9ae08] text-[#21105d] shadow-[0_15px_55px_rgba(246,211,49,0.2)]">
                <MapPin className="size-12" strokeWidth={1.8} />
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
            <span className="font-semibold text-[#29156f]">Contacto</span>
          </nav>
        </Container>
      </div>

      <section className="bg-white py-14 lg:py-20">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[10px] font-black uppercase tracking-[0.22em] text-[#d71920]">Canales institucionales</p>
            <h2 className="mt-3 text-3xl font-black text-[#21105d] sm:text-4xl">¿Cómo podemos ayudarte?</h2>
            <p className="mt-4 text-sm leading-6 text-slate-600">Elige el canal que te resulte más cómodo para comunicarte con nosotros.</p>
          </div>
          <div className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-2">
            {contactMethods.map(({ label, value, href, note, icon: Icon, tone }) => (
              <a key={label} href={href} className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-0.5 hover:border-[#29156f]/30 hover:shadow-lg">
                <div className={`flex size-12 items-center justify-center rounded-xl ${tone}`}><Icon className="size-5" /></div>
                <p className="mt-5 text-[10px] font-black uppercase tracking-[0.18em] text-slate-500">{label}</p>
                <h3 className="mt-1 break-all text-lg font-black text-[#21105d] sm:text-xl">{value}</h3>
                <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
                  <span>{note}</span>
                  <span className="inline-flex items-center gap-1 font-bold text-[#29156f]">Ir al canal <ArrowRight className="size-4 transition group-hover:translate-x-1" /></span>
                </div>
              </a>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-slate-50 py-14 lg:py-18">
        <Container>
          <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
            <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#29156f]/10 text-[#29156f]"><MapPin className="size-5" /></div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#d71920]">Visítanos</p>
                  <h2 className="mt-2 text-2xl font-black text-[#21105d]">Nuestra oficina</h2>
                  <address className="mt-3 not-italic text-sm leading-7 text-slate-600">
                    Calle 72 No. 10–07, Oficina 903<br />
                    Bogotá D. C., Colombia
                  </address>
                  <a href={mapUrl} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#29156f] px-5 py-3 text-xs font-black text-white transition hover:bg-[#21105d]">
                    Ver ubicación <ArrowRight className="size-4" />
                  </a>
                </div>
              </div>
            </article>

            <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#f6d331]/25 text-[#8b6a00]"><Clock3 className="size-5" /></div>
                <div className="w-full">
                  <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#d71920]">Atención presencial</p>
                  <h2 className="mt-2 text-2xl font-black text-[#21105d]">Horario de oficina</h2>
                  <div className="mt-4 divide-y divide-slate-100">
                    {officeHours.map(({ label, value }, index) => (
                      <div key={`${label}-${index}`} className="flex flex-wrap justify-between gap-2 py-3 text-sm">
                        <span className="font-semibold text-slate-600">{index === 0 ? label : ""}</span>
                        <span className="text-slate-700">{value}</span>
                      </div>
                    ))}
                  </div>
                  <p className="mt-2 text-xs text-slate-500">De lunes a viernes, excepto festivos.</p>
                </div>
              </div>
            </article>
          </div>
        </Container>
      </section>

      <section className="bg-white py-14 lg:py-16">
        <Container>
          <div className="grid gap-8 rounded-2xl bg-[#21105d] px-6 py-8 sm:px-9 lg:grid-cols-[1fr_auto] lg:items-center lg:px-10">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#f6d331]">Sigamos en contacto</p>
              <h2 className="mt-2 text-2xl font-black text-white">Encuéntranos en redes sociales.</h2>
              <p className="mt-2 text-sm leading-6 text-white/70">Noticias, novedades y contenidos del Sorteo Extraordinario de Colombia.</p>
            </div>
            <div className="flex gap-3">
              {socialLinks.map(({ label, href, mark }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} title={label} className="flex size-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition hover:bg-[#f6d331] hover:text-[#21105d]">
                  <span className="text-sm font-black">{mark}</span>
                </a>
              ))}
            </div>
          </div>
          <p className="mx-auto mt-8 max-w-3xl text-center text-sm text-slate-500">
            Para radicar una petición, queja, reclamo, sugerencia o denuncia, visita la sección <Link href="/atencion/pqrsd" className="font-bold text-[#29156f] underline decoration-[#f6d331] decoration-2 underline-offset-4 hover:text-[#d71920]">PQRSD</Link>.
          </p>
        </Container>
      </section>
    </>
  );
}
