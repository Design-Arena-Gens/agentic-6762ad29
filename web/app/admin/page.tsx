import Link from 'next/link';
import dynamic from 'next/dynamic';

const SalesChart = dynamic(() => import('@/components/admin/SalesChart'), { ssr: false });

export default function Admin(){
  return (
    <div className="container py-10 space-y-6">
      <h1 className="text-3xl font-bold">Admin Dashboard</h1>
      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-xl shadow">
          <div className="text-sm text-gray-600">Sales (30d)</div>
          <SalesChart />
        </div>
        <Link href="/admin/cakes" className="bg-white p-4 rounded-xl shadow block">Manage Cakes</Link>
        <Link href="/admin/orders" className="bg-white p-4 rounded-xl shadow block">Manage Orders</Link>
      </div>
    </div>
  );
}
