import { NextRequest } from 'next/server';

const cakes = [
  { id: 'rv-6', name: 'Red Velvet Classic', price: 39.99, image: 'https://images.unsplash.com/photo-1526312426976-593c2b999c1f?q=80&w=1600&auto=format&fit=crop', flavor: 'Red Velvet', occasion: 'Birthday', dietary: ['Nut-Free'] },
  { id: 'choc-8', name: 'Chocolate Ganache', price: 44.99, image: 'https://images.unsplash.com/photo-1605807646983-377bc5a76493?q=80&w=1600&auto=format&fit=crop', flavor: 'Chocolate', occasion: 'Anniversary', dietary: [''] },
  { id: 'lem-6', name: 'Lemon Zest', price: 36.99, image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=1600&auto=format&fit=crop', flavor: 'Lemon', occasion: 'Wedding', dietary: ['Gluten-Free'] },
  { id: 'van-10', name: 'Vanilla Dream', price: 59.99, image: 'https://images.unsplash.com/photo-1571115764598-5e6af3d6f10b?q=80&w=1600&auto=format&fit=crop', flavor: 'Vanilla', occasion: 'Graduation', dietary: ['Vegan'] },
];

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const limit = Number(searchParams.get('limit') || 0);
  const list = limit ? cakes.slice(0, limit) : cakes;
  return Response.json(list);
}
