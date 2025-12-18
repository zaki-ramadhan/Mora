import { Link } from '@inertiajs/react'

import Header from '@components/Header';
import { PathDecorationTop, PathDecorationBottom } from "@components/PathDecoration";
import TechStack from '@components/TechStack';

const Home = () => {
  return (
    <main className="overflow-hidden">

      <Header />

      <div className="relative isolate px-6 lg:px-8">

        <PathDecorationTop />

        <div className="mx-auto max-w-2xl py-20 sm:py-24 lg:py-30">
          <div className="hidden sm:mb-8 sm:flex sm:justify-center">
            <div className="relative rounded-full px-3 py-1 text-sm/6 text-gray-400 ring-1 ring-white/10 hover:ring-white/20">
              Announcing our next round of funding.{' '}
              <Link href="#" className="font-semibold text-indigo-400">
                <span aria-hidden="true" className="absolute inset-0" />
                Read more <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
          <div className="text-center">
            <div className="place-self-center mt-10 mb-4 p-6 px-4 pb-3 w-fit">
              <TechStack />
            </div>

            <h1 className="text-5xl font-semibold tracking-tight text-balance text-white sm:text-7xl">
              stay <span className='text-indigo-400'>on track, stay</span> consistent
            </h1>
            <h2 className="mt-8 text-lg text-pretty text-gray-400 sm:text-xl/8">
              Mora helps you build lasting habits and visualize your progress effortlessly.
            </h2>



            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link
                href="#"
                className="rounded-lg bg-indigo-500 px-3.5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-indigo-500"
              >
                Get started
              </Link>
              <Link href="#" className="text-sm/6 font-semibold text-white">
                Learn more <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>

        <PathDecorationBottom />

      </div>
    </main>
  )
}

export default Home;