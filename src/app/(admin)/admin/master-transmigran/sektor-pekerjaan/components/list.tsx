import { getSektorPekerjaan } from "@/app/(admin)/admin/master-transmigran/sektor-pekerjaan/actions/list";
import DeleteSektorPekerjaan from "@/app/(admin)/admin/master-transmigran/sektor-pekerjaan/components/delete";
import UpdateSektorPekerjaan from "@/app/(admin)/admin/master-transmigran/sektor-pekerjaan/components/update";
import { SektorPekerjaan } from "@/types/sektor_pekerjaan";

export default async function ListSektorPekerjaan() {
 try {
  const listData = await getSektorPekerjaan();

  if (listData.status === 200) {
   return <ListSektorPekerjaanComponent data={listData.data ?? []} />;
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

const ListSektorPekerjaanComponent = ({
 data,
}: {
 data: SektorPekerjaan[];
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
       <UpdateSektorPekerjaan id={post?.id ?? 0} nama={post.nama} />
       <DeleteSektorPekerjaan id={post?.id.toString() ?? ""} />
      </td>
     </tr>
    ))}
   </tbody>
  </table>
 );
};
