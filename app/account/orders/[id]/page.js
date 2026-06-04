'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { getOrder } from '@/services/orderService';
import OrderTimeline from '@/components/orders/OrderTimeline';
import { formatPrice } from '@/lib/format';
import { useAuthStore } from '@/store/authStore';

export default function OrderDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const { token } = useAuthStore();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    if (!token) {
      router.push('/login');
      return;
    }
    getOrder(id).then((r) => setOrder(r.data)).catch(() => {});
  }, [id, token, router]);

  if (!order) return <div className="container mx-auto p-8">Loading...</div>;

  return (
    <div className="container mx-auto max-w-3xl px-4 py-8">
      <h1 className="mb-2 text-2xl font-bold">Order {order.trackingNumber}</h1>
      <p className="mb-6 text-gray-500 capitalize">
        Status: {order.orderStatus.replace(/_/g, ' ')} · Payment: {order.paymentStatus}
      </p>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-lg border bg-white p-6">
          <h2 className="mb-4 font-bold">Items</h2>
          {order.orderItems.map((item, i) => (
            <div key={i} className="flex justify-between border-b py-2 text-sm">
              <span>
                {item.name} x {item.quantity}
              </span>
              <span>{formatPrice(item.price * item.quantity)}</span>
            </div>
          ))}
          <p className="mt-4 text-lg font-bold text-primary">
            Total: {formatPrice(order.totalAmount)}
          </p>
        </div>
        <div className="rounded-lg border bg-white p-6">
          <h2 className="mb-4 font-bold">Tracking</h2>
          <OrderTimeline status={order.orderStatus} />
        </div>
      </div>
    </div>
  );
}
