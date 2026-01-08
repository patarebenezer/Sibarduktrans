import { getJenisTransmigrasi } from "@/app/(admin)/admin/master-transmigran/jenis-transmigrasi/actions/list";
import DeleteJenisTransmigrasi from "@/app/(admin)/admin/master-transmigran/jenis-transmigrasi/components/delete";
import UpdateJenisTransmigrasi from "@/app/(admin)/admin/master-transmigran/jenis-transmigrasi/components/update";
import { JenisTransmigrasi } from "@/types/jenis_transmigrasi";

export default async function ListJenisTransmigrasi() {
 try {
  const listData = await getJenisTransmigrasi();

  if (listData.status === 200) {
   return <ListJenisTransmigrasiComponent data={listData.data ?? []} />;
  } else {
   return (
    <div>
     <div>Failed to fetch data</div>
     <div>Error: {listData.message}</div>
    </div>
   );
  }
 } catch (error) {
  return (
   <div>Failed to fetch jenis transmigrasi: {(error as Error).message}</div>
  );
 }
}

const ListJenisTransmigrasiComponent = ({
 data,
}: {
 data: JenisTransmigrasi[];
}) => {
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
       <UpdateJenisTransmigrasi id={post?.id ?? 0} nama={post.nama} />
       <DeleteJenisTransmigrasi id={post?.id.toString() ?? ""} />
      </td>
     </tr>
    ))}
   </tbody>
  </table>
 );
};
