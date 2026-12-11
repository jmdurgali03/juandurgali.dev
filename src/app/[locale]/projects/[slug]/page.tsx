import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { caseStudies, isCaseSlug } from "@/lib/case-studies";
import { isLocale } from "@/i18n/routing";
import LazyProductDemo from "@/components/demos/LazyProductDemo";

type Props = { params: Promise<{ locale: string; slug: string }> };
export function generateStaticParams() { return Object.keys(caseStudies).map((slug) => ({ slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale) || !isCaseSlug(slug)) return {};
  const item = caseStudies[slug];
  return { title: item.title, description: item[locale].lead,
    alternates: { canonical: `/${locale}/projects/${slug}`, languages: { es: `/es/projects/${slug}`, en: `/en/projects/${slug}`, "x-default": `/en/projects/${slug}` } },
    openGraph: { title: item.title, description: item[locale].lead, url: `/${locale}/projects/${slug}` },
  };
}
export default async function CaseStudyPage({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale) || !isCaseSlug(slug)) notFound();
  const item = caseStudies[slug]; const content = item[locale]; const es = locale === "es";
  return <main className="case-page">
    <Link className="case-back" href={`/${locale}#projects`}><ArrowLeft size={16} />{es ? "Volver a proyectos" : "Back to projects"}</Link>
    <p className="case-kicker">{content.category}</p><h1>{item.title}</h1><p className="case-lead">{content.lead}</p>
    <div className="case-meta"><span>{content.role}</span><span>{content.status}</span></div>
    <LazyProductDemo kind={item.kind} language={locale} />
    <div className="case-grid">
      <section><h2>{es ? "01 / El problema" : "01 / The problem"}</h2><p>{content.problem}</p></section>
      <section><h2>{es ? "02 / Mi aporte" : "02 / My contribution"}</h2><p>{content.contribution}</p></section>
      <section><h2>{es ? "03 / Decisiones técnicas" : "03 / Technical decisions"}</h2><ul>{content.decisions.map((text) => <li key={text}>{text}</li>)}</ul></section>
      <section><h2>{es ? "04 / Compromisos y límites" : "04 / Trade-offs and boundaries"}</h2><ul>{content.tradeoffs.map((text) => <li key={text}>{text}</li>)}</ul></section>
      <section><h2>{es ? "05 / Evidencia" : "05 / Evidence"}</h2><p>{content.evidence}</p></section>
    </div>
    <div className="case-evidence"><Link href={item.github} target="_blank" rel="noopener noreferrer" className="action-button action-button--primary">{es ? "Explorar repositorio" : "Explore repository"}<ArrowUpRight size={17} /></Link>
      {slug === "mail-assistant" && <Link href="/assets/projects/mail-assistant-architecture.png" target="_blank" rel="noopener noreferrer" className="action-button action-button--secondary">{es ? "Ver arquitectura" : "View architecture"}<ArrowUpRight size={17} /></Link>}
    </div>
  </main>;
}
