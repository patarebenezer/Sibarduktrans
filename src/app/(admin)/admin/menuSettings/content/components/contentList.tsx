import DeleteBtn from "@/app/(admin)/admin/menuSettings/content/components/deleteBtn";
import { apiClient } from "@/lib/apiClient";
import { Konten, TABLE_KONTEN } from "@/types/konten";
import { cookies } from "next/headers";
import Link from "next/link";
import { CiEdit } from "react-icons/ci";

async function getKontens() {
  const idUser = cookies().get("id")?.value;

  if (!idUser) {
    return {
      status: 403,
      message: "Unauthorized",
    };
  }

  try {
    const response = await apiClient.get<Konten[]>(TABLE_KONTEN);

    return {
      status: 200,
      message: "Success",
      data: response.data,
    };
  } catch (error) {
    console.error(error);
    return {
      status: 400,
      message: error as string,
      data: [],
    };
  }
}

export default async function ContentList() {
  try {
    const Kontens = await getKontens();

    if (Kontens.status === 200) {
      return listKontenComponent(Kontens.data ?? []);
    } else {
      return (
        <div>
          <div>Failed to fetch data</div>
          <div>Error: {Kontens.message}</div>
        </div>
      );
    }
  } catch {
    return listKontenComponent([]);
  }
}

const listKontenComponent = (kontens: Konten[]) => {
  return (
    <>
      {kontens.map((data, index) => {
        const formattedDate = new Date(data.updated_at).toLocaleDateString(
          "en-GB"
        );

        return (
          <tr key={data.id}>
            <th>{index + 1}</th>
            <td>{data.judul}</td>
            <td>{data.deskripsi}</td>
            <td>{data.alamat_url}</td>
            <td>{formattedDate}</td>
            <td>Ahmad Latif</td>
            <th className="flex">
              <Link href={`/admin/menuSettings/content/editContent/${data.id}`}>
                <CiEdit size={20} className="text-blue-900" />
              </Link>
              <DeleteBtn contentId={data.id} />
            </th>
          </tr>
        );
      })}
    </>
  );
};
