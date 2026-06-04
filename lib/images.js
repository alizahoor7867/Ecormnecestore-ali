/** Local images in /public/images — work on Vercel without external URLs */

export const IMAGES = {
  hero: '/images/hero/banner.jpg',
  categories: {
    'mobile-covers': '/images/categories/mobile-covers.jpg',
    'selfie-sticks': '/images/categories/selfie-sticks.jpg',
    gimbals: '/images/categories/gimbals.jpg',
    microphones: '/images/categories/microphones.jpg',
    accessories: '/images/categories/accessories.jpg',
  },
  products: {
    default: '/images/products/phone.jpg',
    cover: '/images/products/phone-cover.jpg',
    selfie: '/images/products/selfie-stick.jpg',
    gimbal: '/images/products/gimbal.jpg',
    mic: '/images/products/microphone.jpg',
    cable: '/images/products/cable.jpg',
    powerbank: '/images/products/power-bank.jpg',
  },
};

export const getCategoryImageLocal = (slug) =>
  IMAGES.categories[slug] || IMAGES.products.default;

export const getProductImageBySlug = (slug, categorySlug) => {
  const map = {
    'silicone-phone-cover-black': IMAGES.products.cover,
    'clear-tpu-phone-case': IMAGES.products.cover,
    'leather-wallet-phone-case': IMAGES.products.cover,
    'bluetooth-selfie-stick-tripod': IMAGES.products.selfie,
    'extendable-selfie-stick-with-remote': IMAGES.products.selfie,
    'magnetic-ring-light-selfie': IMAGES.products.selfie,
    '3-axis-phone-gimbal-stabilizer': IMAGES.products.gimbal,
    'handheld-gimbal-for-smartphones': IMAGES.products.gimbal,
    'wireless-lavalier-microphone': IMAGES.products.mic,
    'usb-condenser-microphone-kit': IMAGES.products.mic,
    'podcast-lavalier-mic-dual': IMAGES.products.mic,
    'usb-c-fast-charging-cable-2m': IMAGES.products.cable,
    '10000mah-power-bank-fast-charge': IMAGES.products.powerbank,
    'car-phone-mount-dashboard': IMAGES.products.phone,
    'tempered-glass-screen-protector': IMAGES.products.cover,
  };
  if (slug && map[slug]) return map[slug];
  if (categorySlug && IMAGES.categories[categorySlug]) {
    return IMAGES.categories[categorySlug];
  }
  return IMAGES.products.default;
};
