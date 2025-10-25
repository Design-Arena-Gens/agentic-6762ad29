"use client";
import { useEffect, useState } from 'react';
import { StarIcon } from '@heroicons/react/24/solid';
import { motion, AnimatePresence } from 'framer-motion';

const testimonials = [
  { name: 'Ava', text: 'The red velvet was heavenly and the custom message looked perfect!', rating: 5 },
  { name: 'Liam', text: 'Fast delivery and the cake tasted amazing. Highly recommend!', rating: 5 },
  { name: 'Maya', text: 'Beautiful wedding cake, exactly as we envisioned.', rating: 4 },
  { name: 'Noah', text: 'Great vegan options without compromising on flavor.', rating: 5 },
];

export function TestimonialCarousel() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % testimonials.length), 4000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative overflow-hidden rounded-xl bg-white shadow">
      <div className="p-6 min-h-[160px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
            aria-live="polite"
          >
            <div className="flex items-center gap-2 mb-2" aria-label={`${testimonials[index].rating} star rating`}>
              {Array.from({ length: 5 }).map((_, i) => (
                <StarIcon key={i} className={`h-5 w-5 ${i < testimonials[index].rating ? 'text-yellow-500' : 'text-gray-300'}`} />
              ))}
            </div>
            <p className="text-gray-700">“{testimonials[index].text}”</p>
            <p className="mt-2 font-semibold">— {testimonials[index].name}</p>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="absolute inset-y-0 right-0 flex items-center gap-2 p-4">
        {testimonials.map((_, i) => (
          <button
            key={i}
            className={`h-2 w-2 rounded-full ${i === index ? 'bg-brand-dark' : 'bg-gray-300'}`}
            aria-label={`Go to testimonial ${i + 1}`}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </div>
  );
}
