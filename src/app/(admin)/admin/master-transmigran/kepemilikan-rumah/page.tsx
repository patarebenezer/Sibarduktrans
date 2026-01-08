import AddKepemilikanRumah from "@/app/(admin)/admin/master-transmigran/kepemilikan-rumah/components/add";
import ListKepemilikanRumah from "@/app/(admin)/admin/master-transmigran/kepemilikan-rumah/components/list";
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
       Data Kepemilikan Rumah
      </span>
     </li>
    </ul>
   </div>
   <div className='flex justify-between py-5 items-center'>
    <p className='font-semibold text-2xl'>Data Kepemilikan Rumah</p>
    <div className='flex'>
     <AddKepemilikanRumah />
    </div>
   </div>

   {/* // Main */}
   <div className='overflow-x-auto'>
    <ListKepemilikanRumah />
   </div>
  </div>
 );
}

export default page;
