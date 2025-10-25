import Link from 'next/link';

export default function Account(){
  return (
    <div className="container py-10">
      <h1 className="text-3xl font-bold mb-6">Account</h1>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="font-semibold mb-2">Sign In</h2>
          <form className="space-y-2" action={async()=>{ 'use server'; }}>
            <input name="email" placeholder="Email" className="border rounded px-3 py-2 w-full"/>
            <input type="password" name="password" placeholder="Password" className="border rounded px-3 py-2 w-full"/>
            <button className="btn btn-primary">Sign In</button>
          </form>
          <Link className="text-sm underline inline-block mt-2" href="/account/reset">Forgot password?</Link>
        </div>
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="font-semibold mb-2">Create Account</h2>
          <form className="space-y-2" action={async()=>{ 'use server'; }}>
            <input name="email" placeholder="Email" className="border rounded px-3 py-2 w-full"/>
            <input type="password" name="password" placeholder="Password" className="border rounded px-3 py-2 w-full"/>
            <button className="btn btn-secondary">Register</button>
          </form>
        </div>
      </div>
    </div>
  );
}
