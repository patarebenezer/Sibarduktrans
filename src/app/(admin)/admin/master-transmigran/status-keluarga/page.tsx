import AddStatusKeluarga from "@/app/(admin)/admin/master-transmigran/status-keluarga/components/add";
import ListStatusKeluarga from "@/app/(admin)/admin/master-transmigran/status-keluarga/components/list";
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
       Data Status Keluarga
      </span>
     </li>
    </ul>
   </div>
   <div className='flex justify-between py-5 items-center'>
    <p className='font-semibold text-2xl'>Data Status Keluarga</p>
    <div className='flex'>
     <AddStatusKeluarga />
    </div>
   </div>

   {/* // Main */}
   <div className='overflow-x-auto'>
    <ListStatusKeluarga />
   </div>
  </div>
 );
}

export default page;
