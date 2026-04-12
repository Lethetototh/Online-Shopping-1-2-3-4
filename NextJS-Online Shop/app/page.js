import Hero from "../components/ui/Hero";
import ProductGrid from "../components/products/ProductGrid";
import { mockProducts } from "../data/mockProducts";

export default function Home() {
  return (
    <div className="flex flex-col flex-1">
      <Hero />
      
      <section id="products" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between border-b border-zinc-200 pb-5 dark:border-zinc-800">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
              Featured Collection
            </h2>
            <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
              Hand-picked essentials for your everyday life.
            </p>
          </div>
          <div className="mt-4 sm:mt-0">
            <a href="#" className="text-sm font-semibold text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300">
              View all products <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </div>
        
        <ProductGrid products={mockProducts} />
      </section>
    </div>
  );
}
