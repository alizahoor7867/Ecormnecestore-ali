import { FiStar } from 'react-icons/fi';

const reviews = [
  {
    name: 'Ahmed Khan',
    city: 'Lahore',
    text: 'Gimbal quality is excellent. Delivered in 3 days. Highly recommend MobileMart!',
    rating: 5,
  },
  {
    name: 'Sara Ali',
    city: 'Karachi',
    text: 'Best prices for phone covers. COD made it very easy to order.',
    rating: 5,
  },
  {
    name: 'Usman Raza',
    city: 'Islamabad',
    text: 'Microphone works perfectly for my YouTube videos. Great customer support.',
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="section-padding bg-slate-100/80">
      <div className="container-main">
        <div className="text-center">
          <h2 className="section-title">What Our Customers Say</h2>
          <p className="section-subtitle mx-auto">
            Trusted by shoppers across Pakistan
          </p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {reviews.map((r) => (
            <div key={r.name} className="card p-6">
              <div className="flex gap-1 text-amber-400">
                {Array.from({ length: r.rating }).map((_, i) => (
                  <FiStar key={i} className="fill-current" size={16} />
                ))}
              </div>
              <p className="mt-4 text-slate-600 leading-relaxed">&quot;{r.text}&quot;</p>
              <div className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 font-bold text-primary">
                  {r.name[0]}
                </div>
                <div>
                  <p className="font-semibold text-secondary">{r.name}</p>
                  <p className="text-xs text-slate-500">{r.city}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
