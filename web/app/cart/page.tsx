"use client";
import useSWR from 'swr';
import Link from 'next/link';
import Image from 'next/image';
import { useCartStore } from '@/lib/store/cart';

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export default function CartPage(){
  const { items, setQuantity, remove } = useCartStore();
  const { data: cakes } = useSWR('/api/cakes', fetcher);
  const merged = (items || []).map((i)=> ({
    item: i,
    cake: cakes?.find((c: any)=> c.id === i.cakeId)
  })).filter((m)=> !!m.cake);

  const subtotal = merged.reduce((sum, m)=> sum + m.item.quantity * (m.cake?.price || 0), 0);

  return (
    <div className="container py-10">
      <h1 className="text-3xl font-bold mb-6">Your Cart</h1>
      {merged.length === 0 ? (
        <div className="bg-white p-6 rounded-xl shadow">Your cart is empty. <Link className="underline" href="/catalog">Browse cakes</Link>.</div>
      ) : (
        <div className="grid lg:grid-cols-[1fr_320px] gap-8">
          <ul className="space-y-4">
            {merged.map(({ item, cake })=> (
              <li key={item.cakeId} className="flex gap-4 bg-white p-4 rounded-xl shadow">
                <div className="relative h-24 w-24 rounded overflow-hidden">
                  <Image src={cake.image} alt={cake.name} fill className="object-cover"/>
                </div>
                <div className="flex-1">
                  <div className="font-semibold">{cake.name}</div>
                  <div className="text-sm text-gray-600">${'{'}cake.price.toFixed(2){'}'}</div>
                  <div className="mt-2 flex items-center gap-2">
                    <label className="text-sm" htmlFor={`qty-${item.cakeId}`}>Qty</label>
                    <input id={`qty-${item.cakeId}`} type="number" min={1} value={item.quantity} onChange={(e)=>setQuantity(item.cakeId, Number(e.target.value))} className="w-20 border rounded px-2 py-1"/>
                    <button className="text-sm underline" onClick={()=>remove(item.cakeId)}>Remove</button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <aside className="bg-white p-4 rounded-xl shadow h-max">
            <div className="flex justify-between mb-2">
              <span>Subtotal</span>
              <span className="font-semibold">${'{'}subtotal.toFixed(2){'}'}</span>
            </div>
            <Link href="/checkout" className="btn btn-primary w-full mt-3 block text-center">Proceed to Checkout</Link>
          </aside>
        </div>
      )}
    </div>
  );
}
