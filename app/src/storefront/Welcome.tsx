import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef, type MouseEvent } from "react";
import { media, type Category } from "./catalog";
import "./welcome.css";

const emblemDepth = [-10, -8, -6, -4, -2, 0, 2, 4, 6, 8, 10];

function BrandStory() {
  const stage = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: stage, offset: ["start 94%", "center 45%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 115, damping: 30, mass: 0.7, skipInitialAnimation: true });
  const rotateY = useTransform(progress, [0, 0.68, 1], [-34, -6, 0]);
  const rotateX = useTransform(progress, [0, 1], [11, 0]);
  const lift = useTransform(progress, [0, 1], [12, 0]);
  const sheenX = useTransform(progress, [0, 1], ["-68%", "68%"]);
  const sheenOpacity = useTransform(progress, [0.15, 0.55, 0.9], [0, 0.7, 0]);
  return (
    <section className="brand-story" id="a-marca" aria-labelledby="brand-story-title">
      <div className="shell brand-story-inner">
        <div ref={stage} className="emblem-stage" aria-hidden="true">
          <div className="emblem-orbit" />
          <motion.div
            className="emblem-object"
            style={reduced ? undefined : { rotateX, rotateY, y: lift }}
          >
            {emblemDepth.map((depth) => (
              <span className="emblem-edge" key={depth} style={{ transform: `translateZ(${depth}px)` }} />
            ))}
            <span className="emblem-face">
              <span className="emblem-mark" />
              {!reduced && <motion.span className="emblem-sheen" style={{ x: sheenX, opacity: sheenOpacity }} />}
            </span>
          </motion.div>
        </div>
        <div className="story-copy">
          <p className="kicker"><span /> A Miziara</p>
          <h2 className="display" id="brand-story-title">Feita para quem<br />vive o esporte.</h2>
          <p>Do jiu-jítsu ao fitness, a Miziara veste quem faz do treino parte do dia a dia. São peças para o tatame, para a academia e para o que vem depois.</p>
          <a className="text-link" href="#vitrine">Explorar a vitrine</a>
        </div>
      </div>
    </section>
  );
}

export function Welcome({ onShop, onCollection }: {
  onShop: (event: MouseEvent<HTMLAnchorElement>, category: Category) => void;
  onCollection: (id: string) => void;
}) {
  return (
    <>
      <section className="welcome" aria-labelledby="welcome-title">
        <picture className="welcome-photo">
          <source media="(max-width: 600px)" srcSet={media + "ryu.webp"} />
          <img
            src={media + "ryu-editorial.webp"}
            alt="Atleta usando a Rash Guard Ryū Branca"
            fetchPriority="high"
          />
        </picture>
        <div className="shell welcome-inner">
          <div className="welcome-copy">
            <p className="kicker"><span /> Coleção Ryū</p>
            <h1 className="display welcome-title" id="welcome-title">O caminho<br />do dragão<span>.</span></h1>
            <p className="welcome-description">A estampa da Ryū em uma rash guard para o tatame.</p>
            <div className="welcome-actions">
              <button className="button button-gold" type="button" onClick={() => onCollection("ryu")}>
                Ver a peça
              </button>
              <a className="text-link" href="#vitrine" onClick={(event) => onShop(event, "Todos")}>
                Ir para a vitrine
              </a>
            </div>
          </div>
          <a className="welcome-scroll" href="#a-marca">Conheça a Miziara<span aria-hidden="true" /></a>
        </div>
      </section>
      <BrandStory />
    </>
  );
}
