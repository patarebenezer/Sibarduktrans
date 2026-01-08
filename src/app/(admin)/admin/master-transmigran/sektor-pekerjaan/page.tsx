import AddSektorPekerjaan from "@/app/(admin)/admin/master-transmigran/sektor-pekerjaan/components/add";
import ListSektorPekerjaan from "@/app/(admin)/admin/master-transmigran/sektor-pekerjaan/components/list";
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
       Data Sektor Pekerjaan
      </span>
     </li>
    </ul>
   </div>
   <div className='flex justify-between py-5 items-center'>
    <p className='font-semibold text-2xl'>Data Sektor Pekerjaan</p>
    <div className='flex'>
     <AddSektorPekerjaan />
    </div>
   </div>

   {/* // Main */}
   <div className='overflow-x-auto'>
    <ListSektorPekerjaan />
   </div>
  </div>
 );
}

export default page;
