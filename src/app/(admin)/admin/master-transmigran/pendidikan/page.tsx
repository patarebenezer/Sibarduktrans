import AddPendidikan from "@/app/(admin)/admin/master-transmigran/pendidikan/components/add";
import ListPendidikan from "@/app/(admin)/admin/master-transmigran/pendidikan/components/list";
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
       Data Pendidikan
      </span>
     </li>
    </ul>
   </div>
   <div className='flex justify-between py-5 items-center'>
    <p className='font-semibold text-2xl'>Data Pendidikan</p>
    <div className='flex'>
     <AddPendidikan />
    </div>
   </div>

   {/* // Main */}
   <div className='overflow-x-auto'>
    <ListPendidikan />
   </div>
  </div>
 );
}

export default page;
