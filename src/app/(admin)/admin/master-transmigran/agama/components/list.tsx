import { getAgama } from "@/app/(admin)/admin/master-transmigran/agama/actions/list";
import DeleteAgama from "@/app/(admin)/admin/master-transmigran/agama/components/delete";
import UpdateAgama from "@/app/(admin)/admin/master-transmigran/agama/components/update";
import { Agama } from "@/types/agama";

export default async function ListAgama() {
  try {
    const agama = await getAgama();

    if (agama.status === 200) {
      return <ListAgamaComponent data={agama.data ?? []} />;
    } else {
      return (
        <div>
          <div>Failed to fetch data</div>
          <div>Error: {agama.message}</div>
        </div>
      );
    }
  } catch (error) {
    return <div>Failed to fetch agama: {(error as Error).message}</div>;
  }
}

const ListAgamaComponent = ({ data }: { data: Agama[] }) => {
  return (
    <table className="table">
      <thead className="bg-slate-50">
        <tr>
          <th>No</th>
          <th>Nama</th>
          <th>Created At</th>
          <th>Created By</th>
          <th>Updated At</th>
          <th>Updated By</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {data.map((post, index) => (
          <tr key={post.id}>
            <td>{index + 1}</td>
            <td>{post.nama}</td>
            <td>
              {new Date(post.created_at).toLocaleDateString("en-GB", {
                weekday: "long",
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}{" "}
              {new Date(post.created_at).toLocaleTimeString("en-US", {
                hour: "2-digit",
                minute: "2-digit",
                hour12: true,
              })}
            </td>
            <td>{post.createdBy}</td>
            <td>
              {new Date(post.updated_at).toLocaleDateString("en-GB", {
                weekday: "long",
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}{" "}
              {new Date(post.updated_at).toLocaleTimeString("en-US", {
                hour: "2-digit",
                minute: "2-digit",
                hour12: true,
              })}
            </td>
            <td>{post.updatedBy}</td>
            <td className="flex">
              <UpdateAgama id={post.id} agama={post.nama} />
              <DeleteAgama id={post.id.toString()} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};
