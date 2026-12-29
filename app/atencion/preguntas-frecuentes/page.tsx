import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CircleHelp } from "lucide-react";

import { Container } from "@/components/common/container";
import { InstitutionalPage } from "@/components/common/institutional-page";

export const metadata: Metadata = {
  title: "Preguntas frecuentes",
  description: "Resuelve dudas frecuentes sobre compra, resultados, premios y canales del EXTRA.",
};

const questions = [
  { question: "¿Dónde puedo comprar el Sorteo Extraordinario de Colombia?", answer: <>Puedes comprarlo con tu lotero o distribuidor de confianza, en puntos autorizados o mediante distribuidores virtuales. Consulta los canales disponibles en <Link className="font-bold text-[#29156f] underline underline-offset-4" href="/juega/distribuidores">Distribuidores</Link>.</> },
  { question: "¿Cuál es el precio vigente del billete?", answer: <>El precio puede cambiar. Confirma el valor impreso en el billete y consulta los canales oficiales antes de comprar.</> },
  { question: "¿Cómo verifico si mi billete es auténtico?", answer: <>Revisa las características de seguridad correspondientes al tipo de billete en la información oficial sobre <a className="font-bold text-[#29156f] underline underline-offset-4" href="https://extradecolombia.com.co/nuestro-billete/" target="_blank" rel="noreferrer">nuestro billete</a>.</> },
  { question: "¿Cómo sé si gané?", answer: <>Compara el número y la serie de tu billete con los resultados del sorteo y revisa las reglas de aproximación del plan de premios. Consulta <Link className="font-bold text-[#29156f] underline underline-offset-4" href="/resultados">Resultados</Link> y el <Link className="font-bold text-[#29156f] underline underline-offset-4" href="/juega/plan-de-premios">Plan de premios</Link>.</> },
  { question: "¿Dónde consulto los resultados?", answer: <>En la sección <Link className="font-bold text-[#29156f] underline underline-offset-4" href="/resultados">Resultados</Link> puedes revisar los sorteos publicados.</> },
  { question: "¿Cómo se cobran los premios?", answer: <>La forma de pago depende del tipo y valor del premio. Consulta las indicaciones vigentes en <Link className="font-bold text-[#29156f] underline underline-offset-4" href="/atencion/tramites">Trámites</Link> o comunícate con la entidad desde <Link className="font-bold text-[#29156f] underline underline-offset-4" href="/el-extra/contacto">Contacto</Link>.</> },
  { question: "¿Cómo participo en los premios promocionales?", answer: <>Cada promoción tiene sus propias condiciones. Revisa el reglamento vigente de la promoción antes de participar en el <a className="font-bold text-[#29156f] underline underline-offset-4" href="https://extradecolombia.com.co/promocionales/" target="_blank" rel="noreferrer">portal oficial</a>.</> },
  { question: "¿Un billete puede obtener más de un premio?", answer: <>Consulta el plan de premios y el reglamento del sorteo correspondiente para verificar las combinaciones y condiciones aplicables.</> },
  { question: "¿Cómo presento una pregunta, queja o reclamo?", answer: <>Usa el formulario institucional en la sección <Link className="font-bold text-[#29156f] underline underline-offset-4" href="/atencion/pqrsd">PQRSD</Link>, donde también puedes consultar el estado de una solicitud.</> },
];

export default function PreguntasFrecuentesPage() {
  return (
    <InstitutionalPage
      eyebrow="Atención al ciudadano · Respuestas"
      title="Preguntas frecuentes"
      description="Encuentra respuestas y accesos rápidos a la información más consultada sobre el EXTRA."
      icon={<CircleHelp className="size-4" />}
      breadcrumbs={[{ label: "Inicio", href: "/" }, { label: "Atención" }, { label: "Preguntas frecuentes" }]}
    >
      <section className="bg-white py-14 lg:py-20">
        <Container>
          <div className="mx-auto max-w-3xl"><div className="mb-8 text-center"><p className="text-[10px] font-black uppercase tracking-[0.22em] text-[#d71920]">Ayuda rápida</p><h2 className="mt-3 text-3xl font-black text-[#21105d] sm:text-4xl">¿Qué necesitas saber?</h2><p className="mt-4 text-sm leading-6 text-slate-600">Selecciona una pregunta para ver su respuesta.</p></div>
            <div className="space-y-3">
              {questions.map(({ question, answer }, index) => (
                <details key={question} className="group rounded-xl border border-slate-200 bg-white open:border-[#29156f]/25 open:bg-slate-50/60">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-sm font-extrabold text-[#21105d] marker:content-none sm:px-6"><span className="flex items-start gap-3"><span className="text-xs font-black text-[#d71920]">{String(index + 1).padStart(2, "0")}</span>{question}</span><span className="text-lg font-medium text-[#29156f] transition group-open:rotate-45">+</span></summary>
                  <div className="border-t border-slate-200 px-5 pb-5 pt-4 text-sm leading-7 text-slate-600 sm:px-6">{answer}</div>
                </details>
              ))}
            </div>
          </div>
          <div className="mx-auto mt-10 flex max-w-3xl flex-col gap-4 rounded-2xl bg-slate-50 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6"><div><h3 className="font-extrabold text-[#21105d]">¿No encontraste tu respuesta?</h3><p className="mt-1 text-sm text-slate-600">Comunícate con nosotros o radica una PQRSD.</p></div><div className="flex flex-wrap gap-3"><Link href="/el-extra/contacto" className="inline-flex items-center gap-2 rounded-lg border border-[#29156f]/20 px-4 py-3 text-xs font-black text-[#29156f]">Contacto <ArrowRight className="size-4" /></Link><Link href="/atencion/pqrsd" className="inline-flex items-center gap-2 rounded-lg bg-[#29156f] px-4 py-3 text-xs font-black text-white">PQRSD <ArrowRight className="size-4" /></Link></div></div>
        </Container>
      </section>
    </InstitutionalPage>
  );
}
