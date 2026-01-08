import AddTingkatPendapatan from "@/app/(admin)/admin/master-transmigran/tingkat-pendapatan/components/add";
import ListTingkatPendapatan from "@/app/(admin)/admin/master-transmigran/tingkat-pendapatan/components/list";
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
       Data Tingkat Pendapatan
      </span>
     </li>
    </ul>
   </div>
   <div className='flex justify-between py-5 items-center'>
    <p className='font-semibold text-2xl'>Data Tingkat Pendapatan</p>
    <div className='flex'>
     <AddTingkatPendapatan />
    </div>
   </div>

   {/* // Main */}
   <div className='overflow-x-auto'>
    <ListTingkatPendapatan />
   </div>
  </div>
 );
}

export default page;
