import { Minus, Plus, Search, ShoppingBag, Trash2, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  catalogUrl, featuredProducts, formatPrice, matchesProduct, media, navigation, products,
  type Product,
} from "./catalog";
import type { BagLine } from "./bag";

export type Panel = { kind: "menu" | "search" | "bag" } | { kind: "product"; product: Product };

function ProductDetails({ product, onAdd }: { product: Product; onAdd: (product: Product, size: string) => void }) {
  const [size, setSize] = useState("");
  const [photo, setPhoto] = useState(0);
  return (
    <div className="details">
      <div className="details-gallery">
        <div className="details-image">
          <img key={photo} src={media + product.photos[photo]} alt={`${product.name}, foto ${photo + 1} de ${product.photos.length}`} width="740" height="820" />
        </div>
        <div className="thumbnails" role="group" aria-label="Fotos do produto">
          {product.photos.map((url, index) => (
            <button key={url} type="button" aria-label={`Ver foto ${index + 1}`} aria-pressed={photo === index} onClick={() => setPhoto(index)}>
              <img src={media + url} alt="" width="56" height="56" />
            </button>
          ))}
        </div>
      </div>
      <div className="details-copy">
        <p className="kicker"><span /> {product.collection ?? product.category}</p>
        <h3>{product.name}</h3>
        <p className="details-price">{formatPrice(product.price)}</p>
        {product.label && <p className="availability">{product.label}</p>}
        {product.sizes.length > 0 && (
          <>
            <fieldset className="sizes">
              <legend>Selecione um tamanho</legend>
              <div>
                {product.sizes.map((option) => (
                  <label key={option}>
                    <input type="radio" name="product-size" value={option} checked={size === option} onChange={() => setSize(option)} />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <button type="button" className="button button-dark" disabled={!size} onClick={() => onAdd(product, size)}>
              Adicionar à sacola
            </button>
          </>
        )}
      </div>
    </div>
  );
}

function SearchPanel({ onProduct }: { onProduct: (product: Product) => void }) {
  const [query, setQuery] = useState("");
  const results = query.trim() ? products.filter((product) => matchesProduct(product, query)) : featuredProducts;
  return (
    <div className="panel-body">
      <label className="search-field">
        <Search size={20} aria-hidden="true" />
        <span className="sr-only">Nome, categoria ou coleção</span>
        <input data-panel-focus type="search" placeholder="Nome, categoria ou coleção" value={query} onChange={(event) => setQuery(event.target.value)} />
      </label>
      <p className="panel-note" role="status">
        {query.trim() ? `${results.length} ${results.length === 1 ? "produto encontrado" : "produtos encontrados"}` : "Produtos em destaque"}
      </p>
      {results.length === 0 && <p className="panel-note">Tente buscar por “rash guard” ou “fitness”.</p>}
      <ul className="search-results">
        {results.map((product) => (
          <li key={product.id}>
            <button type="button" onClick={() => onProduct(product)}>
              <img src={media + product.photos[0]} alt="" width="64" height="72" />
              <span><strong>{product.name}</strong><small>{formatPrice(product.price)}</small></span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function BagPanel({ bag, onQuantityChange, onRemove, onClose, isCatalog }: {
  bag: BagLine[];
  onQuantityChange: (id: string, increment: number) => void;
  onRemove: (id: string) => void;
  onClose: () => void;
  isCatalog: boolean;
}) {
  const subtotal = bag.reduce((total, line) => total + line.product.price * line.quantity, 0);
  const continueShopping = isCatalog
    ? <button type="button" className="button button-dark" onClick={onClose}>Continuar comprando</button>
    : <a className="button button-dark" href={catalogUrl()}>Continuar comprando</a>;
  if (!bag.length) {
    return (
      <div className="bag-empty">
        <ShoppingBag size={32} strokeWidth={1.4} aria-hidden="true" />
        <p>Sua sacola está vazia.</p>
        {continueShopping}
      </div>
    );
  }
  return (
    <>
      <ul className="bag-lines panel-body">
        {bag.map(({ id, product, size, quantity }) => (
          <li key={id}>
            <img src={media + product.photos[0]} alt="" width="80" height="96" />
            <div>
              <strong>{product.name}</strong>
              <p>Tamanho {size}</p>
              <div className="bag-line-actions">
                <div className="quantity" role="group" aria-label={`Quantidade de ${product.name}, tamanho ${size}`}>
                  <button type="button" aria-label="Diminuir quantidade" disabled={quantity <= 1} onClick={() => onQuantityChange(id, -1)}><Minus size={16} /></button>
                  <output aria-live="polite">{quantity}</output>
                  <button type="button" aria-label="Aumentar quantidade" onClick={() => onQuantityChange(id, 1)}><Plus size={16} /></button>
                </div>
                <button className="icon-button bag-remove" type="button" aria-label={`Remover ${product.name}, tamanho ${size}, da sacola`} onClick={() => onRemove(id)}>
                  <Trash2 size={17} strokeWidth={1.6} aria-hidden="true" />
                </button>
              </div>
            </div>
            <strong className="line-price">{formatPrice(product.price * quantity)}</strong>
          </li>
        ))}
      </ul>
      <div className="bag-summary">
        <p><span>Subtotal</span><strong aria-live="polite">{formatPrice(subtotal)}</strong></p>
        {continueShopping}
      </div>
    </>
  );
}

const panelTitles = { product: "Detalhes da peça", search: "Buscar produtos", bag: "Sua sacola", menu: "Menu" };

export function StorePanel({ panel, open, bag, onClose, isCatalog, currentPath, onProduct, onAddToBag, onQuantityChange, onRemoveBagLine }: {
  panel: Panel;
  open: boolean;
  bag: BagLine[];
  onClose: () => void;
  isCatalog: boolean;
  currentPath: string;
  onProduct: (product: Product) => void;
  onAddToBag: (product: Product, size: string) => void;
  onQuantityChange: (id: string, increment: number) => void;
  onRemoveBagLine: (id: string) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const panelKey = panel.kind === "product" ? panel.product.id : panel.kind;

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (open) {
      if (!element.open) element.showModal();
      (element.querySelector<HTMLElement>("[data-panel-focus]") ?? title.current)?.focus();
    } else if (element.open) {
      element.close();
    }
  }, [open, panelKey]);

  return (
    <dialog
      ref={dialog}
      className={`store-panel store-panel--${panel.kind}`}
      aria-labelledby="panel-title"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
    >
      <div className="panel-surface">
        <header className="panel-header">
          <h2 tabIndex={-1} ref={title} id="panel-title">{panelTitles[panel.kind]}</h2>
          <button className="icon-button" type="button" aria-label="Fechar painel" onClick={onClose}><X size={22} strokeWidth={1.6} /></button>
        </header>
        {panel.kind === "product" && <ProductDetails key={open ? panelKey : "closed"} product={panel.product} onAdd={onAddToBag} />}
        {panel.kind === "search" && <SearchPanel key={String(open)} onProduct={onProduct} />}
        {panel.kind === "bag" && <BagPanel bag={bag} onQuantityChange={onQuantityChange} onRemove={(id) => {
          onRemoveBagLine(id);
          title.current?.focus({ preventScroll: true });
        }} onClose={onClose} isCatalog={isCatalog} />}
        {panel.kind === "menu" && (
          <nav className="panel-body mobile-nav" aria-label="Navegação principal">
            {navigation.map(({ label, href }) => (
              <a key={href} href={href} aria-current={currentPath === href ? "page" : undefined}>{label}</a>
            ))}
          </nav>
        )}
      </div>
    </dialog>
  );
}
