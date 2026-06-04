'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { getCart } from '@/services/cartService';
import { placeOrder } from '@/services/orderService';
import { getProfile } from '@/services/authService';
import { useAuthStore } from '@/store/authStore';
import { useCartStore } from '@/store/cartStore';
import { formatPrice } from '@/lib/format';

export default function CheckoutPage() {
  const router = useRouter();
  const { token } = useAuthStore();
  const { cart, setCart, clearCart } = useCartStore();
  const [form, setForm] = useState({
    name: '',
    phone: '',
    address: '',
    city: '',
    paymentMethod: 'cod',
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!token) {
      router.push('/login');
      return;
    }
    getCart().then((r) => setCart(r.data));
    getProfile()
      .then((r) => {
        const u = r.data;
        setForm((f) => ({
          ...f,
          name: u.name || '',
          phone: u.phone || '',
          address: u.address || '',
          city: u.city || '',
        }));
      })
      .catch(() => {});
  }, [token, router, setCart]);

  const subtotal =
    cart?.items?.reduce((sum, i) => sum + i.price * i.quantity, 0) || 0;
  const total = subtotal + 150;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await placeOrder({
        shippingAddress: {
          name: form.name,
          phone: form.phone,
          address: form.address,
          city: form.city,
        },
        paymentMethod: form.paymentMethod,
        deliveryCharges: 150,
      });
      clearCart();
      toast.success('Order placed!');
      router.push(`/order-success?tracking=${res.data.trackingNumber}&id=${res.data._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Order failed');
    } finally {
      setLoading(false);
    }
  };

  if (!cart?.items?.length) {
    return (
      <div className="container mx-auto p-8 text-center">
        <p>Cart is empty.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="mb-6 text-2xl font-bold">Checkout</h1>
      <form onSubmit={handleSubmit} className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-4 rounded-lg border bg-white p-6">
          <h2 className="font-bold">Shipping Address</h2>
          {['name', 'phone', 'address', 'city'].map((field) => (
            <input
              key={field}
              required
              placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
              value={form[field]}
              onChange={(e) => setForm({ ...form, [field]: e.target.value })}
              className="w-full rounded border px-3 py-2"
            />
          ))}

          <h2 className="pt-4 font-bold">Payment Method</h2>
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="payment"
              value="cod"
              checked={form.paymentMethod === 'cod'}
              onChange={() => setForm({ ...form, paymentMethod: 'cod' })}
            />
            Cash on Delivery
          </label>
          <label className="flex items-center gap-2 opacity-60">
            <input
              type="radio"
              name="payment"
              value="stripe"
              disabled
              onChange={() => setForm({ ...form, paymentMethod: 'stripe' })}
            />
            Online Payment (Stripe — configure keys to enable)
          </label>
        </div>

        <div className="rounded-lg border bg-white p-6 h-fit">
          <h2 className="mb-4 font-bold">Order Summary</h2>
          {cart.items.map((item) => (
            <div key={item.product._id} className="flex justify-between py-2 text-sm">
              <span>
                {item.product.name} x {item.quantity}
              </span>
              <span>{formatPrice(item.price * item.quantity)}</span>
            </div>
          ))}
          <div className="mt-4 border-t pt-4 text-xl font-bold text-primary">
            Total: {formatPrice(total)}
          </div>
          <button
            type="submit"
            disabled={loading}
            className="mt-6 w-full rounded-md bg-primary py-3 font-semibold text-white hover:bg-orange-600 disabled:opacity-50"
          >
            {loading ? 'Placing Order...' : 'Place Order'}
          </button>
        </div>
      </form>
    </div>
  );
}
