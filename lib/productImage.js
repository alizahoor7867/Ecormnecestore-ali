import {
  getCategoryImageLocal,
  getProductImageBySlug,
  IMAGES,
} from './images';

const isLocalImage = (url) =>
  typeof url === 'string' && url.startsWith('/images/');

/** Prefer local /images/* from GitHub — always works on Vercel */
export function getCategoryImage(category) {
  if (isLocalImage(category?.image)) return category.image;
  return getCategoryImageLocal(category?.slug);
}

export function getProductImage(product, index = 0) {
  const localFromApi = (product?.images || []).filter(isLocalImage);
  if (localFromApi[index]) return localFromApi[index];
  if (localFromApi[0]) return localFromApi[0];

  return getProductImageBySlug(
    product?.slug,
    product?.category?.slug || product?.category
  );
}

export function getProductImages(product) {
  const local = (product?.images || []).filter(isLocalImage);
  if (local.length > 0) return local;

  const main = getProductImageBySlug(
    product?.slug,
    product?.category?.slug || product?.category
  );
  const cat = getCategoryImageLocal(product?.category?.slug);
  return main === cat ? [main] : [main, cat];
}

export { IMAGES };
