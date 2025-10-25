import './globals.css';
import { ReactNode } from 'react';
import Link from 'next/link';

export const metadata = {
  title: 'Sweet Crumbs | Cake Shop',
  description: 'Delicious artisan cakes delivered fresh to your door',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <header className="border-b bg-white/70 backdrop-blur sticky top-0 z-40">
          <div className="container flex items-center justify-between h-16">
            <Link href="/" className="text-xl font-bold">🍰 Sweet Crumbs</Link>
            <nav className="flex items-center gap-4">
              <Link href="/catalog" className="hover:underline">Cakes</Link>
              <Link href="/cart" className="hover:underline" aria-label="View cart">Cart</Link>
              <Link href="/account" className="hover:underline" aria-label="Your account">Account</Link>
            </nav>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t py-8 text-center text-sm text-gray-600 bg-white/70">© {new Date().getFullYear()} Sweet Crumbs</footer>
      </body>
    </html>
  );
}
