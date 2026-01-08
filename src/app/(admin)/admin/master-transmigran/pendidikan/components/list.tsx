import { getPendidikan } from "@/app/(admin)/admin/master-transmigran/pendidikan/actions/list";
import DeletePendidikan from "@/app/(admin)/admin/master-transmigran/pendidikan/components/delete";
import UpdatePendidikan from "@/app/(admin)/admin/master-transmigran/pendidikan/components/update";
import { Pendidikan } from "@/types/pendidikan";

export default async function ListPendidikan() {
 try {
  const listData = await getPendidikan();

  if (listData.status === 200) {
   return <ListPendidikanComponent data={listData.data ?? []} />;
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

const ListPendidikanComponent = ({ data }: { data: Pendidikan[] }) => {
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
       <UpdatePendidikan id={post?.id ?? 0} nama={post.nama} />
       <DeletePendidikan id={post?.id.toString() ?? ""} />
      </td>
     </tr>
    ))}
   </tbody>
  </table>
 );
};
