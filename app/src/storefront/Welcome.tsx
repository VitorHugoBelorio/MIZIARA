import { useInView } from "motion/react";
import { useRef, type MouseEvent } from "react";
import { media, type Category } from "./catalog";
import { ArrowRevealButton, StaggeredTextLink } from "./WelcomeActions";
import "./welcome.css";

function BrandStory() {
  const patch = useRef<HTMLDivElement>(null);
  const patchInView = useInView(patch, { once: true, amount: 0.65 });

  return (
    <section className="brand-story" id="a-marca" aria-labelledby="brand-story-title">
      <div className="shell brand-story-inner">
        <div className="emblem-stage">
          <div ref={patch} className="emblem-face" data-lit={patchInView} role="img" aria-label="Emblema Miziara Fightwear bordado em dourado sobre um patch preto">
            <span className="emblem-embroidery" aria-hidden="true">
              <span className="emblem-mark" />
            </span>
            <span className="emblem-sweep" aria-hidden="true" />
          </div>
        </div>
        <div className="story-copy">
          <p className="kicker"><span /> A Miziara</p>
          <h2 className="display" id="brand-story-title">Feita para quem vive o esporte.</h2>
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
              <ArrowRevealButton label="Ver a peça" onClick={() => onCollection("ryu")} />
              <StaggeredTextLink label="Ir para a vitrine" href="#vitrine" onClick={(event) => onShop(event, "Todos")} />
            </div>
          </div>
          <a className="welcome-scroll" href="#a-marca">Conheça a Miziara<span aria-hidden="true" /></a>
        </div>
      </section>
      <BrandStory />
    </>
  );
}
