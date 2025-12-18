import { Link } from '@inertiajs/react'

import { PathDecorationBottom } from '@components/PathDecoration'

const Card = ({ id, image, name, description, price }) => {
  return (
    <figure className="relative max-w-sm bg-white border border-gray-200 rounded-3xl shadow-sm overflow-hidden dark:bg-gray-900 dark:border-gray-800">
      <PathDecorationBottom className="z-20 opacity-90" />

      <img src={image} alt={name} loading='lazy' className="rounded-t-lg aspect-3/2" />

      <figcaption className="p-5 gap-40">
        <h2 className='block w-fit mb-1 text-lg font-bold text-gray-900 dark:text-white'>$ {price}</h2>

        <h1 className="inline-block w-fit mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">{name}</h1>

        <p className="mb-4 font-normal text-gray-700 line-clamp-2 leading-relaxed dark:text-gray-400 ">{description}</p>

        <Link href={`/habits/${id}`} className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus-visible:outline-blue-600">
          Read more
          <svg className="rtl:rotate-180 w-3.5 h-3.5 ms-2" aria-hidden="true" xmlns="https://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 10">
            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M1 5h12m0 0L9 1m4 4L9 9" />
          </svg>
        </Link>
      </figcaption>
    </figure>
  )
}

export default Card
