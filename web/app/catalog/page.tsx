import { Suspense } from 'react';
import { Catalog } from '@/components/catalog/Catalog';

export default function CatalogPage() {
  return (
    <div className="container py-10">
      <h1 className="text-3xl font-bold mb-6">Our Cakes</h1>
      <Suspense fallback={<div>Loading catalog…</div>}>
        <Catalog />
      </Suspense>
    </div>
  );
}
