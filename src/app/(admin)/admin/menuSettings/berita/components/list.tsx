import { GetBeritaCount } from "@/app/(admin)/admin/menuSettings/berita/action/count";
import { listBerita } from "@/app/(admin)/admin/menuSettings/berita/action/list";
import DeleteBerita from "@/app/(admin)/admin/menuSettings/berita/components/delete";
import PaginateAdmin from "@/app/(admin)/components/paginate";
import { Berita } from "@/types/pengaturan-menu/berita";
import Link from "next/link";
import { CiEdit } from "react-icons/ci";

export default async function ListBerita({
  searchParams = {},
}: {
  searchParams: { page?: string; limit?: string };
}) {
  const page = searchParams.page ? parseInt(searchParams.page) : 1;
  const limit = searchParams.limit ? parseInt(searchParams.limit) : 10;

  try {
    const response = await listBerita(page, limit);
    const count = await GetBeritaCount();

    if (response.status === 200 && count.status === 200) {
      return listHeaderComponent(
        response.data as Berita[],
        page,
        limit,
        count.data?.count as number
      );
    }
  } catch (error) {
    return <div>Failed to fetch Berita: {(error as Error).message}</div>;
  }
}

const listHeaderComponent = (
  header: Berita[],
  page: number,
  limit: number,
  total: number
) => {
  return (
    <div>
      <h2>List of Berita</h2>
      <table className="table">
        <thead className="bg-slate-50">
          <tr>
            <th>No.</th>
            <th>Judul</th>
            <th>Deskripsi Singkat</th>
            <th>Kontributor</th>
            <th>Tanggal</th>
            <th>Pengguna</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {header.map((data, index) => (
            <tr key={data.id}>
              <td>{(page - 1) * limit + index + 1}.</td>
              <td>{data.judul}</td>
              <td>{data.deskripsi}</td>
              <td>{data.kontributor}</td>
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
              <td>
                <span  className={`rounded-2xl ${
                  data.is_publish ? "bg-green-200 text-green-600" : "bg-red-200 text-red-600"
                } p-2`}>{data.is_publish ? "Publish" : "Draft"}</span>
              </td>
              <td className="flex">
                <Link
                  href={`/admin/menuSettings/berita/edit-berita/${data.id}`}
                >
                <CiEdit size={20} className="text-blue-900 me-2" />
              </Link>
              <DeleteBerita beritaId={data.id} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <PaginateAdmin page={page} limit={limit} total={total} />
    </div>
  );
};
