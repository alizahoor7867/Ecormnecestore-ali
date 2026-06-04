/**
 * Fallback catalog when API is offline (e.g. Vercel without backend URL).
 * Uses local images from /public/images
 */
import { IMAGES } from './images';

const cat = (name, slug) => ({ _id: slug, name, slug, status: 'active', image: IMAGES.categories[slug] });

export const staticCategories = [
  cat('Mobile Covers', 'mobile-covers'),
  cat('Selfie Sticks', 'selfie-sticks'),
  cat('Gimbals', 'gimbals'),
  cat('Microphones', 'microphones'),
  cat('Accessories', 'accessories'),
];

const p = (name, slug, price, discount, img, categorySlug, featured = false) => ({
  _id: slug,
  name,
  slug,
  brand: 'MobileMart',
  price,
  discountPrice: discount,
  description: `${name} — premium quality mobile accessory.`,
  stock: 25,
  rating: 4.5,
  isFeatured: featured,
  status: 'active',
  images: [img],
  category: { name: categorySlug, slug: categorySlug },
});

export const staticFeatured = [
  p('Silicone Phone Cover - Black', 'silicone-phone-cover-black', 899, 699, IMAGES.products.cover, 'mobile-covers', true),
  p('Bluetooth Selfie Stick Tripod', 'bluetooth-selfie-stick-tripod', 2499, 1999, IMAGES.products.selfie, 'selfie-sticks', true),
  p('3-Axis Phone Gimbal Stabilizer', '3-axis-phone-gimbal-stabilizer', 12999, 10999, IMAGES.products.gimbal, 'gimbals', true),
  p('Wireless Lavalier Microphone', 'wireless-lavalier-microphone', 4599, 3999, IMAGES.products.mic, 'microphones', true),
];

export const staticLatest = [
  p('10000mAh Power Bank Fast Charge', '10000mah-power-bank-fast-charge', 2999, 2499, IMAGES.products.powerbank, 'accessories'),
  p('USB-C Fast Charging Cable 2m', 'usb-c-fast-charging-cable-2m', 599, 449, IMAGES.products.cable, 'accessories'),
  p('Clear TPU Phone Case', 'clear-tpu-phone-case', 749, 599, IMAGES.products.cover, 'mobile-covers'),
  p('Magnetic Ring Light Selfie', 'magnetic-ring-light-selfie', 3299, 2799, IMAGES.products.selfie, 'selfie-sticks'),
];

export const staticAllProducts = [
  ...staticFeatured,
  ...staticLatest,
  p('Leather Wallet Phone Case', 'leather-wallet-phone-case', 1899, 1499, IMAGES.products.cover, 'mobile-covers'),
  p('Handheld Gimbal for Smartphones', 'handheld-gimbal-for-smartphones', 8999, 7499, IMAGES.products.gimbal, 'gimbals'),
  p('USB Condenser Microphone Kit', 'usb-condenser-microphone-kit', 5999, 4999, IMAGES.products.mic, 'microphones'),
  p('Car Phone Mount Dashboard', 'car-phone-mount-dashboard', 1299, 999, IMAGES.products.phone, 'accessories'),
];

export const getStaticProductBySlug = (slug) =>
  staticAllProducts.find((p) => p.slug === slug) || null;
