import { COMPANY_CONTACT, PRODUCTS, type ProductItem } from '../data/catalog';

export const CANONICAL_BASE_URL = 'https://www.astervalves.in';

export type PageId = 'home' | 'about' | 'products' | 'industries' | 'why-us' | 'contact';
export type RouteId = PageId | 'admin';

export interface RouteState {
  page: RouteId;
  productSlug?: string;
}

export interface PageMetaConfig {
  title: string;
  description: string;
  keywords: string;
  breadcrumb: string;
  path: string;
  robots: string;
  ogType?: 'website' | 'product';
  image?: string;
}

const STATIC_PAGE_META: Record<RouteId, PageMetaConfig> = {
  home: {
    title: 'Aster Engineering Pune | Industrial Valves, Manifolds & Instrumentation Fittings',
    description:
      'Aster Engineering, Pune, offers industrial valves, needle valves, manifold valves, ball valves, instrumentation fittings, double compression fittings and industrial flow control solutions.',
    keywords:
      'Aster Engineering Pune, Aster Valves Pune, Aster Engineering India, Industrial Valves Supplier Pune, Industrial Valves Manufacturer Pune, Instrumentation Valves Supplier',
    breadcrumb: 'Home',
    path: '/',
    robots: 'index, follow',
    ogType: 'website',
  },
  about: {
    title: 'About Aster Engineering Pune | Industrial Valves Manufacturer Since 2006',
    description:
      'Aster Engineering in Jyotibanagar, Talawade, Pune manufactures stainless steel industrial valves, needle valves, ball valves, manifold valves and double compression tube fittings.',
    keywords:
      'Aster Engineering Pune, Aster Engineering India, Industrial Valves Manufacturer Pune, Stainless Steel Valves Supplier, Jyotibanagar Talawade Pune',
    breadcrumb: 'About Us',
    path: '/about',
    robots: 'index, follow',
    ogType: 'website',
    image: '/src/assets/images/about_cnc_facility_1795783134091.jpg',
  },
  products: {
    title: 'Industrial Valves, Manifolds & Tube Fittings | Aster Engineering Pune',
    description:
      'Explore ball valves, needle valves, gate, globe & check valves, 2/3/5-way manifold valves, double compression tube fittings, hydraulic fittings, condensate pots & pressure snubbers.',
    keywords:
      'Needle Valves, Ball Valves, Gate Valves, Globe Valves, Check Valves, Manifold Valves, 2 Way Manifold Valves, 3 Way Manifold Valves, 5 Way Manifold Valves, Double Compression Tube Fittings, Instrumentation Tube Fittings, Hydraulic Fittings, Condensate Pots, Pressure Snubbers',
    breadcrumb: 'Our Products',
    path: '/products',
    robots: 'index, follow',
    ogType: 'website',
    image: '/src/assets/images/product_valves_manifolds_1795783133726.jpg',
  },
  industries: {
    title: 'Industries Served | High Pressure Industrial Valves Supplier – Aster Valves Pune',
    description:
      'Stainless steel valves, high pressure industrial valves, manifold valves and instrumentation tube fittings for oil & gas, chemical, power and process plants across India.',
    keywords:
      'Aster Industrial Valves, Stainless Steel Valves Supplier, High Pressure Industrial Valves, Instrumentation Fittings Supplier in Pune, Manifold Valve Supplier in Pune',
    breadcrumb: 'Industries',
    path: '/industries',
    robots: 'index, follow',
    ogType: 'website',
    image: '/src/assets/images/industries_plant_piping_1795783134805.jpg',
  },
  'why-us': {
    title: 'Why Choose Aster Engineering | 100% Tested Instrumentation Valves Pune',
    description:
      'In-house CNC machining in Talawade, Pune with 100% hydrostatic and pneumatic testing, Go/No-Go thread gauging, and heat-code traceable valves and tube fittings.',
    keywords:
      'Aster Engineering Pune, Industrial Valve Supplier in Pune, Needle Valve Supplier in Pune, High Pressure Industrial Valves, Stainless Steel Valves Supplier',
    breadcrumb: 'Why Choose Us',
    path: '/why-us',
    robots: 'index, follow',
    ogType: 'website',
  },
  contact: {
    title: 'Contact Aster Engineering Pune | Industrial Valve & Manifold Supplier',
    description:
      'Contact Aster Engineering at Gat No. 78, Jyotibanagar, Talawade, Pune, Maharashtra, India for quotations on needle valves, ball valves, manifolds and instrumentation fittings.',
    keywords:
      'Aster Engineering Pune, Industrial Valve Supplier in Pune, Instrumentation Fittings Supplier in Pune, Manifold Valve Supplier in Pune, Talawade Pune',
    breadcrumb: 'Contact Us',
    path: '/contact',
    robots: 'index, follow',
    ogType: 'website',
  },
  admin: {
    title: 'Sales Enquiries Portal | Aster Engineering',
    description: 'Internal sales enquiry management portal for Aster Engineering.',
    keywords: 'Aster Engineering Admin',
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
          keywords: `${product.name}, ${product.category}, ${product.materials}, Aster Engineering Pune, Aster Valves Pune, Industrial Valves Supplier Pune`,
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
  upsertMeta('name', 'keywords', meta.keywords);
  upsertMeta('name', 'robots', meta.robots);

  upsertMeta('property', 'og:type', meta.ogType ?? 'website');
  upsertMeta('property', 'og:url', canonicalUrl);
  upsertMeta('property', 'og:title', meta.title);
  upsertMeta('property', 'og:description', meta.description);
  upsertMeta('property', 'og:image', ogImage);

  upsertMeta('name', 'twitter:title', meta.title);
  upsertMeta('name', 'twitter:description', meta.description);
  upsertMeta('name', 'twitter:image', ogImage);

  // Build route-specific Schema.org @graph without duplicating base Organization/LocalBusiness/WebSite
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
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      itemListElement: breadcrumbItems,
    });
  }

  if (product) {
    graph.push({
      '@type': 'Product',
      '@id': `${canonicalUrl}#product`,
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
        '@id': `${CANONICAL_BASE_URL}/#organization`,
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
      '@type': 'CollectionPage',
      '@id': `${canonicalUrl}#collection`,
      url: canonicalUrl,
      name: meta.title,
      description: meta.description,
      isPartOf: {
        '@id': `${CANONICAL_BASE_URL}/#website`,
      },
      mainEntity: {
        '@type': 'ItemList',
        name: 'Aster Engineering Industrial Valves, Manifolds & Tube Fittings',
        numberOfItems: PRODUCTS.length,
        itemListElement: PRODUCTS.map((item, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          url: `${CANONICAL_BASE_URL}/products/${item.id}`,
          name: item.name,
        })),
      },
    });
  } else if (route.page === 'contact') {
    graph.push({
      '@type': 'ContactPage',
      '@id': `${canonicalUrl}#contactpage`,
      url: canonicalUrl,
      name: meta.title,
      description: meta.description,
      mainEntity: {
        '@id': `${CANONICAL_BASE_URL}/#localbusiness`,
      },
      about: {
        '@type': 'Organization',
        name: 'Aster Engineering',
        email: COMPANY_CONTACT.email,
        telephone: COMPANY_CONTACT.phoneMobile,
      },
    });
  }

  if (graph.length > 0) {
    upsertDynamicJsonLd({
      '@context': 'https://schema.org',
      '@graph': graph,
    });
  } else {
    const existing = document.head.querySelector(
      'script[type="application/ld+json"][data-seo-dynamic="true"]'
    );
    if (existing) existing.remove();
  }

  return meta;
}
