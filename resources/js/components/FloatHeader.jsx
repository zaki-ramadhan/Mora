import { Link } from '@inertiajs/react';

import { navigations } from '@utils/navigations';
import useScrollDirection from '@hooks/useScrollDirection';

const FloatHeader = () => {
  const scrollDirection = useScrollDirection();

  return (
    <header
      className={`
        fixed left-1/2 -translate-x-1/2 bg-gray-900 rounded-full p-5 py-4 shadow-md border border-gray-700 z-50 duration-400 ease-in-out
        ${scrollDirection === 'down' ? '-top-20' : 'top-3'}
      `}>

      <nav className='flex gap-5'>
        {navigations.map((item) => (
          <Link
            key={item.name}
            href={item.path}
            className='text-white text-sm font-medium hover:text-gray-300 transition-colors'
          >
            {item.name}
          </Link>
        ))}
      </nav>
    </header>
  )
}

export default FloatHeader;