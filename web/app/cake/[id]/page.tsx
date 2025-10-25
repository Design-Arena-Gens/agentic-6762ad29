import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Suspense } from 'react';
import { RelatedCakes } from '@/components/catalog/RelatedCakes';
import { AddToCart } from '@/components/cart/AddToCart';

async function getCake(id: string) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ''}/api/cakes/${id}`, { cache: 'no-store' });
  if (!res.ok) return undefined;
  return res.json();
}

export default async function CakeDetail({ params }: { params: { id: string } }) {
  const cake = await getCake(params.id);
  if (!cake) return notFound();

  return (
    <div className="container py-10 grid lg:grid-cols-2 gap-8">
      <div>
        <div className="relative h-80 rounded-xl overflow-hidden shadow bg-white">
          <Image src={cake.image} alt={cake.name} fill className="object-cover"/>
        </div>
        <div className="grid grid-cols-4 gap-2 mt-2" aria-label="More images">
          {[cake.image, cake.image, cake.image, cake.image].map((src: string, i: number)=>(
            <div key={i} className="relative h-20 rounded overflow-hidden bg-white">
              <Image src={src} alt={`${cake.name} view ${i+1}`} fill className="object-cover"/>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        <h1 className="text-3xl font-bold">{cake.name}</h1>
        <div className="text-2xl font-semibold">${'{'}cake.price.toFixed(2){'}'}</div>
        <p className="text-gray-700 max-w-prose">{cake.description}</p>

        <form className="space-y-4" action={async (formData: FormData) => { 'use server'; }}>
          <div>
            <label className="block text-sm font-medium mb-1">Size</label>
            <select name="size" className="border rounded px-3 py-2">
              <option>6" (serves 8)</option>
              <option>8" (serves 12)</option>
              <option>10" (serves 20)</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Frosting</label>
            <select name="frosting" className="border rounded px-3 py-2">
              <option>Buttercream</option>
              <option>Cream Cheese</option>
              <option>Whipped</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Custom message</label>
            <input name="message" className="border rounded px-3 py-2 w-full" placeholder="Happy Birthday, Ava!" />
          </div>
          <AddToCart cakeId={cake.id} />
        </form>

        <div>
          <h2 className="text-xl font-semibold mb-2">Customer Reviews</h2>
          <ul className="space-y-2">
            {(cake.reviews || []).map((r: any, idx: number)=> (
              <li key={idx} className="bg-white p-3 rounded shadow">
                <div className="font-semibold">{r.author}</div>
                <div className="text-sm text-gray-600">{r.text}</div>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-3">Related Cakes</h2>
          <Suspense fallback={<div>Loading related…</div>}>
            <RelatedCakes id={cake.id} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
