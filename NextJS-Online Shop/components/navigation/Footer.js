import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="w-full border-t border-zinc-200 bg-zinc-50 py-12 dark:border-zinc-800 dark:bg-black">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-black text-white dark:bg-white dark:text-black">
                <span className="font-bold">A</span>
              </div>
              <span className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-white">
                AuraShop
              </span>
            </Link>
            <p className="mt-4 text-sm text-zinc-600 dark:text-zinc-400">
              Elevating your lifestyle with premium products, minimal design, and exceptional quality.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold tracking-wider text-zinc-900 dark:text-white">Shop</h3>
            <ul className="mt-4 space-y-3">
              <li><Link href="#" className="text-sm text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white">All Products</Link></li>
              <li><Link href="#" className="text-sm text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white">Electronics</Link></li>
              <li><Link href="#" className="text-sm text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white">Accessories</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold tracking-wider text-zinc-900 dark:text-white">Support</h3>
            <ul className="mt-4 space-y-3">
              <li><Link href="#" className="text-sm text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white">FAQ</Link></li>
              <li><Link href="#" className="text-sm text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white">Shipping & Returns</Link></li>
              <li><Link href="#" className="text-sm text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white">Contact Us</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold tracking-wider text-zinc-900 dark:text-white">Legal</h3>
            <ul className="mt-4 space-y-3">
              <li><Link href="#" className="text-sm text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white">Terms of Service</Link></li>
              <li><Link href="#" className="text-sm text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-zinc-200 pt-8 dark:border-zinc-800">
          <p className="text-center text-sm text-zinc-600 dark:text-zinc-400">
            &copy; {new Date().getFullYear()} AuraShop. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
