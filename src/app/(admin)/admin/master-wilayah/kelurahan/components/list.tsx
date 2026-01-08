import { getKelurahanCount } from "@/app/(admin)/admin/master-wilayah/kelurahan/actions/count";
import { getKelurahan } from "@/app/(admin)/admin/master-wilayah/kelurahan/actions/list";
import DeleteKelurahan from "@/app/(admin)/admin/master-wilayah/kelurahan/components/delete";
import UpdateKelurahan from "@/app/(admin)/admin/master-wilayah/kelurahan/components/update";
import PaginateAdmin from "@/app/(admin)/components/paginate";

import { Kelurahan } from "@/types/wilayah/kelurahan";

export default async function ListKelurahan({
  searchParams,
}: {
  searchParams: { page?: string; limit?: string };
}) {
  const page = searchParams.page ? parseInt(searchParams.page) : 1;
  const limit = searchParams.limit ? parseInt(searchParams.limit) : 10;

  try {
    const response = await getKelurahan(page, limit);
    const count = await getKelurahanCount();

    if (response.status == 200 && count.status == 200) {
      return listKelurahanComponent(
        response.data as Kelurahan[],
        page,
        limit,
        count.data?.count as number
      );
    }
  } catch (error) {
    return <div>Failed to fetch kelurahan: {(error as Error).message}</div>;
  }
}

const listKelurahanComponent = (
  kelurahan: Kelurahan[],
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
            <th className="text-center">ID Kelurahan</th>
            <th>Nama Kecamatan</th>
            <th>Nama Kelurahan</th>
            <th>Created At</th>
            <th>Created By</th>
            <th>Updated At</th>
            <th>Updated By</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {kelurahan.map((data, index) => (
            <tr key={data.id}>
              <td>{(page - 1) * limit + index + 1}.</td>
              <td className="text-center">
                <span className="btn btn-sm btn-info text-white">
                  {data.id}
                </span>
              </td>
              <td>{data.nama_kecamatan}</td>
              <td>{data.kelurahan}</td>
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
                <UpdateKelurahan
                  id={data.id}
                  kabupaten_id={data.kabupaten_id.toString()}
                  provinsi_id={data.provinsi_id.toString()}
                  kecamatan_id={data.kecamatan_id.toString()}
                  kelurahan={data.kelurahan}
                />
                <DeleteKelurahan id={data.id.toString()} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <PaginateAdmin page={page} limit={limit} total={total} />
    </>
  );
};
