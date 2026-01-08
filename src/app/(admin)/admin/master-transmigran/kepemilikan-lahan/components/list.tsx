import { getKepemilikanLahan } from "@/app/(admin)/admin/master-transmigran/kepemilikan-lahan/actions/list";
import DeleteKepemilikanLahan from "@/app/(admin)/admin/master-transmigran/kepemilikan-lahan/components/delete";
import UpdateKepemilikanLahan from "@/app/(admin)/admin/master-transmigran/kepemilikan-lahan/components/update";
import { KepemilikianLahan } from "@/types/kepemilikan_lahan";

export default async function ListKepemilikanLahan() {
 try {
  const listData = await getKepemilikanLahan();

  if (listData.status === 200) {
   return <ListKepemilikanLahanComponent data={listData.data ?? []} />;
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

const ListKepemilikanLahanComponent = ({
 data,
}: {
 data: KepemilikianLahan[];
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
       <UpdateKepemilikanLahan id={post?.id ?? 0} nama={post.nama} />
       <DeleteKepemilikanLahan id={post?.id.toString() ?? ""} />
      </td>
     </tr>
    ))}
   </tbody>
  </table>
 );
};
