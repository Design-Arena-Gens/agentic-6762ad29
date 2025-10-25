"use client";
import { useCartStore } from '@/lib/store/cart';

export function AddToCart({ cakeId }: { cakeId: string }){
  const add = useCartStore(s=>s.add);
  return (
    <button type="button" className="btn btn-primary" onClick={()=>add(cakeId,1)} aria-label="Add to cart">Add to Cart</button>
  );
}
