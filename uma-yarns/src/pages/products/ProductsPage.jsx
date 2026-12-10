import React, { useState } from 'react';
import { PRODUCT_CATEGORIES } from './productsData';
import './ProductsPage.css';

export default function ProductsPage({
  initialCategoryId = 'fiber',
  onNavigateHome,
  onEnquireProduct,
}) {
  const [activeCategoryId, setActiveCategoryId] = useState(initialCategoryId);
  const [activeSubFilter, setActiveSubFilter] = useState('all');
  const [prevInitialCat, setPrevInitialCat] = useState(initialCategoryId);

  // Sync category cleanly if navigated via external prop change without triggering cascading effect
  if (prevInitialCat !== initialCategoryId) {
    setPrevInitialCat(initialCategoryId);
    const matched = PRODUCT_CATEGORIES.find((c) => c.id === initialCategoryId);
    if (matched) {
      setActiveCategoryId(matched.id);
      setActiveSubFilter('all');
    }
  }

  const activeCategory =
    PRODUCT_CATEGORIES.find((c) => c.id === activeCategoryId) || PRODUCT_CATEGORIES[0];

  const subFilters = activeCategory.subFilters || [];
  const visibleProducts =
    activeSubFilter === 'all' || !subFilters.length
      ? activeCategory.products
      : activeCategory.products.filter((p) => p.subFilter === activeSubFilter);

  const handleSelectCategory = (cat) => {
    setActiveCategoryId(cat.id);
    setActiveSubFilter('all');
    if (typeof window !== 'undefined') {
      window.location.hash = `#products/${cat.id}`;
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
            <img src="/uma-logo.webp" alt="Uma Yarns & Fibres" className="prod-nav-logo" />
            <div className="prod-nav-brand-text">
              <span className="prod-nav-title">UMA</span>
              <span className="prod-nav-sub">YARNS &amp; FIBRES · COIMBATORE</span>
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
            <button type="button" className="prod-nav-link is-active" aria-current="page">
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
                title: `${activeCategory.name} Division`,
                spec: activeCategory.tagline,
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
        <div className="prod-division-rail" role="tablist" aria-label="Product Divisions">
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
          <h1 className="prod-division-title">{activeCategory.divisionTitle}</h1>
          <p className="prod-division-subtitle">{activeCategory.description}</p>
        </header>

        {/* Bracketed Sub-Filter Tabs for Multi-Product Divisions */}
        {subFilters.length > 0 && (
          <div className="prod-subfilter-row" role="tablist" aria-label={`Filter ${activeCategory.name}`}>
            {subFilters.map((filter) => {
              const isSelected = activeSubFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`prod-subfilter-btn${isSelected ? ' is-active' : ''}`}
                  onClick={() => setActiveSubFilter(filter.id)}
                >
                  [ {filter.label} ]
                </button>
              );
            })}
          </div>
        )}

        {/* 2-Column Horizontal Product Cards Grid (No Detail Modal / No-Op On Click Yet) */}
        <section className="prod-cards-grid" aria-label={`${activeCategory.name} Products`}>
          {visibleProducts.map((prod) => (
            <article key={prod.id} className="prod-card">
              <div className="prod-card-media">
                <img src={prod.image} alt={prod.name} className="prod-card-img" loading="lazy" />
              </div>

              <div className="prod-card-body">
                <h2 className="prod-card-title">{prod.name}</h2>

                <div className="prod-card-pills">
                  {(prod.pills || prod.certifications || []).slice(0, 3).map((tag) => (
                    <span key={tag} className="prod-card-pill">
                      {tag}
                    </span>
                  ))}
                </div>

                <p className="prod-card-spec">{prod.specLine || prod.subtitle}</p>

                <button
                  type="button"
                  className="prod-card-btn"
                  onClick={() => {}}
                >
                  <span>View Technical Specs</span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}
