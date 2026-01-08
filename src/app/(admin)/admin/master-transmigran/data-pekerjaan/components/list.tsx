import { getDataPekerjaan } from "@/app/(admin)/admin/master-transmigran/data-pekerjaan/actions/list";
import DeleteDataPekerjaan from "@/app/(admin)/admin/master-transmigran/data-pekerjaan/components/delete";
import UpdateDataPekerjaan from "@/app/(admin)/admin/master-transmigran/data-pekerjaan/components/update";
import { DataPekerjaan } from "@/types/data_pekerjaan";

export default async function ListDataPekerjaan() {
 try {
  const listData = await getDataPekerjaan();

  if (listData.status === 200) {
   return <ListDataPekerjaanComponent data={listData.data ?? []} />;
  } else {
   return (
    <div>
     <div>Failed to fetch data</div>
     <div>Error: {listData.message}</div>
    </div>
   );
  }
 } catch (error) {
  return <div>Failed to fetch data: {(error as Error).message}</div>;
 }
}

const ListDataPekerjaanComponent = ({ data }: { data: DataPekerjaan[] }) => {
 return (
  <table className='table'>
   <thead className='bg-slate-50'>
    <tr>
     <th>No</th>
     <th>Nama</th>
     <th>Tanggal Dibuat</th>
     <th>Pengguna</th>
     <th>Action</th>
    </tr>
   </thead>
   <tbody>
    {data.map((post, index) => (
     <tr key={post.id}>
      <td>{index + 1}</td>
      <td>{post.nama ?? "-"}</td>
      <td>{post.created_at ?? "-"}</td>
      <td>-</td>
      <td className='flex'>
       <UpdateDataPekerjaan id={post?.id ?? 0} nama={post.nama} />
       <DeleteDataPekerjaan id={post?.id.toString() ?? ""} />
      </td>
     </tr>
    ))}
   </tbody>
  </table>
 );
};
