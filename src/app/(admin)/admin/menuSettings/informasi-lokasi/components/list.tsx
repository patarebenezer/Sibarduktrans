import { listLokasi } from "@/app/(admin)/admin/menuSettings/informasi-lokasi/action/list";
import { GetInfoLokasiCount } from "@/app/(admin)/admin/menuSettings/informasi-lokasi/action/count";
import PaginateAdmin from "@/app/(admin)/components/paginate";
import { InfoLokasi } from "@/types/pengaturan-menu/info_lokasi";
import Link from "next/link";
import { CiEdit } from "react-icons/ci";
import DeleteLokasi from "@/app/(admin)/admin/menuSettings/informasi-lokasi/components/delete";

export default async function ListLokasi({
  searchParams= {},
}: {
  searchParams: { page?: string; limit?: string };
}) {
  const page = searchParams.page ? parseInt(searchParams.page) : 1;
  const limit = searchParams.limit ? parseInt(searchParams.limit) : 10;

  try {
    const response = await listLokasi(page, limit);
    const count = await GetInfoLokasiCount();

    if (response.status == 200 && count.status == 200) {
      return listHeaderComponent(
        response.data as InfoLokasi[],
        page,
        limit,
        count.data?.count as number
      );
    }
  } catch (error) {
    return <div>Failed to fetch lokasi: {(error as Error).message}</div>;
  }
}

const listHeaderComponent = (
  header: InfoLokasi[],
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
          <th>Nama Provinsi</th>
          <th>Kabupaten/Kota</th>
          <th>Nama Lokasi</th>
          <th>Foto</th>
          <th>Video</th>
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
            <td>{data.kabupaten}</td>
            <td>{data.nama_lokasi}</td>
            <td>{data.fotoCount}</td>
            <td>{data.videoCount}</td>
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
                href={`/admin/menuSettings/informasi-lokasi/edit-lokasi/${data.id}`}
              >
                <CiEdit size={20} className="text-blue-900 me-2" />
              </Link>
              <DeleteLokasi lokasiId={data.id} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
    <PaginateAdmin page={page} limit={limit} total={total} />
  </>
  );
};
