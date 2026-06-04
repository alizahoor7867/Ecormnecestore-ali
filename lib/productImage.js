/** Verified working Unsplash URLs only */
const url = (id, w = 800) =>
  `https://images.unsplash.com/${id}?w=${w}&q=80`;

const WORKING = {
  phone: url('photo-1511707171634-5f897ff02aa9'),
  phone2: url('photo-1592750475338-74b7b21085ab'),
  phoneCase: url('photo-1601784551446-20c9e07cdbdb'),
  camera: url('photo-1526170375885-4d8ecf77b99f'),
  headphones: url('photo-1505740420928-5e560c06d30e'),
  audio: url('photo-1493225457124-a3eb161ffa5f'),
  tech: url('photo-1512496015851-a90fb38ba796'),
  gadget: url('photo-1527864550417-7fd91fc51a46'),
  studio: url('photo-1558618666-fcd25c85cd64'),
};

const byCategory = {
  'mobile-covers': WORKING.phoneCase,
  'selfie-sticks': WORKING.camera,
  gimbals: WORKING.camera,
  microphones: WORKING.headphones,
  accessories: WORKING.gadget,
};

const defaultImg = WORKING.phone;

const workingIds = Object.values(WORKING).map((u) => u.match(/photo-[\d]+-[a-f0-9]+/)?.[0]).filter(Boolean);

const isWorkingUrl = (imgUrl) =>
  typeof imgUrl === 'string' &&
  imgUrl.startsWith('http') &&
  workingIds.some((id) => imgUrl.includes(id));

/** Category: always use working slug map (ignore broken DB URLs) */
export function getCategoryImage(category) {
  return byCategory[category?.slug] || defaultImg;
}

export function getProductImage(product, index = 0) {
  const images = (product?.images || []).filter(isWorkingUrl);
  if (images[index]) return images[index];
  if (images[0]) return images[0];

  const catSlug = product?.category?.slug;
  if (catSlug && byCategory[catSlug]) return byCategory[catSlug];

  const name = (product?.name || '').toLowerCase();
  if (/cover|case|tpu|leather|glass/.test(name)) return byCategory['mobile-covers'];
  if (/selfie|stick|tripod|ring/.test(name)) return byCategory['selfie-sticks'];
  if (/gimbal|stabil/.test(name)) return byCategory.gimbals;
  if (/mic|microphone|lavalier|podcast/.test(name)) return byCategory.microphones;
  if (/cable|usb|charger|power|mount/.test(name)) return byCategory.accessories;

  return defaultImg;
}

export function getProductImages(product) {
  const images = (product?.images || []).filter(isWorkingUrl);
  if (images.length > 0) return images;
  return [getProductImage(product), byCategory[product?.category?.slug] || WORKING.tech].filter(
    (v, i, a) => a.indexOf(v) === i
  );
}
