import React from 'react';
import Hero from './pages/home/Hero';
import Heritage from './pages/home/Heritage';
import ProductShowcase from './pages/home/materials/ProductShowcase';
import ExportSection from './pages/home/exports/ExportSection';
import MakingProcess from './pages/home/makingProcess/MakingProcess';
import Footer from './components/footer/Footer';

export default function App() {
  const handleOpenEnquiry = () => {
    const enquiryBtn = document.querySelector('.hero-nav-cta');
    if (enquiryBtn) {
      enquiryBtn.click();
    }
  };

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
    <div id="top">
      <main>
        <Hero />
        <Heritage />
        <ProductShowcase onEnquireProduct={handleEnquireProduct} />
        <MakingProcess />
        <ExportSection />
      </main>
      <Footer onOpenEnquiry={handleOpenEnquiry} />
    </div>
  );
}