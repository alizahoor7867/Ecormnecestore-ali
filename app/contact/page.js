import PageBanner from '@/components/layout/PageBanner';
import ContactForm from './ContactForm';
import { FiClock, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';

export const metadata = {
  title: 'Contact Us | MobileMart',
  description: 'Get in touch with MobileMart — orders, support, and inquiries.',
};

const contactInfo = [
  {
    icon: FiMapPin,
    title: 'Visit Us',
    lines: ['Main Boulevard, Gulberg III', 'Lahore, Punjab, Pakistan'],
  },
  {
    icon: FiPhone,
    title: 'Call Us',
    lines: ['+92 300 1234567', 'Mon–Sat, 9am–8pm'],
  },
  {
    icon: FiMail,
    title: 'Email Us',
    lines: ['support@mobilemart.pk', 'orders@mobilemart.pk'],
  },
  {
    icon: FiClock,
    title: 'Business Hours',
    lines: ['Monday – Saturday', '9:00 AM – 8:00 PM'],
  },
];

export default function ContactPage() {
  return (
    <>
      <PageBanner
        title="Contact Us"
        subtitle="We're here to help — send a message and we'll respond within 24 hours"
        breadcrumbs={[{ label: 'Contact Us' }]}
      />

      <section className="section-padding">
        <div className="container-main">
          <div className="grid gap-10 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <h2 className="text-xl font-bold text-secondary">Get in Touch</h2>
              <p className="mt-2 text-slate-600">
                Whether you have a question about an order, product, or partnership —
                our team is ready to assist you.
              </p>
              <div className="mt-8 space-y-5">
                {contactInfo.map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <item.icon size={22} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-secondary">{item.title}</h3>
                      {item.lines.map((line) => (
                        <p key={line} className="text-sm text-slate-600">
                          {line}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-3">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <section className="h-80 w-full bg-slate-200">
        <iframe
          title="MobileMart location"
          src="https://maps.google.com/maps?q=Gulberg%20Lahore&t=&z=13&ie=UTF8&iwloc=&output=embed"
          className="h-full w-full border-0 grayscale-[30%]"
          loading="lazy"
          allowFullScreen
        />
      </section>
    </>
  );
}
