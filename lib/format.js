export const formatPrice = (amount) => {
  return `Rs. ${Number(amount).toLocaleString('en-PK')}`;
};

export const getDisplayPrice = (product) => {
  if (product.discountPrice > 0) return product.discountPrice;
  return product.price;
};
