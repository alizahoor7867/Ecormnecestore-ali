const STEPS = [
  'pending',
  'confirmed',
  'processing',
  'packed',
  'shipped',
  'out_for_delivery',
  'delivered',
];

const labels = {
  pending: 'Order Placed',
  confirmed: 'Confirmed',
  processing: 'Processing',
  packed: 'Packed',
  shipped: 'Shipped',
  out_for_delivery: 'Out for Delivery',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
  returned: 'Returned',
};

export default function OrderTimeline({ status }) {
  if (status === 'cancelled' || status === 'returned') {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
        Order {labels[status]}
      </div>
    );
  }

  const currentIndex = STEPS.indexOf(status);

  return (
    <div className="space-y-0">
      {STEPS.map((step, index) => {
        const done = index <= currentIndex;
        const active = index === currentIndex;
        return (
          <div key={step} className="flex gap-4">
            <div className="flex flex-col items-center">
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${
                  done ? 'bg-primary text-white' : 'bg-gray-200 text-gray-500'
                } ${active ? 'ring-2 ring-primary ring-offset-2' : ''}`}
              >
                {index + 1}
              </div>
              {index < STEPS.length - 1 && (
                <div className={`h-10 w-0.5 ${done ? 'bg-primary' : 'bg-gray-200'}`} />
              )}
            </div>
            <div className="pb-8">
              <p className={`font-medium ${done ? 'text-gray-900' : 'text-gray-400'}`}>
                {labels[step]}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
