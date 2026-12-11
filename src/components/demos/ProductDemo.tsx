"use client";

import { useState } from "react";
import { RotateCcw, Square, ArrowUpRight, Mail, Check, Send } from "lucide-react";
import { Stage } from "./kit/stage";
import { Window, Bar } from "./kit/window";
import { Row } from "./kit/parts/Row";
import { Badge } from "./kit/controls/Badge";
import { Button } from "./kit/controls/Button";
import { Collapse } from "./kit/motion/Collapse";
import { Roll } from "./kit/motion/Roll";
import type { Act } from "./kit/act";
import "./product-demo.css";

type Scene = { selected: boolean; classified: boolean; delivered: boolean; english: boolean };
const initial: Scene = { selected: false, classified: false, delivered: false, english: false };
const poster: Scene = { selected: true, classified: true, delivered: true, english: true };

async function portfolioStory(a: Act<Scene>) {
  await a.wait(900);
  await a.move("projects");
  await a.click();
  a.mark("projects");
  a.put({ selected: true });
  await a.wait(2100);
  await a.move("language");
  await a.click();
  a.mark("language");
  a.put((scene) => ({ english: !scene.english }));
  await a.wait(2300);
  a.mark("result");
}
async function mailStory(a: Act<Scene>) {
  await a.wait(900);
  a.mark("incoming");
  a.put({ selected: true });
  await a.wait(1600);
  a.mark("classified");
  a.put({ classified: true });
  await a.wait(2000);
  a.mark("delivered");
  a.put({ delivered: true });
  await a.wait(2300);
}

