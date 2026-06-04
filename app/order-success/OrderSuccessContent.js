'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

export default function OrderSuccessContent() {
  const searchParams = useSearchParams();
  const tracking = searchParams.get('tracking');

  return (
    <div className="container mx-auto px-4 py-16 text-center">
      <div className="mx-auto max-w-md rounded-lg border bg-white p-8 shadow-sm">
        <div className="mb-4 text-5xl">✓</div>
        <h1 className="text-2xl font-bold text-green-600">Order Placed Successfully!</h1>
        {tracking && (
          <p className="mt-4 text-gray-600">
            Tracking Number: <strong className="text-primary">{tracking}</strong>
          </p>
        )}
        <div className="mt-8 flex flex-col gap-3">
          <Link
            href={`/track?number=${tracking}`}
            className="rounded-md bg-primary py-2 font-semibold text-white hover:bg-orange-600"
          >
            Track Order
          </Link>
          <Link href="/account/orders" className="text-primary hover:underline">
            View My Orders
          </Link>
          <Link href="/products" className="text-gray-600 hover:underline">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
