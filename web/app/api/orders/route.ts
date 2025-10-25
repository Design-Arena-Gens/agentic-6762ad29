export async function POST(req: Request){
  const body = await req.json();
  // Mock order creation
  const eta = new Date(Date.now() + 1000*60*60*24*3).toISOString();
  return Response.json({ id: 'ord_'+Math.random().toString(36).slice(2), eta, ...body });
}
