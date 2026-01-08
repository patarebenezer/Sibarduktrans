import { getKecamatanCount } from "@/app/(admin)/admin/master-wilayah/kecamatan/actions/count";
import { getKecamatan } from "@/app/(admin)/admin/master-wilayah/kecamatan/actions/list";
import DeleteKecamatan from "@/app/(admin)/admin/master-wilayah/kecamatan/components/delete";
import UpdateKecamatan from "@/app/(admin)/admin/master-wilayah/kecamatan/components/update";
import PaginateAdmin from "@/app/(admin)/components/paginate";

import { Kecamatan } from "@/types/wilayah/kecamatan";

export default async function ListKecamatan({
  searchParams,
}: {
  searchParams: { page?: string; limit?: string };
}) {
  const page = searchParams.page ? parseInt(searchParams.page) : 1;
  const limit = searchParams.limit ? parseInt(searchParams.limit) : 10;

  try {
    const response = await getKecamatan(page, limit);
    const count = await getKecamatanCount();

    if (response.status == 200 && count.status == 200) {
      return listKecamatanComponent(
        response.data as Kecamatan[],
        page,
        limit,
        count.data?.count as number
      );
    }
  } catch (error) {
    return <div>Failed to fetch kecamatan: {(error as Error).message}</div>;
  }
}

const listKecamatanComponent = (
  kecamatan: Kecamatan[],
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
            <th className="text-center">ID Kecamatan</th>
            <th>Nama Kabupaten</th>
            <th>Nama Kecamatan</th>
            <th>Created At</th>
            <th>Created By</th>
            <th>Updated At</th>
            <th>Updated By</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {kecamatan.map((data, index) => (
            <tr key={data.id}>
              <td>{(page - 1) * limit + index + 1}.</td>
              <td className="text-center">
                <span className="btn btn-sm btn-info text-white">
                  {data.id}
                </span>
              </td>
              <td>{data.nama_kabupaten}</td>
              <td>{data.kecamatan}</td>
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
                <UpdateKecamatan
                  id={data.id}
                  kabupaten_id={data.kabupaten_id.toString()}
                  provinsi_id={data.provinsi_id.toString()}
                  kecamatan={data.kecamatan}
                />
                <DeleteKecamatan id={data.id.toString()} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <PaginateAdmin page={page} limit={limit} total={total} />
    </>
  );
};
