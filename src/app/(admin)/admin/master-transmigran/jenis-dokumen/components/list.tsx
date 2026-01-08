import { getJenisDokumenCount } from "@/app/(admin)/admin/master-transmigran/jenis-dokumen/actions/count";
import { getJenisDokumen } from "@/app/(admin)/admin/master-transmigran/jenis-dokumen/actions/list";
import DeleteJenisDokumen from "@/app/(admin)/admin/master-transmigran/jenis-dokumen/components/delete";
import UpdateJenisDokumen from "@/app/(admin)/admin/master-transmigran/jenis-dokumen/components/update";
import PaginateAdmin from "@/app/(admin)/components/paginate";
import { AiFillCloseSquare } from "react-icons/ai";
import { IoCheckbox } from "react-icons/io5";

import { JenisDokumen } from "@/types/master-transmigran/jenis_dokumen";

export default async function ListJenisDokumen({
  searchParams,
}: {
  searchParams: { page?: string; limit?: string };
}) {
  const page = searchParams.page ? parseInt(searchParams.page) : 1;
  const limit = searchParams.limit ? parseInt(searchParams.limit) : 10;

  try {
    const response = await getJenisDokumen(page, limit);
    const count = await getJenisDokumenCount();

    if (response.status == 200 && count.status == 200) {
      return listJenisDokumenComponent(
        response.data as JenisDokumen[],
        page,
        limit,
        count.data?.count as number
      );
    }
  } catch (error) {
    return <div>Failed to fetch jenis_dokumen: {(error as Error).message}</div>;
  }
}

const listJenisDokumenComponent = (
  jenis_dokumen: JenisDokumen[],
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
            <th>Jenis Dokumen</th>
            <th>Is Active</th>
            <th>Created At</th>
            <th>Created By</th>
            <th>Updated At</th>
            <th>Updated By</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {jenis_dokumen.map((data, index) => (
            <tr key={data.id}>
              <td>{(page - 1) * limit + index + 1}.</td>
              <td>{data.jenis}</td>
              <td>
                {data.is_active ? (
                  <IoCheckbox className="text-green-700 size-7" />
                ) : (
                  <AiFillCloseSquare className="text-red-700 size-7" />
                )}
              </td>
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
                <UpdateJenisDokumen
                  id={data.id}
                  jenis_dokumen={data.jenis}
                  is_active={data.is_active}
                />
                <DeleteJenisDokumen id={data.id.toString()} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <PaginateAdmin page={page} limit={limit} total={total} />
    </>
  );
};
