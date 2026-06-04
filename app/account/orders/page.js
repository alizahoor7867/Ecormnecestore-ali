'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { getMyOrders } from '@/services/orderService';
import { useAuthStore } from '@/store/authStore';
import { formatPrice } from '@/lib/format';

const statusColors = {
  pending: 'bg-yellow-100 text-yellow-800',
  delivered: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-800',
};

export default function MyOrdersPage() {
  const router = useRouter();
  const { token } = useAuthStore();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (!token) {
      router.push('/login');
      return;
    }
    getMyOrders().then((r) => setOrders(r.data || []));
  }, [token, router]);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="mb-6 text-2xl font-bold">My Orders</h1>
      {orders.length === 0 ? (
        <p className="text-gray-500">No orders yet.</p>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <Link
              key={order._id}
              href={`/account/orders/${order._id}`}
              className="block rounded-lg border bg-white p-4 hover:shadow-md"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-medium">{order.trackingNumber}</p>
                  <p className="text-sm text-gray-500">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <span
                  className={`rounded px-2 py-1 text-xs font-medium capitalize ${
                    statusColors[order.orderStatus] || 'bg-gray-100'
                  }`}
                >
                  {order.orderStatus.replace(/_/g, ' ')}
                </span>
                <p className="font-bold text-primary">{formatPrice(order.totalAmount)}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
