"use client";
import { useState } from "react";

interface FaqItem {
 title: string;
 content: string;
}

const faqData: FaqItem[] = [
 {
  title: "Apa itu transmigrasi?",
  content:
   "Transmigrasi adalah perpindahan penduduk secara sukarela untuk meningkatkan kesejahteraan dan menetap di kawasan transmigrasi yang diselenggarakan oleh pemerintah.",
 },
 {
  title: "Apakah setiap warga negara diwajibkan untuk melakukan transmigrasi?",
  content:
   "Tidak, transmigrasi bersifat sukarela dan bukan kewajiban bagi setiap warga negara.",
 },
 {
  title: "Apa saja syarat-syarat mengikuti transmigrasi?",
  content:
   "Syarat-syarat meliputi: berstatus WNI, sehat jasmani dan rohani, dan berkeinginan untuk mengikuti transmigrasi.",
 },
];

const FaqAccordion: React.FC = () => {
 const currentPath = "faq";
 const [openIndex, setOpenIndex] = useState<number | null>(null);

 const toggleAccordion = (index: number) => {
  setOpenIndex(openIndex === index ? null : index);
 };

 return (
  <>
   <div
    className='relative pb-20 lg:pb-0 px-5 lg:px-20 pt-32 lg:pt-40 bg-cover min-h-96 lg:min-h-[70vh] bg-no-repeat'
    style={{ backgroundImage: "url('/images/bg-hero.png')" }}
   >
    <div className='flex items-center space-x-2 text-gray-400 pb-10'>
     <svg
      xmlns='http://www.w3.org/2000/svg'
      className='h-5 w-5 text-gray-400'
      viewBox='0 0 20 20'
      fill='currentColor'
     >
      <path d='M10.707 1.293a1 1 0 00-1.414 0l-8 8a1 1 0 001.414 1.414L3 10.414V17a1 1 0 001 1h4a1 1 0 001-1v-3a1 1 0 011-1h2a1 1 0 011 1v3a1 1 0 001 1h4a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-8-8z' />
     </svg>

     <span className='text-gray-400'>Beranda</span>
     <span className='text-gray-400'>/</span>
     <span className='font-semibold antialiased text-white uppercase'>
      {currentPath}
     </span>
    </div>

    <h1 className='text-white text-3xl lg:text-7xl font-semibold antialiased mb-3'>
     Frequently Asked
    </h1>
    <h1 className='text-white text-3xl lg:text-7xl font-semibold antialiased'>
     Question
    </h1>

    <div className='absolute right-0 w-28 lg:w-2/5 h-20 bottom-0 bg-slate-100 rounded-tl-full'>
     <div className='absolute inset-y-0 left-0 w-16 bg-green-700 transform -skew-x-12'></div>
     <div className='absolute inset-y-0 left-8 w-9 bg-slate-300 transform -skew-x-12'></div>
    </div>
   </div>
   <div className='container mx-auto py-20 px-4'>
    <h1 className='text-3xl font-bold mb-8'>FAQ Transmigrasi</h1>
    <div className='space-y-4'>
     {faqData.map((faq, index) => (
      <div className='border-b border-gray-200' key={index}>
       <button
        className='w-full text-left py-4 flex justify-between items-center'
        onClick={() => toggleAccordion(index)}
       >
        <span className='text-lg font-medium'>{faq.title}</span>
        <span
         className={`transition-transform ${
          openIndex === index ? "rotate-180" : ""
         }`}
        >
         ▼
        </span>
       </button>
       {openIndex === index && (
        <div className='pl-4 pb-4 text-gray-700'>
         <p>{faq.content}</p>
        </div>
       )}
      </div>
     ))}
    </div>
   </div>
  </>
 );
};

export default FaqAccordion;
