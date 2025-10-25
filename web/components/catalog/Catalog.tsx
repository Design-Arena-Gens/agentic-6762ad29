"use client";
import useSWR from 'swr';
import { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FunnelIcon, ArrowsUpDownIcon } from '@heroicons/react/24/outline';

export type Cake = {
  id: string;
  name: string;
  price: number;
  image: string;
  flavor: string;
  occasion: string;
  dietary: string[];
};

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export function Catalog() {
  const { data } = useSWR<Cake[]>("/api/cakes", fetcher);
  const [query, setQuery] = useState('');
  const [flavor, setFlavor] = useState('');
  const [occasion, setOccasion] = useState('');
  const [dietary, setDietary] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sort, setSort] = useState('popularity');

  const items = useMemo(() => {
    if (!data) return [];
    return data
      .filter((c) =>
        (!query || c.name.toLowerCase().includes(query.toLowerCase())) &&
        (!flavor || c.flavor === flavor) &&
        (!occasion || c.occasion === occasion) &&
        (!dietary || c.dietary.includes(dietary)) &&
        (!minPrice || c.price >= Number(minPrice)) &&
        (!maxPrice || c.price <= Number(maxPrice))
      )
      .sort((a, b) => {
        if (sort === 'price-asc') return a.price - b.price;
        if (sort === 'price-desc') return b.price - a.price;
        return a.name.localeCompare(b.name);
      });
  }, [data, query, flavor, occasion, dietary, minPrice, maxPrice, sort]);

  return (
    <div className="grid lg:grid-cols-[280px_1fr] gap-8">
      <aside className="space-y-4">
        <div className="p-4 bg-white rounded-xl shadow">
          <div className="flex items-center gap-2 mb-3"><FunnelIcon className="w-5 h-5"/>Filters</div>
          <input aria-label="Search" value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Search cakes" className="w-full border rounded px-3 py-2 mb-2"/>
          <select aria-label="Flavor" value={flavor} onChange={(e)=>setFlavor(e.target.value)} className="w-full border rounded px-3 py-2 mb-2">
            <option value="">All flavors</option>
            <option>Vanilla</option>
            <option>Chocolate</option>
            <option>Red Velvet</option>
            <option>Lemon</option>
          </select>
          <select aria-label="Occasion" value={occasion} onChange={(e)=>setOccasion(e.target.value)} className="w-full border rounded px-3 py-2 mb-2">
            <option value="">All occasions</option>
            <option>Birthday</option>
            <option>Wedding</option>
            <option>Anniversary</option>
            <option>Graduation</option>
          </select>
          <select aria-label="Dietary" value={dietary} onChange={(e)=>setDietary(e.target.value)} className="w-full border rounded px-3 py-2 mb-2">
            <option value="">Any</option>
            <option>Gluten-Free</option>
            <option>Vegan</option>
            <option>Nut-Free</option>
          </select>
          <div className="grid grid-cols-2 gap-2">
            <input aria-label="Min price" inputMode="numeric" value={minPrice} onChange={(e)=>setMinPrice(e.target.value)} placeholder="Min" className="border rounded px-3 py-2"/>
            <input aria-label="Max price" inputMode="numeric" value={maxPrice} onChange={(e)=>setMaxPrice(e.target.value)} placeholder="Max" className="border rounded px-3 py-2"/>
          </div>
        </div>
        <div className="p-4 bg-white rounded-xl shadow">
          <div className="flex items-center gap-2 mb-3"><ArrowsUpDownIcon className="w-5 h-5"/>Sort</div>
          <select aria-label="Sort" value={sort} onChange={(e)=>setSort(e.target.value)} className="w-full border rounded px-3 py-2">
            <option value="popularity">Name</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </aside>
      <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {items.map((cake)=> (
          <Link key={cake.id} href={`/cake/${cake.id}`} className="group bg-white rounded-xl overflow-hidden shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent">
            <div className="relative h-40">
              <Image src={cake.image} alt={cake.name} fill className="object-cover group-hover:scale-[1.03] transition"/>
            </div>
            <div className="p-3">
              <div className="font-semibold line-clamp-1">{cake.name}</div>
              <div className="text-brand-dark">${'{'}cake.price.toFixed(2){'}'}</div>
            </div>
          </Link>
        ))}
      </section>
    </div>
  );
}
