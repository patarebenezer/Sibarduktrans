import { getPolaUsaha } from "@/app/(admin)/admin/master-transmigran/pola-usaha/actions/list";
import DeletePolaUsaha from "@/app/(admin)/admin/master-transmigran/pola-usaha/components/delete";
import UpdatePolaUsaha from "@/app/(admin)/admin/master-transmigran/pola-usaha/components/update";
import { PolaUsaha } from "@/types/pola_usaha";

export default async function ListPolaUsaha() {
 try {
  const listData = await getPolaUsaha();

  if (listData.status === 200) {
   return <ListPolaRumahComponent data={listData.data ?? []} />;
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

const ListPolaRumahComponent = ({ data }: { data: PolaUsaha[] }) => {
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
       <UpdatePolaUsaha id={post?.id ?? 0} nama={post.nama} />
       <DeletePolaUsaha id={post?.id.toString() ?? ""} />
      </td>
     </tr>
    ))}
   </tbody>
  </table>
 );
};
