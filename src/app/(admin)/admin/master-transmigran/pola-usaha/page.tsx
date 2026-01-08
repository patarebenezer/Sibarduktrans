import AddPolaUsaha from "@/app/(admin)/admin/master-transmigran/pola-usaha/components/add";
import ListPolaUsaha from "@/app/(admin)/admin/master-transmigran/pola-usaha/components/list";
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
       Data Pola Usaha
      </span>
     </li>
    </ul>
   </div>
   <div className='flex justify-between py-5 items-center'>
    <p className='font-semibold text-2xl'>Data Pola Usaha</p>
    <div className='flex'>
     <AddPolaUsaha />
    </div>
   </div>

   {/* // Main */}
   <div className='overflow-x-auto'>
    <ListPolaUsaha />
   </div>
  </div>
 );
}

export default page;
