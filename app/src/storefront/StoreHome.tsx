import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Plus } from "lucide-react";
import { useRef, type MouseEvent } from "react";
import {
  categories, catalogUrl, collectionsUrl, formatPrice, homeUrl, instagramUrl, media,
  type Category, type Product,
} from "./catalog";

const ease = [0.22, 1, 0.36, 1] as const;
const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
};
const disciplines = ["Jiu-jítsu", "Judô", "MMA", "Fitness"];

export function Wordmark() {
  return (
    <span className="wordmark">
      <span className="brand-emblem" aria-hidden="true" />
      <span className="brand-name"><strong>MIZIARA</strong><small>FIGHTWEAR</small></span>
    </span>
  );
}

export function Hero({ onShop, onCollection }: {
  onShop: (event: MouseEvent<HTMLAnchorElement>, category: Category) => void;
  onCollection: (id: string) => void;
}) {
  const reduced = useReducedMotion();
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <motion.div
          className="hero-media"
          initial={reduced ? false : { scale: 1.06, opacity: 0.55 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.25, ease }}
        >
          <picture>
            <source media="(max-width: 600px)" srcSet={media + "ryu.webp"} />
            <img src={media + "ryu-editorial.webp"} alt="" fetchPriority="high" />
          </picture>
        </motion.div>
        <div className="hero-shade" />
        <div className="shell hero-inner">
          <motion.div
            className="hero-copy"
            variants={{ visible: { transition: { staggerChildren: 0.105 } } }}
            initial={reduced ? false : "hidden"}
            animate="visible"
          >
            <motion.p className="kicker" variants={fadeUp} transition={{ duration: 0.55, ease }}>
              <span /> Fightwear &amp; Lifestyle
            </motion.p>
            <h1 id="hero-title" className="display hero-title">
              <span><motion.span variants={fadeUp} transition={{ duration: 0.62, ease }}>Feita para</motion.span></span>
              <span><motion.span variants={fadeUp} transition={{ duration: 0.62, ease }}>o combate.</motion.span></span>
            </h1>
            <motion.p className="hero-description" variants={fadeUp} transition={{ duration: 0.55, ease }}>
              Para quem vive o esporte, dentro e fora do tatame.
            </motion.p>
            <motion.div variants={fadeUp} transition={{ duration: 0.55, ease }}>
              <a className="button button-gold" href="#vitrine" onClick={(event) => onShop(event, "Todos")}>
                Explorar vitrine
              </a>
            </motion.div>
          </motion.div>
          <button className="hero-caption text-link" type="button" onClick={() => onCollection("ryu")}>Coleção Ryū</button>
        </div>
      </section>
      <div className="disciplines" aria-label="Modalidades">
        <ul className="shell">
          {disciplines.map((discipline) => <li key={discipline}>{discipline}</li>)}
        </ul>
      </div>
    </>
  );
}

export function ProductCard({ product, onSelect, animateLayout = false }: {
  product: Product; onSelect: () => void; animateLayout?: boolean;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.article className="product-card" layout={animateLayout && !reduced ? "position" : false} variants={reduced ? undefined : fadeUp} transition={{ duration: 0.4, ease }}>
      <button className="product-hit" type="button" onClick={onSelect}>
        <span className="product-media">
          <img src={media + product.photos[0]} alt="" loading="lazy" decoding="async" width="740" height="820" />
          <img className="product-alternate" src={media + product.photos[1]} alt="" loading="lazy" decoding="async" width="740" height="820" />
          {product.label && <span className="product-tag">{product.label}</span>}
          <span className="product-plus" aria-hidden="true"><Plus size={20} strokeWidth={1.6} /></span>
        </span>
        <span className="product-meta">
          <span>
            <span className="product-category">{product.category}</span>
            <span className="product-name">{product.name}</span>
          </span>
          <span className="product-price">{formatPrice(product.price)}</span>
        </span>
      </button>
    </motion.article>
  );
}

