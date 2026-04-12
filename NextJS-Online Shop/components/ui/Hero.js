import Link from 'next/link';

export default function Hero() {
  return (
    <div className="relative overflow-hidden bg-white dark:bg-black">
      {/* Background Gradients */}
      <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80">
        <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]" />
      </div>

      <div className="mx-auto max-w-7xl px-6 pb-24 pt-24 sm:pb-32 lg:flex lg:px-8 lg:pt-32">
        <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-xl lg:flex-shrink-0 lg:pt-8">
          <div className="mt-24 sm:mt-32 lg:mt-16">
            <a href="#" className="inline-flex space-x-6 rounded-full bg-zinc-100 px-3 py-1 text-sm font-semibold leading-6 text-zinc-600 ring-1 ring-inset ring-zinc-200 dark:bg-zinc-800/50 dark:text-zinc-400 dark:ring-zinc-700/50 hover:dark:bg-zinc-800/80 transition-colors">
              <span className="rounded-full bg-blue-600 px-3 py-0.5 text-white">Latest Edition</span>
              <span className="inline-flex items-center space-x-2 font-medium">
                <span>Just shipped v1.0</span>
              </span>
            </a>
          </div>
          <h1 className="mt-10 text-4xl font-bold tracking-tight text-zinc-900 sm:text-6xl dark:text-white">
            Elevate your lifestyle with AuraShop
          </h1>
          <p className="mt-6 text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Discover a curated collection of premium electronics, accessories, and wear. Designed for those who appreciate minimal aesthetics and exceptional quality.
          </p>
          <div className="mt-10 flex items-center gap-x-6">
            <Link
              href="#products"
              className="rounded-full bg-black px-8 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-zinc-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black dark:bg-white dark:text-black dark:hover:bg-zinc-200"
            >
              Shop Collection
            </Link>
            <Link href="#about" className="text-sm font-semibold leading-6 text-zinc-900 dark:text-white hover:text-zinc-600 dark:hover:text-zinc-300">
              Learn more <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
        <div className="mx-auto mt-16 flex max-w-2xl sm:mt-24 lg:ml-10 lg:mr-0 lg:mt-0 lg:max-w-none lg:flex-none xl:ml-32">
          <div className="max-w-3xl flex-none sm:max-w-5xl lg:max-w-none">
            <div className="relative rounded-2xl bg-zinc-50/5 p-2 ring-1 ring-inset ring-zinc-200/10 dark:bg-white/5 dark:ring-white/10 lg:rounded-3xl lg:p-4">
              <img
                src="https://images.unsplash.com/photo-1498049794561-7780e7231661?q=80&w=2000&auto=format&fit=crop"
                alt="App screenshot"
                className="w-[76rem] rounded-xl shadow-2xl ring-1 ring-zinc-900/10 dark:ring-white/10"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
