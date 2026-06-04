import { FiCreditCard, FiHeadphones, FiRefreshCw, FiTruck } from 'react-icons/fi';

const features = [
  {
    icon: FiTruck,
    title: 'Fast Delivery',
    desc: '2–5 business days nationwide',
  },
  {
    icon: FiCreditCard,
    title: 'Cash on Delivery',
    desc: 'Pay when you receive',
  },
  {
    icon: FiRefreshCw,
    title: 'Easy Returns',
    desc: '7-day return policy',
  },
  {
    icon: FiHeadphones,
    title: '24/7 Support',
    desc: 'We are here to help',
  },
];

export default function FeaturesBar() {
  return (
    <section className="border-b border-slate-200 bg-white">
      <div className="container-main py-8">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {features.map((f) => (
            <div key={f.title} className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <f.icon size={22} />
              </div>
              <div>
                <h3 className="font-semibold text-secondary">{f.title}</h3>
                <p className="mt-0.5 text-sm text-slate-500">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
