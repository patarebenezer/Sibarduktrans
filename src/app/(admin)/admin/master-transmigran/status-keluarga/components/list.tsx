import { getStatusKeluarga } from "@/app/(admin)/admin/master-transmigran/status-keluarga/actions/list";
import DeleteStatusKeluarga from "@/app/(admin)/admin/master-transmigran/status-keluarga/components/delete";
import UpdateStatusKeluarga from "@/app/(admin)/admin/master-transmigran/status-keluarga/components/update";
import { SektorPekerjaan } from "@/types/sektor_pekerjaan";

export default async function ListStatusKeluarga() {
 try {
  const listData = await getStatusKeluarga();

  if (listData.status === 200) {
   return <ListStatusKeluargaComponent data={listData.data ?? []} />;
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

const ListStatusKeluargaComponent = ({ data }: { data: SektorPekerjaan[] }) => {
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
       <UpdateStatusKeluarga id={post?.id ?? 0} nama={post.nama} />
       <DeleteStatusKeluarga id={post?.id.toString() ?? ""} />
      </td>
     </tr>
    ))}
   </tbody>
  </table>
 );
};
