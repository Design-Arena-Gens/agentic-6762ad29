import Link from 'next/link';
import Image from 'next/image';
import { TestimonialCarousel } from '@/components/TestimonialCarousel';

export default function HomePage() {
  return (
    <div>
      <section className="container grid lg:grid-cols-2 gap-8 py-16 items-center">
        <div className="space-y-6 fade-in">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight">
            Celebrate Every Moment with Our Handcrafted Cakes
          </h1>
          <p className="text-lg text-gray-700 max-w-prose">
            From birthdays to weddings, our bakers craft stunning cakes with premium ingredients. Custom flavors, sizes, and messages for every occasion.
          </p>
          <div className="flex gap-3">
            <Link href="/catalog" className="btn btn-primary" aria-label="Browse cakes">Browse Cakes</Link>
            <Link href="#testimonials" className="btn btn-secondary" aria-label="Read testimonials">Why Customers Love Us</Link>
          </div>
        </div>
        <div className="relative h-[360px] sm:h-[480px] lg:h-[560px] rounded-xl overflow-hidden shadow-xl">
          <Image src="https://images.unsplash.com/photo-1541976076758-347942db1970?q=80&w=1600&auto=format&fit=crop" alt="Decorated cake" fill className="object-cover" priority/>
        </div>
      </section>

      <section id="testimonials" className="py-16 bg-white/70">
        <div className="container">
          <h2 className="text-3xl font-bold mb-6">Customer Testimonials</h2>
          <TestimonialCarousel />
        </div>
      </section>
    </div>
  );
}
