"use client";
import { useState } from 'react';
import { useCartStore } from '@/lib/store/cart';
import { useRouter } from 'next/navigation';

export default function CheckoutPage(){
  const [step, setStep] = useState(1);
  const { items, clear } = useCartStore();
  const router = useRouter();

  const [address, setAddress] = useState({
    fullName: '', line1: '', city: '', state: '', postalCode: '', country: 'US'
  });
  const [shipping, setShipping] = useState('standard');

  function validateAddress(){
    return address.fullName && address.line1 && address.city && address.state && address.postalCode;
  }

  async function placeOrder(){
    const res = await fetch('/api/orders', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items, address, shipping }) });
    if (res.ok) {
      clear();
      router.replace('/order/success');
    }
  }

  return (
    <div className="container py-10">
      <h1 className="text-3xl font-bold mb-6">Checkout</h1>
      <div className="bg-white rounded-xl shadow p-6">
        <div className="flex gap-2 mb-6">
          <span className={`px-3 py-1 rounded ${step>=1?'bg-brand-accent':'bg-gray-200'}`}>1 Address</span>
          <span className={`px-3 py-1 rounded ${step>=2?'bg-brand-accent':'bg-gray-200'}`}>2 Shipping</span>
          <span className={`px-3 py-1 rounded ${step>=3?'bg-brand-accent':'bg-gray-200'}`}>3 Payment</span>
          <span className={`px-3 py-1 rounded ${step>=4?'bg-brand-accent':'bg-gray-200'}`}>4 Review</span>
        </div>

        {step === 1 && (
          <div className="grid sm:grid-cols-2 gap-3">
            <input placeholder="Full name" className="border rounded px-3 py-2" value={address.fullName} onChange={(e)=>setAddress({...address, fullName:e.target.value})}/>
            <input placeholder="Address line" className="border rounded px-3 py-2 sm:col-span-2" value={address.line1} onChange={(e)=>setAddress({...address, line1:e.target.value})}/>
            <input placeholder="City" className="border rounded px-3 py-2" value={address.city} onChange={(e)=>setAddress({...address, city:e.target.value})}/>
            <input placeholder="State" className="border rounded px-3 py-2" value={address.state} onChange={(e)=>setAddress({...address, state:e.target.value})}/>
            <input placeholder="Postal code" className="border rounded px-3 py-2" value={address.postalCode} onChange={(e)=>setAddress({...address, postalCode:e.target.value})}/>
            <button className="btn btn-primary sm:col-span-2" onClick={()=> validateAddress() && setStep(2)} disabled={!validateAddress()}>Continue</button>
          </div>
        )}

        {step === 2 && (
          <div>
            <div className="space-y-2">
              <label className="flex items-center gap-2"><input type="radio" name="shipping" checked={shipping==='standard'} onChange={()=>setShipping('standard')}/> Standard (3-5 days)</label>
              <label className="flex items-center gap-2"><input type="radio" name="shipping" checked={shipping==='express'} onChange={()=>setShipping('express')}/> Express (1-2 days)</label>
            </div>
            <button className="btn btn-primary mt-4" onClick={()=> setStep(3)}>Continue</button>
          </div>
        )}

        {step === 3 && (
          <div>
            <p>Payment is securely processed by Stripe.</p>
            <button className="btn btn-primary mt-4" onClick={()=> setStep(4)}>Enter Payment</button>
          </div>
        )}

        {step === 4 && (
          <div>
            <p className="mb-4">Review your order and place it.</p>
            <button className="btn btn-primary" onClick={placeOrder}>Place Order</button>
          </div>
        )}
      </div>
    </div>
  );
}
