'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { getRiderOrders } from '@/services/orderService';
import { useAuthStore } from '@/store/authStore';
import { formatPrice } from '@/lib/format';

export default function RiderDashboard() {
  const router = useRouter();
  const { user, token } = useAuthStore();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (!token || user?.role !== 'rider') {
      router.push('/rider/login');
      return;
    }
    getRiderOrders().then((r) => setOrders(r.data || []));
  }, [token, user, router]);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="mb-6 text-2xl font-bold">Assigned Deliveries</h1>
      {orders.length === 0 ? (
        <p className="text-gray-500">No assigned orders.</p>
      ) : (
        <div className="space-y-4">
          {orders.map((o) => (
            <Link
              key={o._id}
              href={`/rider/orders/${o._id}`}
              className="block rounded-lg border bg-white p-4 hover:shadow-md"
            >
              <p className="font-bold">{o.trackingNumber}</p>
              <p className="text-sm">{o.user?.name} — {o.user?.phone}</p>
              <p className="text-sm text-gray-500 capitalize">{o.orderStatus}</p>
              <p className="text-primary font-bold">{formatPrice(o.totalAmount)}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
