import React, { useEffect, useRef, useState } from 'react';
import { PRODUCT_CATEGORIES } from './productsData';
import UmaRotatingLogo from '../../components/logo/UmaRotatingLogo';
import './ProductsPage.css';

export default function ProductsPage({
  initialCategoryId = 'fiber',
  initialProductId = null,
  onSelectRoute,
  onNavigateHome,
  onEnquireProduct,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const [activeCategoryId, setActiveCategoryId] = useState(initialCategoryId);
  const [activeSubFilter, setActiveSubFilter] = useState('all');
  const [selectedDetail, setSelectedDetail] = useState(() => {
    if (!initialProductId) return null;
    const cat =
      PRODUCT_CATEGORIES.find((c) => c.id === initialCategoryId) ||
      PRODUCT_CATEGORIES[0];
    const prod = cat.products.find((p) => p.id === initialProductId);
    return prod ? { category: cat, product: prod } : null;
  });
  const [prevInitialCat, setPrevInitialCat] = useState(initialCategoryId);
  const [prevInitialProd, setPrevInitialProd] = useState(initialProductId);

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

  if (prevInitialProd !== initialProductId) {
    setPrevInitialProd(initialProductId);
    if (!initialProductId) {
      setSelectedDetail(null);
    } else {
      const found = activeCategory.products.find((p) => p.id === initialProductId);
      setSelectedDetail(found ? { category: activeCategory, product: found } : null);
    }
  }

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
    if (onSelectRoute) {
      onSelectRoute(cat.id, null);
    } else if (typeof window !== 'undefined') {
      window.history.pushState(null, '', `/products/${cat.id}`);
    }
  };

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onPointerDown = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const handleGoToHomeSection = (sectionId) => {
    setMenuOpen(false);
    setSelectedDetail(null);
    if (onNavigateHome) onNavigateHome(sectionId);
  };

  const handleOpenSpecs = (prod) => {
    setSelectedDetail({ category: activeCategory, product: prod });
    if (onSelectRoute) {
      onSelectRoute(activeCategory.id, prod.id);
    } else if (typeof window !== 'undefined') {
      window.history.pushState(null, '', `/products/${activeCategory.id}/${prod.id}`);
    }
  };

  const handleCloseSpecs = () => {
    setSelectedDetail(null);
    if (onSelectRoute) {
      onSelectRoute(activeCategory.id, null);
    } else if (typeof window !== 'undefined') {
      window.history.pushState(null, '', `/products/${activeCategory.id}`);
    }
  };

  const detailProduct = selectedDetail?.product;
  const detailCategory = selectedDetail?.category || activeCategory;

  return (
    <div className="products-page">
      {/* Top Fixed Navbar */}
      <header className="prod-navbar">
        <div className="prod-navbar-inner">
          <div className="prod-menu-wrap" ref={menuRef}>
            <button
              type="button"
              className="prod-menu-btn"
              aria-expanded={menuOpen}
              aria-haspopup="true"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                aria-hidden="true"
              >
                {menuOpen ? (
                  <>
                    <line x1="6" y1="6" x2="18" y2="18" />
                    <line x1="18" y1="6" x2="6" y2="18" />
                  </>
                ) : (
                  <>
                    <line x1="4" y1="7" x2="20" y2="7" />
                    <line x1="4" y1="12" x2="20" y2="12" />
                    <line x1="4" y1="17" x2="20" y2="17" />
                  </>
                )}
              </svg>
              <span className="prod-menu-label">Menu</span>
            </button>

            {menuOpen && (
              <nav className="prod-menu-dropdown" aria-label="Primary Navigation">
                <button
                  type="button"
                  className="prod-menu-item"
                  onClick={() => handleGoToHomeSection('top')}
                >
                  Home
                </button>
                <button
                  type="button"
                  className="prod-menu-item"
                  onClick={() => handleGoToHomeSection('heritage')}
                >
                  Heritage
                </button>
                <button
                  type="button"
                  className="prod-menu-item is-active"
                  aria-current="page"
                  onClick={() => setMenuOpen(false)}
                >
                  Products
                </button>
                <button
                  type="button"
                  className="prod-menu-item"
                  onClick={() => handleGoToHomeSection('process')}
                >
                  Spinning Process
                </button>
                <button
                  type="button"
                  className="prod-menu-item"
                  onClick={() => handleGoToHomeSection('exports')}
                >
                  Global Exports
                </button>
                <button
                  type="button"
                  className="prod-menu-item"
                  onClick={() => handleGoToHomeSection('contact')}
                >
                  Contact
                </button>
              </nav>
            )}
          </div>

          <button
            type="button"
            className="prod-nav-brand"
            aria-label="UMA Yarns & Fibres home"
            onClick={() => handleGoToHomeSection('top')}
          >
            <UmaRotatingLogo />
          </button>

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
            Business Enquiry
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
          {activeCategory.seoOverview && (
            <p className="prod-division-seo">{activeCategory.seoOverview}</p>
          )}
        </header>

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
                  alt={`Bulk ${prod.name}${prod.subtitle ? ` — ${prod.subtitle}` : ''} | Uma Yarns & Fibres Coimbatore`}
                  width="400"
                  height="400"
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
                    alt={`Bulk ${detailProduct.name}${detailProduct.subtitle ? ` — ${detailProduct.subtitle}` : ''} | Uma Yarns & Fibres Coimbatore`}
                    width="640"
                    height="640"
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
                    <span>Enquire Bulk Lot</span>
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