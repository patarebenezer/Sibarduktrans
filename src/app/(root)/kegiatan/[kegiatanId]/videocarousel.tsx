"use client";
import Image from "next/image";
import { useState } from "react";
import { FaArrowLeft, FaArrowRight, FaPlay } from "react-icons/fa";

const VideoCarousel = () => {
 const videos = [
  { id: 1, thumbnail: "/images/cardVIdeolist.png", title: "Video 1" },
  { id: 2, thumbnail: "/images/default-image.png", title: "Video 2" },
  { id: 3, thumbnail: "/images/cardVIdeolist.png", title: "Video 3" },
  { id: 4, thumbnail: "/images/bg-transmigran.png", title: "Video 4" },
 ];

 const [currentIndex, setCurrentIndex] = useState(0);

 const handleNext = () => {
  if (currentIndex < videos.length - 1) {
   setCurrentIndex(currentIndex + 1);
  }
 };

 const handlePrevious = () => {
  if (currentIndex > 0) {
   setCurrentIndex(currentIndex - 1);
  }
 };

 return (
  <section className='py-5'>
   <div className='flex justify-between container mx-auto mb-10'>
    <h3 className='text-2xl font-semibold'>Video Kegiatan</h3>
    <div className='flex gap-3 items-center'>
     <button
      className={`p-2 rounded-lg shadow-lg border ${
       currentIndex === 0 ? "bg-gray-200" : "bg-white"
      }`}
      onClick={handlePrevious}
      disabled={currentIndex === 0}
     >
      <FaArrowLeft size={14} />
     </button>
     <button
      className={`p-2 rounded-lg shadow-lg border ${
       currentIndex >= videos.length - 3 ? "bg-gray-200" : "bg-white"
      }`}
      onClick={handleNext}
      disabled={currentIndex >= videos.length - 3}
     >
      <FaArrowRight size={14} />
     </button>
    </div>
   </div>
   <div className='overflow-x-hidden relative pl-20 w-full'>
    <div
     className='flex transition-transform duration-300 ease-in-out'
     style={{ transform: `translateX(-${currentIndex * 35}%)` }}
    >
     {videos.map((video) => (
      <div key={video.id} className='relative min-w-[30%] p-2'>
       <Image
        src={video.thumbnail}
        alt={video.title}
        className='rounded-lg w-full h-56 object-cover'
        width={400}
        height={56}
       />
       <button className='absolute inset-0 flex items-center justify-center'>
        <div className='bg-white p-3 rounded-full shadow-lg'>
         <FaPlay size={12} />
        </div>
       </button>
      </div>
     ))}
    </div>
   </div>
  </section>
 );
};

export default VideoCarousel;
