import { getTingkatPendapatan } from "@/app/(admin)/admin/master-transmigran/tingkat-pendapatan/actions/list";
import DeleteTingkatPendapatan from "@/app/(admin)/admin/master-transmigran/tingkat-pendapatan/components/delete";
import UpdateTingkatPendapatan from "@/app/(admin)/admin/master-transmigran/tingkat-pendapatan/components/update";
import { TingkatPendapatan } from "@/types/tingkat_pendapatan";

export default async function ListTingkatPendapatan() {
 try {
  const listData = await getTingkatPendapatan();
  if (listData.status === 200) {
   return <ListTingkatPendapatanComponent data={listData.data ?? []} />;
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

const ListTingkatPendapatanComponent = ({
 data,
}: {
 data: TingkatPendapatan[];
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
       <UpdateTingkatPendapatan id={post?.id ?? 0} nama={post.nama} />
       <DeleteTingkatPendapatan id={post?.id.toString() ?? ""} />
      </td>
     </tr>
    ))}
   </tbody>
  </table>
 );
};
