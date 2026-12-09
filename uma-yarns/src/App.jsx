import React, { useEffect, useState } from 'react';
import Hero from './pages/home/Hero';
import Heritage from './pages/home/Heritage';
import ProductShowcase from './pages/home/materials/ProductShowcase';
import ExportSection from './pages/home/exports/ExportSection';
import MakingProcess from './pages/home/makingProcess/MakingProcess';
import Footer from './components/footer/Footer';
import ProductsPage from './pages/products/ProductsPage';

export default function App() {
  const [view, setView] = useState(() =>
    window.location.hash.startsWith('#products') ? 'products' : 'home'
  );
  const [selectedCategory, setSelectedCategory] = useState('fiber');
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#products')) {
        const parts = hash.replace('#products', '').split('/').filter(Boolean);
        if (parts[0]) setSelectedCategory(parts[0]);
        setSelectedProduct(parts[1] || null);
        setView('products');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        setView('home');
      }
    };

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const navigateToProducts = (categoryId = 'fiber', productId = null) => {
    setSelectedCategory(categoryId);
    setSelectedProduct(productId);
    setView('products');
    window.location.hash = productId
      ? `#products/${categoryId}/${productId}`
      : `#products/${categoryId}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToHome = () => {
    setView('home');
    window.history.replaceState(null, '', window.location.pathname);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenEnquiry = () => {
    if (view !== 'home') {
      setView('home');
      window.history.replaceState(null, '', window.location.pathname);
    }
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      window.dispatchEvent(new CustomEvent('uma:open-enquiry'));
      const enquiryBtn = document.querySelector('.hero-nav-cta');
      if (enquiryBtn) enquiryBtn.click();
    }, 120);
  };

  const handleEnquireProduct = (product) => {
    if (view !== 'home') {
      setView('home');
      window.history.replaceState(null, '', window.location.pathname);
    }
    setTimeout(() => {
      const heroEl = document.getElementById('top');
      if (heroEl) {
        heroEl.scrollIntoView({ behavior: 'smooth' });
      }
      const enquiryBtn = document.querySelector('.hero-nav-cta');
      if (enquiryBtn) {
        setTimeout(() => enquiryBtn.click(), 350);
      }
      if (product?.title) {
        window.dispatchEvent(
          new CustomEvent('uma:preselect-enquiry', { detail: product })
        );
      }
    }, 120);
  };

  return (
    <div id="top">
      <main>
        {view === 'products' ? (
          <ProductsPage
            initialCategoryId={selectedCategory}
            initialProductId={selectedProduct}
            onNavigateHome={navigateToHome}
            onEnquireProduct={handleEnquireProduct}
          />
        ) : (
          <>
            <Hero onOpenProducts={() => navigateToProducts('fiber')} />
            <Heritage />
            <ProductShowcase onEnquireProduct={handleEnquireProduct} />
            <MakingProcess />
            <ExportSection />
          </>
        )}
      </main>
      <Footer onOpenEnquiry={handleOpenEnquiry} />
    </div>
  );
}