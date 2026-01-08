// ListVideoCarousel.tsx (Client Component)

'use client';

import React, { useRef } from 'react';
import { Files } from '@/types/files';
import { IoIosArrowRoundBack, IoIosArrowRoundForward } from 'react-icons/io';

interface CarouselProps {
  lokasiList: Files[];
}

const extractVideoId = (url: string): string | null => {
  const regex = /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:[^\/\n\s]+\/\S+\/|(?:v|e(?:mbed)?|.+\/)?|.*[?&]v=)|youtu\.be\/)([^&\n]{11})/;
  const matches = url.match(regex);
  return matches ? matches[1] : null;
};

const ListVideoCarousel: React.FC<CarouselProps> = ({ lokasiList }) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === 'left' ? -300 : 300;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="my-48 mx-5 lg:mx-20">
      <div className='w-full flex justify-between'>
          <p className='text-3xl font-bold'>Video Lokasi</p>
          <div className='flex'>
            <button className="btn btn-outline me-2 btn-sm" onClick={() => scroll('left')}>
              <IoIosArrowRoundBack />
            </button>
            <button  className="btn btn-outline btn-sm" onClick={() => scroll('right')}>
              <IoIosArrowRoundForward  />
            </button>
          </div>
      </div>
      <div ref={scrollContainerRef} className="snap-x snap-mandatory overflow-x-auto gap-4 pe-4 py-10 flex scrollbar-hide">
        {lokasiList.map((location) => (
          <div key={location.id} className="rounded-lg w-full lg:w-1/4 flex-none scroll-ml-4 snap-start">
            <figure>
              {location.type === 'embed_link' ? (
                  <iframe
                  width={400}
                  height={400}
                  src={`https://www.youtube.com/embed/${extractVideoId(location.path)}`}
                  title="YouTube video player"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-56 object-cover rounded-lg"
                ></iframe>
              ) : (
                <video
                  src={
                    location.path
                      ? `/api/getFile?path=${encodeURIComponent(location.path)}`
                      : ""
                  }
                  muted
                  autoPlay
                  loop
                  width={400}
                  height={400}
                  className="w-full h-56 object-cover rounded-lg"
                />
              )}
            </figure>
          </div>
        ))}
      </div>
  </div>
  );
};

export default ListVideoCarousel;
