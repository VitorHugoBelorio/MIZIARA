import { Menu, Search, ShoppingBag } from "lucide-react";
import "@fontsource/barlow-condensed/latin-800.css";
import "@fontsource-variable/manrope";
import { MotionConfig } from "motion/react";
import { useEffect, useState, type MouseEvent } from "react";
import { featuredProducts, products, homeUrl, navigation, readStoreLocation, type Category, type Product } from "./storefront/catalog";
import { Editorial, Footer, Hero, Showcase, Wordmark } from "./storefront/StoreHome";
import { StorePanel, type Panel } from "./storefront/StorePanel";
import { readBag, saveBag } from "./storefront/bag";
import { CatalogPage } from "./storefront/CatalogPage";
import { CollectionsPage } from "./storefront/CollectionsPage";
import { Welcome } from "./storefront/Welcome";
import { useStoreNavigation } from "./storefront/useStoreNavigation";
import "./styles.css";
import "./storefront/panel.css";

const homeTitle = document.title;

export default function App() {
  const [category, setCategory] = useState<Category>("Todos");
  const [panel, setPanel] = useState<Panel>({ kind: "search" });
  const [panelOpen, setPanelOpen] = useState(false);
  const [bag, setBag] = useState(readBag);
  const url = useStoreNavigation(() => setPanelOpen(false));
  const classicOpening = url.searchParams.get("abertura") === "classica";
  const storePage = readStoreLocation(url);
  const isHome = storePage.kind === "home";
  const isCatalog = storePage.kind === "catalog";
  const currentPath = url.pathname.replace(/\/$/, "");
  const pageTitle = storePage.kind === "collections" ? "Coleções" :
    storePage.kind === "catalog" ? storePage.category === "Todos" ? "Catálogo" : storePage.category : null;
  const bagCount = bag.reduce((total, line) => total + line.quantity, 0);
  const visibleProducts = (category === "Todos" ? featuredProducts : products.filter((product) => product.category === category));

  useEffect(() => { saveBag(bag); }, [bag]);
  useEffect(() => {
    document.title = pageTitle ? pageTitle + " | Miziara Fightwear" : homeTitle;
  }, [pageTitle]);

  function showPanel(next: Panel) {
    setPanel(next);
    setPanelOpen(true);
  }

  function showProduct(product: Product) {
    showPanel({ kind: "product", product });
  }

  function showProductById(id: string) {
    const product = products.find((item) => item.id === id);
    if (product) showProduct(product);
  }

  function shop(event: MouseEvent<HTMLAnchorElement>, nextCategory: Category) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setCategory(nextCategory);
    document.getElementById("vitrine-title")?.focus({ preventScroll: true });
    document.getElementById("vitrine")?.scrollIntoView();
  }

  function addToBag(product: Product, size: string) {
    if (!product.sizes.includes(size)) return;
    const id = `${product.id}-${size}`;
    setBag((current) => {
      const matchingLine = current.find((line) => line.id === id);
      if (!matchingLine) return [...current, { id, product, size, quantity: 1 }];
      return current.map((line) => line.id === id ? { ...line, quantity: line.quantity + 1 } : line);
    });
    showPanel({ kind: "bag" });
  }

  function updateQuantity(id: string, increment: number) {
    setBag((current) =>
      current
        .map((line) => line.id === id ? { ...line, quantity: line.quantity + increment } : line)
        .filter((line) => line.quantity > 0),
    );
  }

  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.3 }}>
      <div id="inicio" className={isHome && !classicOpening ? "welcome-home" : undefined}>
        <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
        <div className="announcement">Entregas em todo o Brasil</div>
        <header className="site-header">
          <div className="shell header-inner">
            <button className="icon-button mobile-menu" type="button" aria-label="Abrir menu" onClick={() => showPanel({ kind: "menu" })}>
              <Menu size={22} strokeWidth={1.6} />
            </button>
            <a className="header-brand" href={isHome ? "#inicio" : homeUrl} aria-label="Miziara Fightwear, início"><Wordmark /></a>
            <nav className="desktop-nav" aria-label="Navegação principal">
              {navigation.map(({ label, href }) => (
                <a className="store-nav-link" key={href} href={href} aria-current={currentPath === href ? "page" : undefined}>{label}</a>
              ))}
            </nav>
            <div className="header-actions">
              <button className="icon-button" type="button" aria-label="Buscar produtos" onClick={() => showPanel({ kind: "search" })}>
                <Search size={20} strokeWidth={1.6} />
              </button>
              <button className="icon-button bag-button" type="button" aria-label={`Abrir sacola, ${bagCount} ${bagCount === 1 ? "item" : "itens"}`} onClick={() => showPanel({ kind: "bag" })}>
                <ShoppingBag size={20} strokeWidth={1.6} />
                <span aria-hidden="true">{bagCount}</span>
              </button>
            </div>
          </div>
        </header>
        <main id="conteudo" tabIndex={-1}>
          {storePage.kind === "catalog" && (
            <CatalogPage key={url.pathname + url.search} section={storePage.category} collection={"collection" in storePage ? storePage.collection : undefined} onProduct={showProduct} />
          )}
          {storePage.kind === "collections" && <CollectionsPage />}
          {storePage.kind === "home" && (
            <>
              {classicOpening
                ? <Hero onShop={shop} onCollection={showProductById} />
                : <Welcome onShop={shop} onCollection={showProductById} />}
              <Showcase items={visibleProducts} category={category} setCategory={setCategory} onSelect={showProduct} />
              <Editorial onCollection={showProductById} />
            </>
          )}
        </main>
        <Footer isHome={isHome} />
      </div>
      <StorePanel
        panel={panel}
        open={panelOpen}
        bag={bag}
        onClose={() => setPanelOpen(false)}
        isCatalog={isCatalog}
        currentPath={currentPath}
        onProduct={showProduct}
        onAddToBag={addToBag}
        onQuantityChange={updateQuantity}
      />
    </MotionConfig>
  );
}
