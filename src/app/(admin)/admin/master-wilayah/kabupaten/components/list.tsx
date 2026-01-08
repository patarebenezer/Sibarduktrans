import { getKabupatenCount } from "@/app/(admin)/admin/master-wilayah/kabupaten/actions/count";
import { getKabupaten } from "@/app/(admin)/admin/master-wilayah/kabupaten/actions/list";
import DeleteKabupaten from "@/app/(admin)/admin/master-wilayah/kabupaten/components/delete";
import UpdateKabupaten from "@/app/(admin)/admin/master-wilayah/kabupaten/components/update";
import PaginateAdmin from "@/app/(admin)/components/paginate";

import { Kabupaten } from "@/types/wilayah/kabupaten";

export default async function ListKabupaten({
  searchParams,
}: {
  searchParams: { page?: string; limit?: string };
}) {
  const page = searchParams.page ? parseInt(searchParams.page) : 1;
  const limit = searchParams.limit ? parseInt(searchParams.limit) : 10;

  try {
    const response = await getKabupaten(page, limit);
    const count = await getKabupatenCount();

    if (response.status == 200 && count.status == 200) {
      return listKabupatenComponent(
        response.data as Kabupaten[],
        page,
        limit,
        count.data?.count as number
      );
    }
  } catch (error) {
    return <div>Failed to fetch kabupaten: {(error as Error).message}</div>;
  }
}

const listKabupatenComponent = (
  kabupaten: Kabupaten[],
  page: number,
  limit: number,
  total: number
) => {
  return (
    <>
      <table className="table">
        <thead className="bg-slate-50">
          <tr>
            <th>No.</th>
            <th className="text-center">ID Kabupaten</th>
            <th>Nama Provinsi</th>
            <th>Nama Kabupaten</th>
            <th>Created At</th>
            <th>Created By</th>
            <th>Updated At</th>
            <th>Updated By</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {kabupaten.map((data, index) => (
            <tr key={data.id}>
              <td>{(page - 1) * limit + index + 1}.</td>
              <td className="text-center">
                <span className="btn btn-sm btn-info text-white">
                  {data.id}
                </span>
              </td>
              <td>{data.nama_provinsi}</td>
              <td>{data.kabupaten}</td>
              <td>
                {new Date(data.created_at).toLocaleDateString("en-GB", {
                  weekday: "long",
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })}{" "}
                {new Date(data.created_at).toLocaleTimeString("en-US", {
                  hour: "2-digit",
                  minute: "2-digit",
                  hour12: true,
                })}
              </td>
              <td>{data.createdBy}</td>
              <td>
                {new Date(data.updated_at).toLocaleDateString("en-GB", {
                  weekday: "long",
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })}{" "}
                {new Date(data.updated_at).toLocaleTimeString("en-US", {
                  hour: "2-digit",
                  minute: "2-digit",
                  hour12: true,
                })}
              </td>
              <td>{data.updatedBy}</td>
              <td className="flex">
                <UpdateKabupaten
                  id={data.id}
                  provinsi_id={data.provinsi_id.toString()}
                  kabupaten={data.kabupaten}
                />
                <DeleteKabupaten id={data.id.toString()} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <PaginateAdmin page={page} limit={limit} total={total} />
    </>
  );
};
