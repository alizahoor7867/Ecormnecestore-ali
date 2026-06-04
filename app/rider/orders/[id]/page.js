'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { getOrder, updateDeliveryStatus } from '@/services/orderService';
import { useAuthStore } from '@/store/authStore';

export default function RiderOrderDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const { token, user } = useAuthStore();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    if (!token || user?.role !== 'rider') {
      router.push('/rider/login');
      return;
    }
    getOrder(id).then((r) => setOrder(r.data));
  }, [id, token, user, router]);

  const updateStatus = async (orderStatus) => {
    try {
      const res = await updateDeliveryStatus(id, orderStatus);
      setOrder(res.data);
      toast.success('Status updated');
      if (orderStatus === 'delivered') router.push('/rider');
    } catch {
      toast.error('Update failed');
    }
  };

  if (!order) return <p className="p-8">Loading...</p>;

  const addr = order.shippingAddress;

  return (
    <div className="container mx-auto max-w-lg px-4 py-8">
      <h1 className="mb-4 text-2xl font-bold">{order.trackingNumber}</h1>
      <div className="rounded-lg border bg-white p-6 space-y-3">
        <p>
          <strong>Customer:</strong> {addr?.name}
        </p>
        <p>
          <strong>Phone:</strong> {addr?.phone}
        </p>
        <p>
          <strong>Address:</strong> {addr?.address}, {addr?.city}
        </p>
        <p className="capitalize">
          <strong>Status:</strong> {order.orderStatus}
        </p>
        <div className="flex flex-wrap gap-2 pt-4">
          <button
            onClick={() => updateStatus('out_for_delivery')}
            className="rounded-md bg-blue-600 px-4 py-2 text-sm text-white"
          >
            Out for Delivery
          </button>
          <button
            onClick={() => updateStatus('delivered')}
            className="rounded-md bg-green-600 px-4 py-2 text-sm text-white"
          >
            Delivered
          </button>
          <button
            onClick={() => updateStatus('returned')}
            className="rounded-md bg-red-600 px-4 py-2 text-sm text-white"
          >
            Failed Delivery
          </button>
        </div>
      </div>
    </div>
  );
}
