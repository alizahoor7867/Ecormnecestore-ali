'use client';

import { useEffect, useState } from 'react';
import { getDashboardStats } from '@/services/adminService';
import { formatPrice } from '@/lib/format';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    getDashboardStats().then((r) => setStats(r.data));
  }, []);

  if (!stats) return <p>Loading dashboard...</p>;

  const cards = [
    { label: 'Total Sales', value: formatPrice(stats.totalSales) },
    { label: 'Total Orders', value: stats.totalOrders },
    { label: 'Pending Orders', value: stats.pendingOrders },
    { label: 'Delivered', value: stats.deliveredOrders },
    { label: 'Customers', value: stats.totalCustomers },
  ];

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Dashboard</h1>
      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {cards.map((c) => (
          <div key={c.label} className="rounded-lg border bg-white p-4 shadow-sm">
            <p className="text-sm text-gray-500">{c.label}</p>
            <p className="mt-1 text-2xl font-bold text-primary">{c.value}</p>
          </div>
        ))}
      </div>

      <h2 className="mb-4 text-lg font-bold">Low Stock</h2>
      <div className="mb-8 overflow-x-auto rounded-lg border bg-white">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-3 text-left">Product</th>
              <th className="p-3 text-left">Stock</th>
            </tr>
          </thead>
          <tbody>
            {stats.lowStockProducts?.map((p) => (
              <tr key={p._id} className="border-t">
                <td className="p-3">{p.name}</td>
                <td className="p-3 text-red-600 font-medium">{p.stock}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="mb-4 text-lg font-bold">Recent Orders</h2>
      <div className="overflow-x-auto rounded-lg border bg-white">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-3 text-left">Tracking</th>
              <th className="p-3 text-left">Customer</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Total</th>
            </tr>
          </thead>
          <tbody>
            {stats.recentOrders?.map((o) => (
              <tr key={o._id} className="border-t">
                <td className="p-3">{o.trackingNumber}</td>
                <td className="p-3">{o.user?.name}</td>
                <td className="p-3 capitalize">{o.orderStatus}</td>
                <td className="p-3">{formatPrice(o.totalAmount)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
