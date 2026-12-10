import React, { useEffect, useState } from 'react';
import { PRODUCT_CATEGORIES } from './productsData';
import './ProductsPage.css';

export default function ProductsPage({
  initialCategoryId = 'fiber',
  initialProductId = null,
  onNavigateHome,
  onEnquireProduct,
}) {
  const [activeCategoryId, setActiveCategoryId] = useState(initialCategoryId);
  const [activeSubFilter, setActiveSubFilter] = useState('all');
  const [selectedDetail, setSelectedDetail] = useState(null);
  const [prevInitialCat, setPrevInitialCat] = useState(initialCategoryId);

  if (prevInitialCat !== initialCategoryId) {
    setPrevInitialCat(initialCategoryId);
    const matched = PRODUCT_CATEGORIES.find((c) => c.id === initialCategoryId);
    if (matched) {
      setActiveCategoryId(matched.id);
      setActiveSubFilter('all');
    }
  }

  const activeCategory =
    PRODUCT_CATEGORIES.find((c) => c.id === activeCategoryId) ||
    PRODUCT_CATEGORIES[0];

  useEffect(() => {
    if (!initialProductId) return;
    const found = activeCategory.products.find((p) => p.id === initialProductId);
    if (found) {
      setSelectedDetail({ category: activeCategory, product: found });
    }
  }, [initialProductId, activeCategory]);

  useEffect(() => {
    if (!selectedDetail) return;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedDetail(null);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedDetail]);

  const subFilters = activeCategory.subFilters || [];
  const visibleProducts =
    activeSubFilter === 'all' || !subFilters.length
      ? activeCategory.products
      : activeCategory.products.filter((p) => p.subFilter === activeSubFilter);

  const handleSelectCategory = (cat) => {
    setActiveCategoryId(cat.id);
    setActiveSubFilter('all');
    setSelectedDetail(null);
    if (typeof window !== 'undefined') {
      window.location.hash = `#products/${cat.id}`;
    }
  };

  const handleGoToHomeSection = (sectionId) => {
    setSelectedDetail(null);
    if (onNavigateHome) onNavigateHome();
    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    }
  };

  const handleOpenSpecs = (prod) => {
    setSelectedDetail({ category: activeCategory, product: prod });
  };

  const handleCloseSpecs = () => {
    setSelectedDetail(null);
  };

  const detailProduct = selectedDetail?.product;
  const detailCategory = selectedDetail?.category || activeCategory;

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
              <span className="prod-nav-title">UMA</span>
              <span className="prod-nav-sub">
                YARNS &amp; FIBRES · COIMBATORE
              </span>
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
                title: detailProduct
                  ? `${detailProduct.name} (${detailCategory.name})`
                  : `${activeCategory.name} Division`,
                spec: detailProduct?.subtitle || activeCategory.tagline,
              })
            }
          >
            Enquire Mill Lot
          </button>
        </div>
      </header>

      <main className="products-shell">
        {/* Breadcrumb */}
        <nav className="prod-breadcrumb" aria-label="Breadcrumb">
          <button
            type="button"
            className="prod-crumb-link"
            onClick={() => handleGoToHomeSection('top')}
          >
            Home
          </button>
          <span aria-hidden="true">/</span>
          <span>Products</span>
          <span aria-hidden="true">/</span>
          <span className="prod-crumb-current">
            Division {activeCategory.number} · {activeCategory.name}
          </span>
        </nav>

        {/* Capsule Division Switcher (01 · FIBER ... 05 · GARMENTS) */}
        <div
          className="prod-division-rail"
          role="tablist"
          aria-label="Product Divisions"
        >
          {PRODUCT_CATEGORIES.map((cat) => {
            const isSelected = cat.id === activeCategory.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`prod-division-pill${isSelected ? ' is-active' : ''}`}
                onClick={() => handleSelectCategory(cat)}
              >
                {cat.number} · {cat.name}
              </button>
            );
          })}
        </div>

        {/* Active Division Header */}
        <header className="prod-division-head">
          <h1 className="prod-division-title">
            {activeCategory.divisionTitle || activeCategory.title}
          </h1>
          <p className="prod-division-subtitle">{activeCategory.description}</p>
        </header>

        {/* Bracketed Sub-Filter Tabs for Multi-Product Divisions */}
        {subFilters.length > 0 && (
          <div
            className="prod-subfilter-row"
            role="tablist"
            aria-label={`Filter ${activeCategory.name}`}
          >
            {subFilters.map((filter) => {
              const isSelected = activeSubFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`prod-subfilter-btn${
                    isSelected ? ' is-active' : ''
                  }`}
                  onClick={() => setActiveSubFilter(filter.id)}
                >
                  [ {filter.label} ]
                </button>
              );
            })}
          </div>
        )}

        {/* 2-Column Horizontal Product Cards Grid */}
        <section
          className="prod-cards-grid"
          aria-label={`${activeCategory.name} Products`}
        >
          {visibleProducts.map((prod) => (
            <article key={prod.id} className="prod-card">
              <div className="prod-card-media">
                <img
                  src={prod.image}
                  alt={prod.name}
                  className="prod-card-img"
                  loading="lazy"
                />
              </div>

              <div className="prod-card-body">
                <h2 className="prod-card-title">{prod.name}</h2>

                <div className="prod-card-pills">
                  {(prod.pills || prod.certifications || [])
                    .slice(0, 3)
                    .map((tag) => (
                      <span key={tag} className="prod-card-pill">
                        {tag}
                      </span>
                    ))}
                </div>

                <p className="prod-card-spec">
                  {prod.specLine || prod.subtitle}
                </p>

                <button
                  type="button"
                  className="prod-card-btn"
                  onClick={() => handleOpenSpecs(prod)}
                >
                  <span>View Technical Specs</span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </article>
          ))}
        </section>
      </main>

      {/* Drop-Box Modal for Selected Product Details & Image */}
      {selectedDetail && detailProduct && (
        <div
          className="prod-dropbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="prod-dropbox-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) handleCloseSpecs();
          }}
        >
          <div className="prod-dropbox-modal">
            <div className="prod-dropbox-header">
              <span className="prod-dropbox-header-tag">
                {detailCategory.number} ·{' '}
                {detailCategory.name.toUpperCase()} DIVISION
              </span>
              <button
                type="button"
                className="prod-dropbox-close"
                onClick={handleCloseSpecs}
                aria-label="Close product details"
              >
                ×
              </button>
            </div>

            <div className="prod-dropbox-content">
              {/* Left Column: Meta, Product Image Drop-Box & Highlights */}
              <div className="prod-dropbox-left">
                <div className="prod-dropbox-meta">
                  <span>
                    {detailCategory.number} ·{' '}
                    {detailCategory.name.toUpperCase()}
                  </span>
                  <span>COIMBATORE MILL DISPATCH</span>
                </div>

                <div className="prod-dropbox-frame">
                  <img
                    src={detailProduct.image}
                    alt={detailProduct.name}
                    className="prod-dropbox-img"
                  />
                  <div className="prod-dropbox-caption">
                    <span>{detailProduct.name}</span>
                    <span>MILL SAMPLE</span>
                  </div>
                </div>

                {Array.isArray(detailProduct.highlights) &&
                  detailProduct.highlights.length > 0 && (
                    <div className="prod-dropbox-highlights">
                      <span className="prod-dropbox-highlights-title">
                        MILL &amp; QUALITY HIGHLIGHTS
                      </span>
                      <ul className="prod-dropbox-highlights-list">
                        {detailProduct.highlights.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}
              </div>

              {/* Right Column: Product Title, Subtitle, Certifications, Summary & Specs */}
              <div className="prod-dropbox-right">
                <span className="prod-dropbox-div-label">
                  {detailCategory.name.toUpperCase()} DIVISION
                </span>

                <h2 id="prod-dropbox-title" className="prod-dropbox-title">
                  {detailProduct.name}
                </h2>

                {detailProduct.subtitle && (
                  <p className="prod-dropbox-subtitle">
                    {detailProduct.subtitle}
                  </p>
                )}

                {Array.isArray(detailProduct.certifications) &&
                  detailProduct.certifications.length > 0 && (
                    <div className="prod-dropbox-certs">
                      {detailProduct.certifications.map((cert) => (
                        <span key={cert} className="prod-dropbox-cert">
                          {cert.toUpperCase()}
                        </span>
                      ))}
                    </div>
                  )}

                {detailProduct.summary && (
                  <p className="prod-dropbox-summary">
                    {detailProduct.summary}
                  </p>
                )}

                {Array.isArray(detailProduct.specs) &&
                  detailProduct.specs.length > 0 && (
                    <table className="prod-dropbox-table">
                      <tbody>
                        {detailProduct.specs.map((row) => (
                          <tr key={row.label}>
                            <th>{row.label.toUpperCase()}</th>
                            <td>{row.value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}

                <div className="prod-dropbox-actions">
                  <button
                    type="button"
                    className="prod-dropbox-cta"
                    onClick={() => {
                      const payload = {
                        title: `${detailProduct.name} (${detailCategory.name})`,
                        spec: detailProduct.subtitle || detailProduct.specLine,
                      };
                      handleCloseSpecs();
                      if (onEnquireProduct) onEnquireProduct(payload);
                    }}
                  >
                    <span>Enquire Bulk Lot &amp; Swatches</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}