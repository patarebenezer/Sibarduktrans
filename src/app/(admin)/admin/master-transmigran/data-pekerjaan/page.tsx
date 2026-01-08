import AddDataPekerjaan from "@/app/(admin)/admin/master-transmigran/data-pekerjaan/components/add";
import ListDataPekerjaan from "@/app/(admin)/admin/master-transmigran/data-pekerjaan/components/list";
import "react-toastify/dist/ReactToastify.css";

function page() {
 return (
  <div>
   <div className='breadcrumbs text-sm'>
    <ul>
     <li>
      <span className='inline-flex items-center gap-1'>Master Transmigran</span>
     </li>
     <li>
      <span className='inline-flex items-center gap-1 text-blue-950 font-semibold'>
       Data Data Pekerjaan
      </span>
     </li>
    </ul>
   </div>
   <div className='flex justify-between py-5 items-center'>
    <p className='font-semibold text-2xl'>Data Data Pekerjaan</p>
    <div className='flex'>
     <AddDataPekerjaan />
    </div>
   </div>

   <div className='overflow-x-auto'>
    <ListDataPekerjaan />
   </div>
  </div>
 );
}

export default page;
