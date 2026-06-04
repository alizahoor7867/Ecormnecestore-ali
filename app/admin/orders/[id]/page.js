'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { getOrder } from '@/services/orderService';
import { getRiders } from '@/services/adminService';
import { assignRider } from '@/services/orderService';
import { formatPrice } from '@/lib/format';
import toast from 'react-hot-toast';

export default function AdminOrderDetailPage() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [riders, setRiders] = useState([]);

  useEffect(() => {
    getOrder(id).then((r) => setOrder(r.data));
    getRiders().then((r) => setRiders(r.data || []));
  }, [id]);

  const handleAssign = async (riderId) => {
    try {
      const res = await assignRider(id, riderId);
      setOrder(res.data);
      toast.success('Rider assigned');
    } catch {
      toast.error('Assign failed');
    }
  };

  if (!order) return <p>Loading...</p>;

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Order {order.trackingNumber}</h1>
      <div className="rounded-lg border bg-white p-6 space-y-4">
        <p>
          <strong>Customer:</strong> {order.user?.name} — {order.user?.phone}
        </p>
        <p>
          <strong>Address:</strong> {order.shippingAddress?.address},{' '}
          {order.shippingAddress?.city}
        </p>
        <p>
          <strong>Payment:</strong> {order.paymentMethod} / {order.paymentStatus}
        </p>
        <p>
          <strong>Total:</strong> {formatPrice(order.totalAmount)}
        </p>

        <h3 className="font-bold">Items</h3>
        {order.orderItems.map((item, i) => (
          <p key={i} className="text-sm">
            {item.name} x {item.quantity} — {formatPrice(item.price * item.quantity)}
          </p>
        ))}

        <div>
          <label className="text-sm font-medium">Assign Rider</label>
          <select
            className="ml-2 rounded border px-2 py-1"
            onChange={(e) => e.target.value && handleAssign(e.target.value)}
            defaultValue=""
          >
            <option value="">Select rider</option>
            {riders.map((r) => (
              <option key={r._id} value={r._id}>
                {r.name}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
