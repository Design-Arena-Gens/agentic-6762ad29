const cakes = [
  { id: 'rv-6', name: 'Red Velvet Classic', price: 39.99, image: 'https://images.unsplash.com/photo-1526312426976-593c2b999c1f?q=80&w=1600&auto=format&fit=crop', description: 'Rich cocoa layers with silky cream cheese frosting.', reviews: [{ author: 'Ava', text: 'Perfect!' }] },
  { id: 'choc-8', name: 'Chocolate Ganache', price: 44.99, image: 'https://images.unsplash.com/photo-1605807646983-377bc5a76493?q=80&w=1600&auto=format&fit=crop', description: 'Decadent chocolate sponge with dark ganache.', reviews: [{ author: 'Liam', text: 'So chocolaty!' }] },
  { id: 'lem-6', name: 'Lemon Zest', price: 36.99, image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=1600&auto=format&fit=crop', description: 'Bright lemon sponge with citrus glaze.', reviews: [{ author: 'Maya', text: 'Refreshing.' }] },
  { id: 'van-10', name: 'Vanilla Dream', price: 59.99, image: 'https://images.unsplash.com/photo-1571115764598-5e6af3d6f10b?q=80&w=1600&auto=format&fit=crop', description: 'Classic vanilla layers with buttercream.', reviews: [{ author: 'Noah', text: 'A family favorite.' }] },
];

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  const cake = cakes.find(c => c.id === params.id);
  if (!cake) return new Response('Not found', { status: 404 });
  return Response.json(cake);
}
