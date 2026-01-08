import AddKepemilikanLahan from "@/app/(admin)/admin/master-transmigran/kepemilikan-lahan/components/add";
import ListKepemilikanLahan from "@/app/(admin)/admin/master-transmigran/kepemilikan-lahan/components/list";
import "react-toastify/dist/ReactToastify.css";

function page() {
 return (
  <div>
   {/* // Head */}
   <div className='breadcrumbs text-sm'>
    <ul>
     <li>
      <span className='inline-flex items-center gap-1'>Master Transmigran</span>
     </li>
     <li>
      <span className='inline-flex items-center gap-1 text-blue-950 font-semibold'>
       Data Kepemilikan Lahan
      </span>
     </li>
    </ul>
   </div>
   <div className='flex justify-between py-5 items-center'>
    <p className='font-semibold text-2xl'>Data Kepemilikan Lahan</p>
    <div className='flex'>
     <AddKepemilikanLahan />
    </div>
   </div>

   {/* // Main */}
   <div className='overflow-x-auto'>
    <ListKepemilikanLahan />
   </div>
  </div>
 );
}

export default page;
