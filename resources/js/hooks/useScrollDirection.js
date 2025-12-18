// hooks/useScrollDirection.js
import { useState, useEffect } from "react";

const useScrollDirection = () => {
  const [scrollDirection, setScrollDirection] = useState('down');
  const [lastScrollY, setlastScrollY] = useState(0)

  useEffect(() => {
    const threshold = 10;
    const hideThreshold = 400;

    const updateScrollDirection = () => {
      const scrollY = window.pageYOffset;
      const direction = scrollY > lastScrollY ? 'down' : 'up';

      if(scrollY <= hideThreshold) {
        setScrollDirection('up');
        setlastScrollY(scrollY);
        return;
      }

      if (direction !== scrollDirection &&
        Math.abs(scrollY - lastScrollY) > threshold) {
        setScrollDirection(direction);
      }

      lastScrollY = scrollY > 0 ? scrollY : 0;
    };

    window.addEventListener('scroll', updateScrollDirection, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollDirection);
  }, [scrollDirection]);

  return scrollDirection;
}

export default useScrollDirection;