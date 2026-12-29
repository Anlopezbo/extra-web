import type { Metadata } from "next";
import { BookOpen, FileText } from "lucide-react";

import { Container } from "@/components/common/container";
import { InstitutionalPage } from "@/components/common/institutional-page";

export const metadata: Metadata = {
  title: "Glosario",
  description: "Consulta términos relacionados con lotería, juegos de suerte y azar y atención ciudadana.",
};

const entries = [
  { term: "ADRES", definition: "Administradora de los Recursos del Sistema General de Seguridad Social en Salud; entidad que gestiona el flujo de recursos del sistema de salud." },
  { term: "Adulteración", definition: "Modificación de las características de un billete o formulario." },
  { term: "Apostador", definition: "Persona que realiza una apuesta en un juego de suerte y azar con la expectativa de obtener un premio." },
  { term: "Apuesta", definition: "Participación en un juego en la que una persona arriesga dinero para intentar acertar un resultado." },
  { term: "Balota", definition: "Elemento identificado con números, figuras o símbolos que se utiliza en algunos sorteos." },
  { term: "Billete", definition: "Documento que permite participar en un sorteo y acredita el contrato de juego entre quien lo tiene y la entidad operadora." },
  { term: "Derechos de explotación", definition: "Recursos que se generan por la operación de juegos de suerte y azar y se destinan a las cuentas correspondientes del sistema de salud." },
  { term: "Distribuidor", definition: "Persona o entidad autorizada para comercializar billetes de lotería." },
  { term: "Emisión", definition: "Conjunto de billetes o fracciones puestos en circulación para participar en un sorteo." },
  { term: "Estados financieros", definition: "Informes que presentan la situación económica y financiera de una organización en un periodo determinado." },
  { term: "Falsificación", definition: "Imitación o alteración de un billete oficial, total o parcial." },
  { term: "Foráneas", definition: "Ventas de lotería realizadas fuera de la jurisdicción del operador, sujetas a las reglas e impuestos aplicables." },
  { term: "Ingresos brutos", definition: "Valor total de los billetes y fracciones vendidos en un sorteo." },
  { term: "Juegos de suerte y azar", definition: "Juegos con reglas establecidas en los que se paga por participar y el resultado depende de la suerte, el azar o la casualidad." },
  { term: "Juegos promocionales", definition: "Juegos organizados con fines de publicidad o promoción que ofrecen premios al público." },
  { term: "LA/FT", definition: "Abreviatura de lavado de activos y financiación del terrorismo." },
  { term: "Lotería tradicional", definition: "Modalidad de juego en la que se emiten billetes con combinaciones numéricas y se otorgan premios definidos en un plan." },
  { term: "PQRSD", definition: "Petición, queja, reclamo, sugerencia o denuncia presentada ante una entidad." },
  { term: "Precio de venta al público", definition: "Valor que paga el comprador por un billete o una fracción." },
  { term: "SIPLAFT", definition: "Sistema integral de prevención y control del lavado de activos y la financiación del terrorismo." },
  { term: "Sorteo", definition: "Actividad que utiliza equipos autorizados para obtener resultados que determinan los ganadores de un juego." },
  { term: "Valor de la emisión", definition: "Resultado de multiplicar la cantidad de billetes o fracciones de una emisión por su precio de venta al público." },
  { term: "Valor neto del premio", definition: "Valor que recibe el ganador después de aplicar los impuestos y retenciones correspondientes." },
];

const letters = Array.from(new Set(entries.map(({ term }) => term[0].toUpperCase())));

export default function GlosarioPage() {
  return (
    <InstitutionalPage
      eyebrow="Atención al ciudadano · Términos clave"
      title="Glosario"
      description="Un vocabulario sencillo para comprender términos de lotería, juegos de suerte y azar y servicios del EXTRA."
      icon={<BookOpen className="size-4" />}
      breadcrumbs={[{ label: "Inicio", href: "/" }, { label: "Atención" }, { label: "Glosario" }]}
    >
      <section className="bg-white py-14 lg:py-20">
        <Container>
          <div className="mx-auto max-w-4xl">
            <div className="flex flex-col gap-4 rounded-2xl bg-slate-50 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6"><div className="flex gap-3"><div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#29156f]/10 text-[#29156f]"><FileText className="size-5" /></div><div><h2 className="font-extrabold text-[#21105d]">Consulta por inicial</h2><p className="mt-1 text-sm text-slate-600">Selecciona una letra para saltar a sus términos.</p></div></div><nav aria-label="Iniciales del glosario" className="flex flex-wrap gap-2">{letters.map((letter) => <a key={letter} href={`#letra-${letter}`} className="flex size-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-xs font-black text-[#29156f] transition hover:border-[#29156f] hover:bg-[#29156f] hover:text-white">{letter}</a>)}</nav></div>
            <div className="mt-10 space-y-10">
              {letters.map((letter) => (
                <section key={letter} id={`letra-${letter}`} className="scroll-mt-8">
                  <div className="mb-4 flex items-center gap-3"><span className="flex size-10 items-center justify-center rounded-xl bg-[#f6d331] text-base font-black text-[#21105d]">{letter}</span><div className="h-px flex-1 bg-slate-200" /></div>
                  <dl className="grid gap-3 sm:grid-cols-2">
                    {entries.filter(({ term }) => term[0].toUpperCase() === letter).map(({ term, definition }) => (
                      <div key={term} className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5"><dt className="font-extrabold text-[#21105d]">{term}</dt><dd className="mt-2 text-sm leading-6 text-slate-600">{definition}</dd></div>
                    ))}
                  </dl>
                </section>
              ))}
            </div>
            <p className="mt-9 text-xs leading-5 text-slate-500">Las definiciones son orientativas. Para la aplicación de un término a un caso específico, consulta las normas y documentos oficiales correspondientes.</p>
          </div>
        </Container>
      </section>
    </InstitutionalPage>
  );
}
