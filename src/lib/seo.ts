import { COMPANY_CONTACT, PRODUCTS, type ProductItem } from '../data/catalog';

export const CANONICAL_BASE_URL = 'https://asterwebsite-mocha.vercel.app';

export type PageId = 'home' | 'about' | 'products' | 'industries' | 'why-us' | 'contact';
export type RouteId = PageId | 'admin';

export interface RouteState {
  page: RouteId;
  productSlug?: string;
}

export interface PageMetaConfig {
  title: string;
  description: string;
  breadcrumb: string;
  path: string;
  robots: string;
  ogType?: 'website' | 'product';
  image?: string;
}

const STATIC_PAGE_META: Record<RouteId, PageMetaConfig> = {
  home: {
    title: 'Aster Engineering Pune | Industrial Valves, Manifolds & Tube Fittings',
    description:
      'Aster Engineering in Talawade, Pune supplies needle, ball, gate, globe & check valves, 2/3/5-way manifolds, double compression tube fittings, condensate pots & pressure snubbers.',
    breadcrumb: 'Home',
    path: '/',
    robots: 'index, follow',
    ogType: 'website',
  },
  about: {
    title: 'About Aster Engineering Pune | Industrial Valves Manufacturer Since 2006',
    description:
      'Learn about Aster Engineering (Aster Valves) in Jyotiba Nagar, Talawade, Pune. Precision CNC & VMC machining of industrial valves, manifolds, and fittings since 2006.',
    breadcrumb: 'About Us',
    path: '/about',
    robots: 'index, follow',
    ogType: 'website',
  },
  products: {
    title: 'Valves, Manifolds & Tube Fittings Catalog | Aster Engineering Pune',
    description:
      'Browse needle, ball, gate, globe & check valves, 2/3/5-way manifold valves, double compression tube fittings, hydraulic fittings, condensate pots & pressure snubbers.',
    breadcrumb: 'Our Products',
    path: '/products',
    robots: 'index, follow',
    ogType: 'website',
  },
  industries: {
    title: 'Industries Served | Oil & Gas, Chemical & Power Valves – Aster Engineering',
    description:
      'Alloy-matched valves, manifolds, and tube fittings for oil & gas, chemical processing, power generation, and process instrumentation plants across India.',
    breadcrumb: 'Industries',
    path: '/industries',
    robots: 'index, follow',
    ogType: 'website',
  },
  'why-us': {
    title: 'Why Choose Aster Engineering | 100% Hydrotested Valves in Pune',
    description:
      'In-house CNC machining in Talawade, Pune with 100% hydrostatic & pneumatic seat testing, Go/No-Go thread gauging, and EN 10204 3.1 traceability.',
    breadcrumb: 'Why Choose Us',
    path: '/why-us',
    robots: 'index, follow',
    ogType: 'website',
  },
  contact: {
    title: 'Contact Aster Engineering Pune | Request Valve & Manifold Quote',
    description:
      'Contact Aster Engineering at Gat No. 78, Jyotiba Nagar, Talawade, Pune (+91 9881233606) for factory quotations on valves, manifolds, and fittings.',
    breadcrumb: 'Contact Us',
    path: '/contact',
    robots: 'index, follow',
    ogType: 'website',
  },
  admin: {
    title: 'Sales Enquiries Portal | Aster Engineering',
    description: 'Internal sales enquiry management portal for Aster Engineering.',
    breadcrumb: 'Sales Enquiries Portal',
    path: '/admin',
    robots: 'noindex, nofollow',
    ogType: 'website',
  },
};

export function getRouteMeta(route: RouteState): { meta: PageMetaConfig; product?: ProductItem } {
  if (route.page === 'products' && route.productSlug) {
    const product = PRODUCTS.find((p) => p.id === route.productSlug);
    if (product) {
      return {
        product,
        meta: {
          title: product.seoTitle,
          description: product.seoDescription,
          breadcrumb: product.name,
          path: `/products/${product.id}`,
          robots: 'index, follow',
          ogType: 'product',
          image: product.image,
        },
      };
    }
  }
  return { meta: STATIC_PAGE_META[route.page] };
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let el = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.rel = 'canonical';
    document.head.appendChild(el);
  }
  el.href = href;
}