export function Showcase({ items, category, setCategory, onSelect }: {
  items: Product[];
  category: Category;
  setCategory: (category: Category) => void;
  onSelect: (product: Product) => void;
}) {
  const reduced = useReducedMotion();
  return (
    <section className="showcase" id="vitrine" aria-labelledby="vitrine-title">
      <div className="shell">
        <div className="section-heading">
          <div>
            <p className="kicker"><span /> Vitrine</p>
            <h2 className="display" id="vitrine-title" tabIndex={-1}>Em destaque</h2>
          </div>
          <div className="filters" aria-label="Filtrar vitrine" role="group">
            {categories.map((option) => (
              <button key={option} type="button" aria-pressed={category === option} onClick={() => setCategory(option)}>
                {option}
              </button>
            ))}
          </div>
        </div>
        <p className="sr-only" role="status">{items.length} {items.length === 1 ? "produto" : "produtos"}</p>
        <motion.div
          key={category}
          className="product-grid"
          variants={{ visible: { transition: { staggerChildren: 0.065 } } }}
          initial={reduced ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.06 }}
        >
          {items.map((product) => <ProductCard key={product.id} product={product} onSelect={() => onSelect(product)} />)}
        </motion.div>
        <a className="text-link catalog-link" href={catalogUrl()}>Ver catálogo completo</a>
      </div>
    </section>
  );
}

export function Editorial({ onCollection }: {
  onCollection: (id: string) => void;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);
  return (
    <>
      <section ref={ref} id="colecoes" className="collection" aria-labelledby="collection-title">
        <div className="collection-image">
          <motion.img
            src={media + "pirata-editorial.webp"}
            alt="Rash guard e short da coleção Multiverso Pirata"
            loading="lazy"
            width="1000"
            height="1000"
            style={reduced ? undefined : { y }}
          />
        </div>
        <motion.div
          className="collection-copy"
          variants={fadeUp}
          initial={reduced ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease }}
        >
          <p className="kicker"><span /> Coleção</p>
          <h2 className="display" id="collection-title">Multiverso<br />Pirata</h2>
          <p>Rash guard e short No-Gi da linha Multiverso Pirata.</p>
          <button type="button" className="button button-outline" onClick={() => onCollection("pirata")}>
            Ver o short No-Gi
          </button>
        </motion.div>
      </section>
      <section className="category-section shell" aria-labelledby="category-title">
        <div className="section-heading">
          <div>
            <p className="kicker"><span /> Categorias</p>
            <h2 className="display" id="category-title">Encontre sua linha</h2>
          </div>
        </div>
        <div className="category-grid">
          {([
            { name: "Fightwear", photo: "ryu.webp", text: "Treino de luta" },
            { name: "Fitness", photo: "canelado-alt.webp", text: "Treino na academia" },
            { name: "Lifestyle", photo: "camiseta-alt.webp", text: "Fora do tatame" },
          ] as const).map(({ name, photo, text }) => (
            <a className="category-card" key={name} href={catalogUrl(name)}>
              <img src={media + photo} alt="" loading="lazy" width="740" height="820" />
              <span><small>{text}</small><strong className="display">{name}</strong></span>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}

export function Footer({ isHome }: { isHome: boolean }) {
  return (
    <footer className="footer" id="sobre">
      <div className="shell footer-inner">
        <div>
          <a href={isHome ? "#inicio" : homeUrl} aria-label="Miziara Fightwear, início"><Wordmark /></a>
          <p>Feita para quem vive o esporte.</p>
        </div>
        <nav aria-label="Links do rodapé">
          <a className="text-link" href={isHome ? "#vitrine" : homeUrl + "#vitrine"}>Vitrine</a>
          <a className="text-link" href={collectionsUrl}>Coleções</a>
          <a className="text-link" href={catalogUrl()}>Catálogo</a>
          <a className="text-link" href={instagramUrl}>Instagram</a>
        </nav>
      </div>
    </footer>
  );
}
