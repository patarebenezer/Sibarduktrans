import { getProvinsiCount } from "@/app/(admin)/admin/master-wilayah/provinsi/actions/count";
import { getProvinsi } from "@/app/(admin)/admin/master-wilayah/provinsi/actions/list";
import DeleteProvinsi from "@/app/(admin)/admin/master-wilayah/provinsi/components/delete";
import UpdateProvinsi from "@/app/(admin)/admin/master-wilayah/provinsi/components/update";
import PaginateAdmin from "@/app/(admin)/components/paginate";

import { Provinsi } from "@/types/wilayah/provinsi";

export default async function ListProvinsi({
  searchParams,
}: {
  searchParams: { page?: string; limit?: string };
}) {
  const page = searchParams.page ? parseInt(searchParams.page) : 1;
  const limit = searchParams.limit ? parseInt(searchParams.limit) : 10;

  try {
    const response = await getProvinsi(page, limit);
    const count = await getProvinsiCount();

    if (response.status == 200 && count.status == 200) {
      return listProvinsiComponent(
        response.data as Provinsi[],
        page,
        limit,
        count.data?.count as number
      );
    }
  } catch (error) {
    return <div>Failed to fetch provinsi: {(error as Error).message}</div>;
  }
}

const listProvinsiComponent = (
  provinsi: Provinsi[],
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
            <th className="text-center">ID Provinsi</th>
            <th>Nama Provinsi</th>
            <th>Created At</th>
            <th>Created By</th>
            <th>Updated At</th>
            <th>Updated By</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {provinsi.map((data, index) => (
            <tr key={data.id}>
              <td>{(page - 1) * limit + index + 1}.</td>
              <td className="text-center">
                <span className="btn btn-sm btn-info text-white">
                  {data.id}
                </span>
              </td>
              <td>{data.provinsi}</td>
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
                <UpdateProvinsi id={data.id} provinsi={data.provinsi} />
                <DeleteProvinsi id={data.id.toString()} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <PaginateAdmin page={page} limit={limit} total={total} />
    </>
  );
};
