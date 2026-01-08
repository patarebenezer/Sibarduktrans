import { getKepemilikanRumah } from "@/app/(admin)/admin/master-transmigran/kepemilikan-rumah/actions/list";
import DeleteKepemilikanRumah from "@/app/(admin)/admin/master-transmigran/kepemilikan-rumah/components/delete";
import UpdateKepemilikanRumah from "@/app/(admin)/admin/master-transmigran/kepemilikan-rumah/components/update";
import { KepemilikianRumah } from "@/types/kepemilikan_rumah";

export default async function ListKepemilikanRumah() {
 try {
  const listData = await getKepemilikanRumah();

  if (listData.status === 200) {
   return <ListKepemilikanRumahComponent data={listData.data ?? []} />;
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

const ListKepemilikanRumahComponent = ({
 data,
}: {
 data: KepemilikianRumah[];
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
       <UpdateKepemilikanRumah id={post?.id ?? 0} nama={post.nama} />
       <DeleteKepemilikanRumah id={post?.id.toString() ?? ""} />
      </td>
     </tr>
    ))}
   </tbody>
  </table>
 );
};
