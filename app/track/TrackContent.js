'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { trackOrder } from '@/services/orderService';
import OrderTimeline from '@/components/orders/OrderTimeline';
import { formatPrice } from '@/lib/format';

export default function TrackContent() {
  const searchParams = useSearchParams();
  const [number, setNumber] = useState(searchParams.get('number') || '');
  const [order, setOrder] = useState(null);
  const [error, setError] = useState('');

  const handleTrack = async (e) => {
    e.preventDefault();
    setError('');
    setOrder(null);
    try {
      const res = await trackOrder(number.trim());
      setOrder(res.data);
    } catch {
      setError('Order not found. Check your tracking number.');
    }
  };

  return (
    <div className="container mx-auto max-w-2xl px-4 py-8">
      <h1 className="mb-6 text-2xl font-bold">Track Your Order</h1>
      <form onSubmit={handleTrack} className="mb-8 flex gap-2">
        <input
          value={number}
          onChange={(e) => setNumber(e.target.value)}
          placeholder="Enter tracking number e.g. TRK..."
          className="flex-1 rounded border px-4 py-2"
          required
        />
        <button
          type="submit"
          className="rounded-md bg-primary px-6 py-2 font-semibold text-white"
        >
          Track
        </button>
      </form>

      {error && <p className="text-red-600">{error}</p>}

      {order && (
        <div className="rounded-lg border bg-white p-6">
          <div className="mb-6 flex justify-between">
            <div>
              <p className="text-sm text-gray-500">Tracking #</p>
              <p className="font-bold">{order.trackingNumber}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500">Total</p>
              <p className="font-bold text-primary">{formatPrice(order.totalAmount)}</p>
            </div>
          </div>
          <OrderTimeline status={order.orderStatus} />
        </div>
      )}
    </div>
  );
}
