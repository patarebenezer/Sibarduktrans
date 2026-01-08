"use client";
import Image from "next/image";
import { useState } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

const ImageCarousel = () => {
 const images = [
  { id: 1, thumbnail: "/images/pexels-ali-tea.jpg", title: "Image 1" },
  { id: 2, thumbnail: "/images/Bg-InformasiProvinsi.png", title: "Image 2" },
  { id: 3, thumbnail: "/images/pexels-ali-tea.jpg", title: "Image 3" },
  { id: 4, thumbnail: "/images/bg-transmigran.png", title: "Image 4" },
  { id: 5, thumbnail: "/images/Bg-InformasiProvinsi.png", title: "Image 5" },
  { id: 6, thumbnail: "/images/Bg-MaininformasiLokasi.png", title: "Image 6" },
 ];

 const [currentIndex, setCurrentIndex] = useState(0);

 const handleNext = () => {
  if (currentIndex < images.length - 3) {
   setCurrentIndex(currentIndex + 1);
  }
 };

 const handlePrevious = () => {
  if (currentIndex > 0) {
   setCurrentIndex(currentIndex - 1);
  }
 };

 return (
  <section className='py-20'>
   <div className='flex justify-between mb-10 container mx-auto'>
    <h3 className='text-2xl font-semibold'>Foto Kegiatan</h3>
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
       currentIndex >= images.length - 3 ? "bg-gray-200" : "bg-white"
      }`}
      onClick={handleNext}
      disabled={currentIndex >= images.length - 3}
     >
      <FaArrowRight size={14} />
     </button>
    </div>
   </div>
   <div className='overflow-x-hidden relative w-full pl-20'>
    <div
     className='flex transition-transform duration-300 ease-in-out'
     style={{ transform: `translateX(-${currentIndex * 27}%)` }}
    >
     {images.map((image) => (
      <div key={image.id} className='relative min-w-[30%] p-2'>
       <Image
        src={image.thumbnail}
        alt={image.title}
        className='rounded-lg w-[500px] h-[500px] object-cover'
        width={400}
        height={96}
        quality={100}
       />
      </div>
     ))}
    </div>
   </div>
  </section>
 );
};

export default ImageCarousel;