export default function ProductDemo({ kind, language }: { kind: "portfolio" | "mail"; language: "es" | "en" }) {
  const [replay, setReplay] = useState(0);
  const [stopped, setStopped] = useState(false);
  const es = language === "es";
  const portfolio = kind === "portfolio";
  const caption = portfolio
    ? (es ? "De la presentación al proyecto. Una experiencia, dos idiomas." : "From introduction to project. One experience, two languages.")
    : (es ? "Correo entrante → prioridad → resumen → aviso por Telegram." : "Incoming email → priority → summary → Telegram notification.");
  return (
    <figure className={`product-demo product-demo--${kind}`}>
      <div aria-hidden="true" inert className="demo-artwork">
        <Stage<Scene> key={`${language}-${replay}`} width={portfolio ? 1000 : 560} height={portfolio ? 500 : 440}
          compact={{ below: portfolio ? 760 : 500, width: 358, height: portfolio ? 320 : 400 }} theme="dark" accent="#a4e8c4"
          initial={{ ...initial, english: !es }} poster={{ ...poster, english: es }} play="once" script={stopped ? undefined : portfolio ? portfolioStory : mailStory}
          cursor={portfolio ? { at: { x: 100, y: 80 }, style: "arrow" } : undefined}
          tokens={{ "--ss-font": "var(--font-sans), sans-serif", "--ss-canvas": "#19221d", "--ss-surface": "#19221d", "--ss-chrome": "#202b24", "--ss-text": "#bac8be", "--ss-text-strong": "#edf5ef" }}
          className={`product-scene product-scene--${kind}`}>
          {(s, _rect, layout) => portfolio ? (
            <Window url="juandurgali.dev" className="demo-window">
              <div className="demo-portfolio-nav"><strong>Juan Durgali.</strong><div><Button data-target="projects" variant={s.selected ? "tertiary" : "ghost"}>{s.english ? "Projects" : "Proyectos"}</Button><Button data-target="language" size="small"><Roll variant="fade">{s.english ? "EN" : "ES"}</Roll></Button></div></div>
              <div className="demo-portfolio-body">
                <div className="demo-intro"><span className="demo-eyebrow">FULL STACK DEVELOPER</span><div className="demo-display">Ideas.<br /><Roll variant="fade">{s.english ? "Code." : "Código."}</Roll><br /><span><Roll variant="fade">{s.english ? "Products." : "Productos."}</Roll></span></div><p>React · Next.js · TypeScript</p></div>
                <div className="demo-workspace">
                  <div className="demo-workspace-label"><Roll variant="fade">{s.english ? "Selected work" : "Trabajo seleccionado"}</Roll><ArrowUpRight size={16} /></div>
                  <div className="demo-project-preview" data-active={s.selected || undefined}>
                    <div className="demo-code"><span>const portfolio = &#123;</span>{layout !== "compact" && <span>&nbsp; design: &apos;intentional&apos;,</span>}<span>&nbsp; experience: &apos;bilingual&apos;,</span><span>&nbsp; motion: &apos;with purpose&apos;</span><span>&#125;</span></div>
                    <div className="demo-preview-footer"><span>Juan Durgali — Portfolio</span><ArrowUpRight size={16} /></div>
                  </div>
                  {layout !== "compact" && <div className="demo-secondary-project"><span>Mail Assistant</span><span>Python · SQLite</span></div>}
                  <div className="demo-selection-note" data-on={s.selected || undefined}><Check size={14} /><Roll variant="fade">{s.english ? "Explore the thinking behind the work" : "Explorá las decisiones detrás del proyecto"}</Roll></div>
                </div>
              </div>
            </Window>
          ) : (
            <Window url="Mail Assistant" className="demo-window">
              <div className="demo-mail-body">
                <div className="demo-mail-heading"><span>{es ? "Bandeja de entrada" : "Inbox"}</span><Badge tone={s.classified ? "success" : "neutral"}><Roll variant="fade">{s.classified ? (es ? "Prioridad alta" : "High priority") : (es ? "Por analizar" : "Pending analysis")}</Roll></Badge></div>
                <Row selected={s.selected} lead={<Mail size={18} />} title={es ? "Reunión de proyecto" : "Project meeting"} subtitle={es ? "Confirmar asistencia antes del viernes." : "Confirm attendance before Friday."} />
                {layout !== "compact" && <Row title={<Bar w={130} h={7} />} subtitle={<Bar w={220} h={6} />} />}
                <Collapse open reveal="drop"><div className="demo-summary"><span className="demo-eyebrow"><Roll variant="fade">{s.classified ? (es ? "RESUMEN" : "SUMMARY") : (es ? "CORREO" : "EMAIL")}</Roll></span><div className="demo-summary-copy"><p data-on={!s.classified || undefined}>{es ? "Hola, ¿podés confirmar si vas a participar de la reunión del viernes?" : "Hi, can you confirm whether you will join Friday’s project meeting?"}</p><p data-on={s.classified || undefined}>{es ? "El equipo necesita tu confirmación para coordinar la próxima reunión." : "The team needs your confirmation to arrange the next meeting."}</p></div></div></Collapse>
                <div className="demo-outbox" data-on="true"><Send size={16} /><div><strong>Telegram</strong><p><Roll variant="fade">{s.delivered ? (es ? "Revisá la reunión · Requiere respuesta" : "Review meeting · Reply needed") : (es ? "Preparando aviso…" : "Preparing notification…")}</Roll></p></div><span className="demo-delivered" data-on={s.delivered || undefined}><Check size={16} /></span></div>
              </div>
            </Window>
          )}
        </Stage>
      </div>
      <figcaption><div><span className="demo-disclosure">{es ? "DEMO ILUSTRATIVA" : "ILLUSTRATIVE DEMO"}</span><p>{caption}</p></div><div className="demo-controls"><button type="button" onClick={() => setStopped(true)} className="demo-replay" aria-label={es ? "Detener animación y mostrar resultado" : "Stop animation and show result"}><Square size={13} /></button><button type="button" onClick={() => { setStopped(false); setReplay((n) => n + 1); }} className="demo-replay" aria-label={es ? "Repetir demostración" : "Replay demo"}><RotateCcw size={15} /><span>{es ? "Repetir" : "Replay"}</span></button></div></figcaption>
    </figure>
  );
}
