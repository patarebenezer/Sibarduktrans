import { GetHeaderCount } from "@/app/(admin)/admin/menuSettings/informasi-lokasi/pengaturan-header/actions/count";
import { listHeader } from "@/app/(admin)/admin/menuSettings/informasi-lokasi/pengaturan-header/actions/list";
import DeleteHeader from "@/app/(admin)/admin/menuSettings/informasi-lokasi/pengaturan-header/components/delete";
import PaginateAdmin from "@/app/(admin)/components/paginate";
import { Provinsi } from "@/types/wilayah/provinsi";
import Link from "next/link";
import { CiEdit } from "react-icons/ci";

export default async function ListHeader({
  searchParams= {},
}: {
  searchParams: { page?: string; limit?: string };
}) {
  const page = searchParams.page ? parseInt(searchParams.page) : 1;
  const limit = searchParams.limit ? parseInt(searchParams.limit) : 10;

  try {
    const response = await listHeader(page, limit);
    const count = await GetHeaderCount();

    if (response.status == 200 && count.status == 200) {
      return listHeaderComponent(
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

const listHeaderComponent = (
  header: Provinsi[],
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
          <th className="lg:pe-36">Nama Provinsi</th>
          <th>Tanggal</th>
          <th>Pengguna</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {header.map((data, index) => (
          <tr key={data.id}>
            <td>{(page - 1) * limit + index + 1}.</td>
            <td>{data.provinsi}</td>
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
              <Link
                href={`/admin/menuSettings/informasi-lokasi/pengaturan-header/edit-header/${data.id}`}
              >
                <CiEdit size={20} className="text-blue-900 me-2" />
              </Link>
              <DeleteHeader id={data.id.toString()} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
    <PaginateAdmin page={page} limit={limit} total={total} />
  </>
  );
};
