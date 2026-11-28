import { collectionUrl, collections, homeUrl, media } from "./catalog";

export function CollectionsPage() {
  return (
    <>
      <section className="catalog-heading editorial-heading collections-heading" aria-labelledby="collections-title">
        <div className="shell editorial-heading-copy">
          <nav className="catalog-crumb" aria-label="Localização">
            <a className="text-link" href={homeUrl}>Início</a><span aria-hidden="true">/</span>
            <span aria-current="page">Coleções</span>
          </nav>
          <h1 className="display editorial-title" id="collections-title"><span>Coleções<span className="editorial-dot">.</span></span></h1>
          <p>Veja as estampas da Miziara de perto e explore as peças de cada linha.</p>
        </div>
      </section>
      <section className="shell collection-index" aria-label="Coleções em destaque">
        {collections.map((collection) => (
          <article
            key={collection.id}
            className={`collection-feature collection-feature--${collection.id}`}
          >
            <a href={collectionUrl(collection.id)} className="collection-feature-media" aria-label={`Explorar coleção ${collection.name}`}>
              <img src={media + collection.image} alt={collection.alt} loading="lazy" decoding="async" width="680" height="640" />
            </a>
            <div className="collection-feature-copy">
              <h2 className="display">{collection.name}</h2>
              <p>{collection.description}</p>
              <a className="button button-dark" href={collectionUrl(collection.id)}>Ver peças da coleção</a>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