function upsertDynamicJsonLd(payload: Record<string, unknown> | Record<string, unknown>[]) {
  const existing = document.head.querySelector(
    'script[type="application/ld+json"][data-seo-dynamic="true"]'
  );
  if (existing) {
    existing.textContent = JSON.stringify(payload);
    return;
  }
  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.setAttribute('data-seo-dynamic', 'true');
  script.textContent = JSON.stringify(payload);
  document.head.appendChild(script);
}

export function applySeoForRoute(route: RouteState): PageMetaConfig {
  const { meta, product } = getRouteMeta(route);
  const canonicalUrl = `${CANONICAL_BASE_URL}${meta.path}`;
  const ogImage = meta.image
    ? `${CANONICAL_BASE_URL}${meta.image}`
    : `${CANONICAL_BASE_URL}/src/assets/images/hero_valve_precision_1795783133399.jpg`;

  document.title = meta.title;
  upsertCanonical(canonicalUrl);

  upsertMeta('name', 'description', meta.description);
  upsertMeta('name', 'robots', meta.robots);

  upsertMeta('property', 'og:type', meta.ogType ?? 'website');
  upsertMeta('property', 'og:url', canonicalUrl);
  upsertMeta('property', 'og:title', meta.title);
  upsertMeta('property', 'og:description', meta.description);
  upsertMeta('property', 'og:image', ogImage);

  upsertMeta('name', 'twitter:title', meta.title);
  upsertMeta('name', 'twitter:description', meta.description);
  upsertMeta('name', 'twitter:image', ogImage);

  // Build route-specific Schema.org structured data using only verified company/catalog facts
  const graph: Record<string, unknown>[] = [];

  if (route.page !== 'home' && route.page !== 'admin') {
    const breadcrumbItems: Record<string, unknown>[] = [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${CANONICAL_BASE_URL}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: STATIC_PAGE_META[route.page].breadcrumb,
        item: `${CANONICAL_BASE_URL}${STATIC_PAGE_META[route.page].path}`,
      },
    ];

    if (product) {
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 3,
        name: product.name,
        item: canonicalUrl,
      });
    }

    graph.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbItems,
    });
  }

  if (product) {
    graph.push({
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name,
      sku: product.code,
      category: product.category,
      description: product.summary,
      image: `${CANONICAL_BASE_URL}${product.image}`,
      url: canonicalUrl,
      brand: {
        '@type': 'Brand',
        name: 'Aster Engineering',
      },
      manufacturer: {
        '@type': 'Organization',
        name: 'Aster Engineering',
        url: `${CANONICAL_BASE_URL}/`,
        telephone: COMPANY_CONTACT.phoneMobile,
        email: COMPANY_CONTACT.email,
      },
      material: product.materials,
      additionalProperty: [
        {
          '@type': 'PropertyValue',
          name: 'Pressure Rating',
          value: product.pressureRating,
        },
        ...(product.tempRange
          ? [
              {
                '@type': 'PropertyValue',
                name: 'Temperature Range',
                value: product.tempRange,
              },
            ]
          : []),
        ...(product.sizeRange
          ? [
              {
                '@type': 'PropertyValue',
                name: 'Size Range',
                value: product.sizeRange,
              },
            ]
          : []),
        {
          '@type': 'PropertyValue',
          name: 'End Connections',
          value: product.endConnections,
        },
        {
          '@type': 'PropertyValue',
          name: 'Standards',
          value: product.standards,
        },
      ],
    });
  } else if (route.page === 'products' && PRODUCTS.length > 0) {
    graph.push({
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Aster Engineering Industrial Valves, Manifolds & Tube Fittings',
      url: canonicalUrl,
      numberOfItems: PRODUCTS.length,
      itemListElement: PRODUCTS.map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        url: `${CANONICAL_BASE_URL}/products/${item.id}`,
        name: item.name,
      })),
    });
  }

  if (graph.length > 0) {
    upsertDynamicJsonLd(graph.length === 1 ? graph[0] : graph);
  } else {
    const existing = document.head.querySelector(
      'script[type="application/ld+json"][data-seo-dynamic="true"]'
    );
    if (existing) existing.remove();
  }

  return meta;
}
