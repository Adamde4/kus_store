import { MetadataRoute } from 'next';
import { products } from '@/data/products';

const BASE_URL = 'https://example.github.io';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ['', '/catalog', '/about', '/delivery', '/payment', '/warranty', '/returns'].map(
    (route) => ({
      url: `${BASE_URL}${route}`,
      lastModified: new Date(),
    })
  );

  const productRoutes = products.map((p) => ({
    url: `${BASE_URL}/product/${p.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...productRoutes];
}
