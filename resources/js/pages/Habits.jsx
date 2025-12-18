import { Link } from '@inertiajs/react'

import { cardItems } from "@utils/cardItems";
import { PathDecorationTop, PathDecorationBottom } from "@components/PathDecoration"
import Card from "@components/Card";
import Header from '@components/Header';

const cardItemsSliced = cardItems.slice(0, 6);

const Habits = () => {
  return (
    <main className="relative">

      <Header />

      <div className="mx-auto max-w-5xl py-24 sm:py-32 sm:pb-14 lg:py-36 lg:pb-20">
        <div className="w-full mb-8 flex justify-between items-center">
          <span>
            <h1 className="mb-2 text-white text-3xl font-medium">My Habits Collection</h1>
            <p className="text-gray-400 text-lg">This is your habits collection sorf by relevant habit</p>
          </span>

          <Link
            href="/habits/create"
            className="rounded-lg bg-indigo-500 px-3.5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-indigo-500"
          >
            Create new habit
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cardItemsSliced.map((item) => (
            <Card
              key={item.id}
              id={item.id}
              image={item.image}
              name={item.name}
              description={item.description}
              price={item.price} />
          ))}
        </div>
      </div>


      <PathDecorationTop />
      <PathDecorationBottom className="bottom-0" />
    </main>
  )
}

export default Habits
