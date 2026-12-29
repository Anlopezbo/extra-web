import type { ReactNode } from "react";
import Link from "next/link";

import { Container } from "@/components/common/container";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface InstitutionalPageProps {
  eyebrow: string;
  title: string;
  description: string;
  icon: ReactNode;
  breadcrumbs: BreadcrumbItem[];
  children: ReactNode;
}

export function InstitutionalPage({
  eyebrow,
  title,
  description,
  icon,
  breadcrumbs,
  children,
}: InstitutionalPageProps) {
  return (
    <>
      <section className="relative overflow-hidden bg-[#21105d]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_40%,rgba(246,211,49,0.16),transparent_18%),radial-gradient(circle_at_76%_45%,rgba(104,72,196,0.5),transparent_43%),linear-gradient(110deg,#21105d_42%,#351783_100%)]" />
        <div className="absolute -right-24 -top-32 size-[420px] rounded-full border border-white/10" />
        <div className="absolute -right-8 -top-16 size-[290px] rounded-full border border-[#f6d331]/20" />
        <Container>
          <div className="relative grid min-h-[300px] items-center gap-8 py-12 md:grid-cols-[1.2fr_0.8fr] md:py-16">
            <div className="max-w-2xl">
              <div className="mb-5 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#f6d331]">
                {icon}
                {eyebrow}
              </div>
              <h1 className="text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl">
                {title}
              </h1>
              <p className="mt-5 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
                {description}
              </p>
            </div>
            <div className="relative hidden h-48 items-center justify-center md:flex" aria-hidden="true">
              <div className="absolute size-44 rounded-full border border-[#f6d331]/30" />
              <div className="absolute size-32 rounded-full border border-white/15" />
              <div className="relative flex size-24 items-center justify-center rounded-3xl bg-gradient-to-br from-[#f8db52] to-[#e9ae08] text-[#21105d] shadow-[0_15px_55px_rgba(246,211,49,0.2)] [&>svg]:size-11">
                {icon}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <div className="border-b border-slate-200 bg-white">
        <Container>
          <nav aria-label="Ruta de navegación" className="flex h-12 items-center gap-2 overflow-x-auto whitespace-nowrap text-xs text-slate-500">
            {breadcrumbs.map((item, index) => (
              <span key={`${item.label}-${index}`} className="contents">
                {index > 0 && <span aria-hidden="true">/</span>}
                {item.href ? (
                  <Link href={item.href} className="hover:text-[#29156f]">{item.label}</Link>
                ) : (
                  <span className="font-semibold text-[#29156f]">{item.label}</span>
                )}
              </span>
            ))}
          </nav>
        </Container>
      </div>

      {children}
    </>
  );
}
