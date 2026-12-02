import { ChevronDown, Search } from "lucide-react";
import { useState } from "react";
import { ProductCard } from "./StoreHome";
import { categories, catalogUrl, collectionsUrl, homeUrl, matchesProduct, media, products, type Category, type Collection, type Product } from "./catalog";
import "./catalog.css";

function selectedCategory(): Category {
  const value = new URLSearchParams(location.search).get("categoria");
  return categories.find((category) => category.toLowerCase() === value) ?? "Todos";
}

const sectionArt = {
  Fightwear: ["ryu-editorial.webp", "Rash guards e shorts No-Gi para o tatame.", "Atleta vestindo uma rash guard Ryū"],
  Fitness: ["fitness-editorial.webp", "Conjuntos para o treino na academia.", "Modelo vestindo o Conjunto Preto Canelado"],
  Lifestyle: ["lifestyle-editorial.webp", "Camisetas e peças para o dia a dia fora do tatame.", "Frente e costas da Camiseta Oversized Miziara Clássica Dragon"],
} as const;

export function CatalogPage({ section, collection, onProduct }: {
  section: Category;
  collection?: Collection;
  onProduct: (product: Product) => void;
}) {
  const [category, setCategory] = useState(selectedCategory);
  const [query, setQuery] = useState("");
  const [order, setOrder] = useState("featured");
  const activeCategory = section === "Todos" ? category : section;
  const art = section === "Todos" ? undefined : sectionArt[section];
  const title = collection?.name ?? (section === "Todos" ? "Catálogo" : section);
  const image = collection?.image ?? art?.[0];
  const items = products.filter((product) =>
    (activeCategory === "Todos" || product.category === activeCategory) &&
    (!collection || product.collection === collection.name) && matchesProduct(product, query),
  );
  if (order === "low") items.sort((a, b) => a.price - b.price);
  if (order === "high") items.sort((a, b) => b.price - a.price);

  function changeCategory(next: Category) {
    setCategory(next);
    const filter = next === "Todos" ? "" : "?categoria=" + next.toLowerCase();
    history.replaceState(history.state, "", catalogUrl() + filter);
  }

  return (
    <>
      <section className="catalog-heading editorial-heading" data-category={section} aria-labelledby="catalog-title">
        {image && (
          <div className="editorial-art">
            <img src={media + image} alt={collection?.alt ?? art?.[2] ?? ""} fetchPriority="high" />
          </div>
        )}
        <div className="shell editorial-heading-copy">
          <nav className="catalog-crumb" aria-label="Localização">
            <a className="text-link" href={homeUrl}>Início</a>
            <span aria-hidden="true">/</span>
            {collection && <><a className="text-link" href={collectionsUrl}>Coleções</a><span aria-hidden="true">/</span></>}
            <span aria-current="page">{title}</span>
          </nav>
          <h1 className="display editorial-title" id="catalog-title"><span>{title}<span className="editorial-dot">.</span></span></h1>
          <p>{collection?.description ?? art?.[1] ?? "Fightwear, fitness e lifestyle Miziara."}</p>
          {collection && <a className="text-link editorial-all" href={catalogUrl("Fightwear")}>Ver toda a linha Fightwear</a>}
        </div>
      </section>
      <section id="vitrine" className="shell catalog-results" aria-label="Produtos">
        <div className="catalog-toolbar">
          <label className="search-field">
            <Search size={20} aria-hidden="true" />
            <span className="sr-only">Buscar no catálogo</span>
            <input type="search" placeholder="Buscar peça ou coleção" value={query} onChange={(event) => setQuery(event.target.value)} />
          </label>
          <label className="catalog-order">
            <span>Ordenar por</span>
            <span className="catalog-order-control">
              <select value={order} onChange={(event) => setOrder(event.target.value)}>
                <option value="featured">Destaques</option>
                <option value="low">Menor preço</option>
                <option value="high">Maior preço</option>
              </select>
              <ChevronDown className="catalog-order-arrow" size={15} aria-hidden="true" />
            </span>
          </label>
        </div>
        <div className="catalog-filters">
          {section === "Todos" && <div className="filters" role="group" aria-label="Categorias">
            {categories.map((option) => (
              <button key={option} type="button" aria-pressed={category === option} onClick={() => changeCategory(option)}>
                {option}
              </button>
            ))}
          </div>}
          <p role="status">{items.length} {items.length === 1 ? "peça" : "peças"}</p>
        </div>
        {items.length ? (
          <div className="product-grid">
            {items.map((product) => <ProductCard key={product.id} product={product} animateLayout onSelect={() => onProduct(product)} />)}
          </div>
        ) : (
          <div className="catalog-empty">
            <p>Nenhuma peça corresponde à sua busca.</p>
            <button className="button button-dark" type="button" onClick={() => { setQuery(""); if (section === "Todos") changeCategory("Todos"); }}>Limpar filtros</button>
          </div>
        )}
      </section>
    </>
  );
}
