import { PRODUCT_CATEGORIES } from '../pages/products/productsData.js';

export const SITE_URL = 'https://www.umayarnsandfibres.com';

const HOME_SEO = {
  title:
    'UMA Yarns & Fibres | Bulk Yarn, Fibre, Greige Fabric & Garment Manufacturer in Coimbatore, Tamil Nadu',
  description:
    'UMA Yarns & Fibres is a bulk textile manufacturer in Coimbatore, Tamil Nadu, India supplying recycled cotton & viscose fibres, ring-spun & compact yarns, greige & knitted fabrics, and OEM garments worldwide.',
  canonical: `${SITE_URL}/`,
  ogImage: `${SITE_URL}/hero-image.png`,
};

function buildOrganizationNode() {
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'LocalBusiness'],
    name: 'Uma Yarns and Fibres',
    alternateName: 'UMA Yarns & Fibres',
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/uma-logo.webp`,
    image: `${SITE_URL}/hero-image.png`,
    description: HOME_SEO.description,
    telephone: '+91-96007-18522',
    email: ['Gautham@umayarnsandfibres.com', 'Umayarnsandfibres@gmail.com'],
    address: {
      '@type': 'PostalAddress',
      streetAddress: '3/233a, Barathi Nagar, K. Vadamadurai',
      addressLocality: 'Coimbatore',
      addressRegion: 'Tamil Nadu',
      postalCode: '641017',
      addressCountry: 'IN',
    },
    hasMap: 'https://maps.app.goo.gl/tybVJ3AzRNeucAmh8',
    areaServed: ['Coimbatore', 'Tamil Nadu', 'India', 'Worldwide'],
  };
}

export function getRouteSeo({ view = 'home', categoryId = 'fiber', productId = null } = {}) {
  if (view !== 'products') {
    return {
      ...HOME_SEO,
      jsonLd: [buildOrganizationNode()],
    };
  }

  const category =
    PRODUCT_CATEGORIES.find((c) => c.id === categoryId) || PRODUCT_CATEGORIES[0];
  const product = productId
    ? category.products.find((p) => p.id === productId) || null
    : null;

  if (product) {
    const url = `${SITE_URL}/products/${category.id}/${product.id}`;
    const imgUrl = product.image?.startsWith('http')
      ? product.image
      : `${SITE_URL}${product.image || '/hero-image.png'}`;

    const additionalProperty = (product.specs || []).map((s) => ({
      '@type': 'PropertyValue',
      name: s.label,
      value: s.value,
    }));

    if (product.certifications?.length) {
      additionalProperty.push({
        '@type': 'PropertyValue',
        name: 'Certifications',
        value: product.certifications.join(', '),
      });
    }

    return {
      title: `${product.name} — Bulk ${category.name} Supplier Coimbatore | UMA Yarns & Fibres`,
      description: `${product.name}: ${product.summary} Supplied in bulk from Coimbatore, Tamil Nadu, India.`,
      canonical: url,
      ogImage: imgUrl,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            {
              '@type': 'ListItem',
              position: 2,
              name: category.name,
              item: `${SITE_URL}/products/${category.id}`,
            },
            { '@type': 'ListItem', position: 3, name: product.name, item: url },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: product.name,
          description: product.summary,
          image: imgUrl,
          category: category.divisionTitle || category.name,
          brand: {
            '@type': 'Brand',
            name: 'UMA Yarns & Fibres',
          },
          manufacturer: {
            '@type': 'Organization',
            name: 'Uma Yarns and Fibres',
            url: `${SITE_URL}/`,
          },
          additionalProperty,
          url,
        },
      ],
    };
  }

  const divUrl = `${SITE_URL}/products/${category.id}`;
  const divImg = category.heroImage
    ? `${SITE_URL}${category.heroImage}`
    : `${SITE_URL}/hero-image.png`;

  return {
    title: `${category.name} Division — Bulk ${category.divisionTitle} | UMA Yarns & Fibres Coimbatore`,
    description: `${category.description} Bulk mill-direct supply from Coimbatore, Tamil Nadu, India.`,
    canonical: divUrl,
    ogImage: divImg,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: category.name, item: divUrl },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: `${category.name} — ${category.divisionTitle}`,
        description: category.description,
        url: divUrl,
      },
    ],
  };
}

function setMetaTag(attr, key, content) {
  if (typeof document === 'undefined') return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function applyRouteSeo(route) {
  if (typeof document === 'undefined') return;
  const meta = getRouteSeo(route);

  document.title = meta.title;
  setMetaTag('name', 'description', meta.description);
  setMetaTag('property', 'og:title', meta.title);
  setMetaTag('property', 'og:description', meta.description);
  setMetaTag('property', 'og:url', meta.canonical);
  setMetaTag('property', 'og:image', meta.ogImage);
  setMetaTag('name', 'twitter:title', meta.title);
  setMetaTag('name', 'twitter:description', meta.description);
  setMetaTag('name', 'twitter:image', meta.ogImage);

  let canonicalEl = document.head.querySelector('link[rel="canonical"]');
  if (!canonicalEl) {
    canonicalEl = document.createElement('link');
    canonicalEl.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalEl);
  }
  canonicalEl.setAttribute('href', meta.canonical);

  let ldEl = document.head.querySelector('#uma-route-jsonld');
  if (!ldEl) {
    ldEl = document.createElement('script');
    ldEl.id = 'uma-route-jsonld';
    ldEl.type = 'application/ld+json';
    document.head.appendChild(ldEl);
  }
  ldEl.textContent = JSON.stringify(meta.jsonLd.length === 1 ? meta.jsonLd[0] : meta.jsonLd);
}
