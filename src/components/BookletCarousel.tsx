import React, { useState, useEffect, useRef, useCallback } from 'react';

export const BOOKLET_PAGES = [
  {
    id: 1,
    alt: 'Página del Librito de Oraciones 1',
    url: 'https://iili.io/Csb816P.md.png',
  },
  {
    id: 2,
    alt: 'Página del Librito de Oraciones 2',
    url: 'https://iili.io/CLIoacX.md.jpg',
  },
  {
    id: 3,
    alt: 'Página del Librito de Oraciones 3',
    url: 'https://iili.io/CLIILJ9.md.jpg',
  },
  {
    id: 4,
    alt: 'Página del Librito de Oraciones 4',
    url: 'https://iili.io/Csb87uj.md.png',
  },
  {
    id: 5,
    alt: 'Página del Librito de Oraciones 5',
    url: 'https://iili.io/CLzppPR.md.jpg',
  },
];

export const BookletCarousel: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const totalPages = BOOKLET_PAGES.length;

  const nextSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % totalPages);
  }, [totalPages]);

  // Auto play interval (3.5 seconds per slide)
  useEffect(() => {
    timerRef.current = setInterval(() => {
      nextSlide();
    }, 3500);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [nextSlide]);

  return (
    <div className="w-full max-w-sm sm:max-w-md mx-auto overflow-hidden">
      <div className="relative w-full overflow-hidden rounded-2xl shadow-md bg-white">
        <div 
          className="flex w-full transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {BOOKLET_PAGES.map((page, idx) => (
            <div 
              key={page.id} 
              className="w-full flex-shrink-0 flex items-center justify-center bg-white"
            >
              <div className="w-full aspect-[3/4] relative overflow-hidden rounded-2xl flex items-center justify-center bg-white">
                <img
                  src={page.url}
                  alt={page.alt}
                  className="w-full h-full object-cover block"
                  loading={idx === 0 ? "eager" : "lazy"}
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BookletCarousel;
