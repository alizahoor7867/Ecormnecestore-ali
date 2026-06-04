'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { getAllOrders, updateOrderStatus } from '@/services/orderService';
import { formatPrice } from '@/lib/format';

const STATUSES = [
  'pending',
  'confirmed',
  'processing',
  'packed',
  'shipped',
  'out_for_delivery',
  'delivered',
  'cancelled',
];

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);

  const load = () => getAllOrders().then((r) => setOrders(r.data || []));

  useEffect(() => load(), []);

  const handleStatus = async (id, orderStatus) => {
    try {
      await updateOrderStatus(id, { orderStatus });
      toast.success('Status updated');
      load();
    } catch {
      toast.error('Update failed');
    }
  };

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Orders</h1>
      <div className="overflow-x-auto rounded-lg border bg-white">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-3 text-left">Tracking</th>
              <th className="p-3 text-left">Customer</th>
              <th className="p-3 text-left">Total</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Update</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o._id} className="border-t">
                <td className="p-3">
                  <Link href={`/admin/orders/${o._id}`} className="text-primary hover:underline">
                    {o.trackingNumber}
                  </Link>
                </td>
                <td className="p-3">{o.user?.name}</td>
                <td className="p-3">{formatPrice(o.totalAmount)}</td>
                <td className="p-3 capitalize">{o.orderStatus}</td>
                <td className="p-3">
                  <select
                    value={o.orderStatus}
                    onChange={(e) => handleStatus(o._id, e.target.value)}
                    className="rounded border text-xs"
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
