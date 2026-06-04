'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { getCart, updateCartQuantity, removeFromCart } from '@/services/cartService';
import { useAuthStore } from '@/store/authStore';
import { useCartStore } from '@/store/cartStore';
import { formatPrice } from '@/lib/format';
import { getProductImage } from '@/lib/productImage';

export default function CartPage() {
  const router = useRouter();
  const { token } = useAuthStore();
  const { cart, setCart } = useCartStore();

  useEffect(() => {
    if (!token) {
      router.push('/login');
      return;
    }
    getCart()
      .then((r) => setCart(r.data))
      .catch(() => toast.error('Failed to load cart'));
  }, [token, router, setCart]);

  const subtotal =
    cart?.items?.reduce((sum, i) => sum + i.price * i.quantity, 0) || 0;

  const handleQty = async (productId, quantity) => {
    try {
      const res = await updateCartQuantity(productId, quantity);
      setCart(res.data);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    }
  };

  const handleRemove = async (productId) => {
    try {
      const res = await removeFromCart(productId);
      setCart(res.data);
      toast.success('Item removed');
    } catch {
      toast.error('Remove failed');
    }
  };

  if (!cart?.items?.length) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold">Your cart is empty</h1>
        <Link href="/products" className="mt-4 inline-block text-primary hover:underline">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="mb-6 text-2xl font-bold">Shopping Cart</h1>
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          {cart.items.map((item) => (
            <div
              key={item.product._id}
              className="flex gap-4 rounded-lg border bg-white p-4"
            >
              <div className="relative h-24 w-24 shrink-0">
                <Image
                  src={getProductImage(item.product)}
                  alt={item.product.name}
                  fill
                  className="rounded object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col">
                <h3 className="font-medium">{item.product.name}</h3>
                <p className="text-primary font-bold">{formatPrice(item.price)}</p>
                <div className="mt-2 flex items-center gap-2">
                  <button
                    onClick={() => handleQty(item.product._id, item.quantity - 1)}
                    className="rounded border px-2 py-1"
                  >
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    onClick={() => handleQty(item.product._id, item.quantity + 1)}
                    className="rounded border px-2 py-1"
                  >
                    +
                  </button>
                  <button
                    onClick={() => handleRemove(item.product._id)}
                    className="ml-auto text-sm text-red-600 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-lg border bg-white p-6 h-fit">
          <h2 className="mb-4 text-lg font-bold">Order Summary</h2>
          <div className="flex justify-between py-2">
            <span>Subtotal</span>
            <span className="font-bold">{formatPrice(subtotal)}</span>
          </div>
          <div className="flex justify-between py-2 text-sm text-gray-500">
            <span>Delivery</span>
            <span>Rs. 150</span>
          </div>
          <div className="mt-4 flex justify-between border-t pt-4 text-lg font-bold">
            <span>Total</span>
            <span className="text-primary">{formatPrice(subtotal + 150)}</span>
          </div>
          <Link
            href="/checkout"
            className="mt-6 block w-full rounded-md bg-primary py-3 text-center font-semibold text-white hover:bg-orange-600"
          >
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </div>
  );
}
