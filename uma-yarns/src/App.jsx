import React from 'react';
import Hero from './pages/home/Hero';
import Heritage from './pages/home/Heritage';
import ProductShowcase from './pages/home/materials/ProductShowcase';
import ExportSection from './pages/home/exports/ExportSection';

export default function App() {
  const handleEnquireProduct = (product) => {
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
  };

  return (
    <main id="top">
      <Hero />
      <Heritage />
      <ProductShowcase onEnquireProduct={handleEnquireProduct} />
      <ExportSection />
    </main>
  );
}