import React, { useEffect, useRef, useState } from 'react';
import { PRODUCT_CATEGORIES } from './productsData';
import './ProductsPage.css';

export default function ProductsPage({
  initialCategoryId = 'fiber',
  initialProductId = null,
  onNavigateHome,
  onEnquireProduct,
}) {
  const [activeCategoryId, setActiveCategoryId] = useState(initialCategoryId);
  const activeCategory =
    PRODUCT_CATEGORIES.find((c) => c.id === activeCategoryId) ||
    PRODUCT_CATEGORIES[0];

  const [activeProductId, setActiveProductId] = useState(
    initialProductId || activeCategory.products[0].id
  );

  const detailRef = useRef(null);

  useEffect(() => {
    const cat =
      PRODUCT_CATEGORIES.find((c) => c.id === initialCategoryId) ||
      PRODUCT_CATEGORIES[0];
    setActiveCategoryId(cat.id);
    if (
      initialProductId &&
      cat.products.some((p) => p.id === initialProductId)
    ) {
      setActiveProductId(initialProductId);
    } else {
      setActiveProductId(cat.products[0].id);
    }
  }, [initialCategoryId, initialProductId]);

  const activeProduct =
    activeCategory.products.find((p) => p.id === activeProductId) ||
    activeCategory.products[0];

  const handleSelectCategory = (cat) => {
    setActiveCategoryId(cat.id);
    setActiveProductId(cat.products[0].id);
  };

  const handleSelectProduct = (product, shouldScroll = false) => {
    setActiveProductId(product.id);
    if (shouldScroll && detailRef.current) {
      detailRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleGoToHomeSection = (sectionId) => {
    if (onNavigateHome) onNavigateHome();
    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    }
  };

  return (
    <div className="products-page">
      {/* Top Fixed Navbar */}
      <header className="prod-navbar">
        <div className="prod-navbar-inner">
          <button
            type="button"
            className="prod-nav-brand"
            onClick={() => handleGoToHomeSection('top')}
          >
            <img
              src="/uma-logo.webp"
              alt="Uma Yarns & Fibres"
              className="prod-nav-logo"
            />
            <div className="prod-nav-brand-text">
              <span className="prod-nav-title">Uma Yarns &amp; Fibres</span>
              <span className="prod-nav-sub">Coimbatore · India</span>
            </div>
          </button>

          <nav className="prod-nav-links" aria-label="Primary Navigation">
            <button
              type="button"
              className="prod-nav-link"
              onClick={() => handleGoToHomeSection('top')}
            >
              Home
            </button>
            <button
              type="button"
              className="prod-nav-link"
              onClick={() => handleGoToHomeSection('heritage')}
            >
              Heritage
            </button>
            <button
              type="button"
              className="prod-nav-link is-active"
              aria-current="page"
            >
              Products
            </button>
            <button
              type="button"
              className="prod-nav-link"
              onClick={() => handleGoToHomeSection('process')}
            >
              Process
            </button>
            <button
              type="button"
              className="prod-nav-link"
              onClick={() => handleGoToHomeSection('exports')}
            >
              Exports
            </button>
          </nav>

          <button
            type="button"
            className="prod-nav-cta"
            onClick={() =>
              onEnquireProduct &&
              onEnquireProduct({
                title: `${activeProduct.name} (${activeCategory.name})`,
                spec: activeProduct.subtitle,
              })
            }
          >
            Enquire Mill Lot
          </button>
        </div>
      </header>

      <div className="products-shell">
        {/* Breadcrumb & Return to Home */}
        <div className="prod-top-bar">
          <nav className="prod-breadcrumb" aria-label="Breadcrumb">
            <button
              type="button"
              className="prod-crumb-link"
              onClick={onNavigateHome}
            >
              Home
            </button>
            <span aria-hidden="true">/</span>
            <span>Products</span>
            <span aria-hidden="true">/</span>
            <span>{activeCategory.name}</span>
            <span aria-hidden="true">/</span>
            <span className="prod-crumb-current">{activeProduct.name}</span>
          </nav>

          <button
            type="button"
            className="prod-back-home"
            onClick={onNavigateHome}
          >
            ← Back to Home
          </button>
        </div>

        {/* Editorial Page Header */}
        <header className="prod-hero-head">
          <div>
            <div className="prod-kicker">
              <span className="prod-kicker-dot" aria-hidden="true" />
              <span>Mill Specification Catalogue · Coimbatore</span>
            </div>
            <h1 className="prod-headline">
              Fibres, Yarns, Fabrics &amp; <em>Finished Textiles.</em>
            </h1>
          </div>

          <p className="prod-lead">
            Select a product division below to inspect individual fibre grades,
            ring-spun and cellulosic yarn counts, woven and knitted fabrics,
            hospitality towels, and export garments.
          </p>
        </header>

        {/* STEP 1: Categories Selector Section */}
        <section
          className="prod-categories-section"
          aria-label="Select Product Category"
        >
          <span className="prod-section-label">
            Step 01 · Select Product Division
          </span>

          <div className="prod-categories-grid" role="tablist">
            {PRODUCT_CATEGORIES.map((cat) => {
              const isSelected = cat.id === activeCategory.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`prod-cat-card ${isSelected ? 'is-active' : ''}`}
                  onClick={() => handleSelectCategory(cat)}
                >
                  <div className="prod-cat-top">
                    <span>Division {cat.number}</span>
                    <span>
                      {cat.products.length}{' '}
                      {cat.products.length === 1 ? 'Line' : 'Lines'}
                    </span>
                  </div>
                  <h2 className="prod-cat-name">{cat.name}</h2>
                  <p className="prod-cat-tagline">{cat.tagline}</p>
                </button>
              );
            })}
          </div>
        </section>

        {/* STEP 2: Products Inside the Selected Category */}
        <section
          className="prod-items-bar"
          aria-label={`Products in ${activeCategory.name}`}
        >
          <div className="prod-items-bar-head">
            <h2 className="prod-items-bar-title">
              {activeCategory.name} Catalogue
            </h2>
            <p className="prod-items-bar-desc">{activeCategory.description}</p>
          </div>

          <div className="prod-item-pills" role="tablist">
            {activeCategory.products.map((prod) => {
              const isSelected = prod.id === activeProduct.id;
              return (
                <button
                  key={prod.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`prod-item-pill ${isSelected ? 'is-active' : ''}`}
                  onClick={() => handleSelectProduct(prod, false)}
                >
                  {prod.name}
                </button>
              );
            })}
          </div>
        </section>

        {/* STEP 3: Dedicated Product Page / Technical Dossier */}
        <article
          ref={detailRef}
          className="prod-detail-sheet"
          aria-label={activeProduct.name}
        >
          <div className="prod-detail-visual-col">
            <div className="prod-detail-image-frame">
              <img
                src={activeProduct.image}
                alt={activeProduct.name}
                className="prod-detail-image"
              />
            </div>

            <div className="prod-detail-caption">
              <span>
                {activeCategory.number} · {activeCategory.name}
              </span>
              <span>Coimbatore Mill Dispatch</span>
            </div>

            <div className="prod-highlights-box">
              <span className="prod-highlights-title">
                Mill &amp; Quality Highlights
              </span>
              <ul className="prod-highlights-list">
                {activeProduct.highlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="prod-detail-info-col">
            <span className="prod-detail-cat-tag">
              {activeCategory.name} Division
            </span>
            <h2 className="prod-detail-title">{activeProduct.name}</h2>
            <p className="prod-detail-subtitle">{activeProduct.subtitle}</p>

            <div className="prod-cert-row">
              {activeProduct.certifications.map((cert) => (
                <span key={cert} className="prod-cert-badge">
                  {cert}
                </span>
              ))}
            </div>

            <p className="prod-detail-summary">{activeProduct.summary}</p>

            <table className="prod-spec-table">
              <tbody>
                {activeProduct.specs.map((row) => (
                  <tr key={row.label}>
                    <th>{row.label}</th>
                    <td>{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="prod-actions-row">
              <button
                type="button"
                className="prod-btn-primary"
                onClick={() =>
                  onEnquireProduct &&
                  onEnquireProduct({
                    title: `${activeProduct.name} (${activeCategory.name})`,
                    spec: activeProduct.subtitle,
                  })
                }
              >
                <span>Enquire Bulk Lot &amp; Swatches</span>
                <span aria-hidden="true">→</span>
              </button>

              <button
                type="button"
                className="prod-btn-secondary"
                onClick={() =>
                  onEnquireProduct &&
                  onEnquireProduct({
                    title: `Test Report Request: ${activeProduct.name}`,
                    spec: 'Uster / Lab Quality Dossier',
                  })
                }
              >
                <span>Request Mill Test Report</span>
              </button>
            </div>
          </div>
        </article>

        {/* All Products in Current Category Overview */}
        {activeCategory.products.length > 1 && (
          <section
            className="prod-category-overview"
            aria-label={`All ${activeCategory.name} Products`}
          >
            <span className="prod-section-label">
              All Products in {activeCategory.name} ({activeCategory.products.length})
            </span>

            <div className="prod-overview-grid">
              {activeCategory.products.map((prod) => {
                const isSelected = prod.id === activeProduct.id;
                return (
                  <button
                    key={prod.id}
                    type="button"
                    className={`prod-mini-card ${
                      isSelected ? 'is-selected' : ''
                    }`}
                    onClick={() => handleSelectProduct(prod, true)}
                  >
                    <span className="prod-mini-sub">{prod.subtitle}</span>
                    <h3 className="prod-mini-title">{prod.name}</h3>
                    <p className="prod-mini-desc">{prod.summary}</p>
                    <span className="prod-mini-cta">
                      {isSelected ? 'Currently Viewing' : 'View Specifications →'}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}