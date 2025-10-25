import Link from 'next/link';
import Image from 'next/image';

async function getRelated(id: string){
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ''}/api/cakes?limit=4`, { cache: 'no-store' });
  if (!res.ok) return [];
  const data = await res.json();
  return data.filter((c: any) => c.id !== id).slice(0,4);
}

export async function RelatedCakes({ id }: { id: string }){
  const cakes = await getRelated(id);
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {cakes.map((cake: any)=> (
        <Link key={cake.id} href={`/cake/${cake.id}`} className="bg-white rounded overflow-hidden shadow">
          <div className="relative h-24">
            <Image src={cake.image} alt={cake.name} fill className="object-cover"/>
          </div>
          <div className="p-2 text-sm">
            <div className="font-semibold line-clamp-1">{cake.name}</div>
          </div>
        </Link>
      ))}
    </div>
  );
}
