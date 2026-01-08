import Hero from "@/app/(root)/informasiLokasi/[provinsi]/components/hero";
import ListLokasi from "@/app/(root)/informasiLokasi/[provinsi]/components/listLokasi";

interface SearchProps {
  page?: string;
  limit?: string;
}

type Params = {
  provinsi: string;
};

type DetailProvinsiProps = {
  params: Params;
  searchParams: SearchProps;
};

export default function DetailProvinsi({
  params,
  searchParams,
}: DetailProvinsiProps) {

  const parsedProvinsiId = Number(params.provinsi);
  return (
    <>
      <Hero
        provinsiId={parsedProvinsiId}
      />
      <ListLokasi
        provinsiId={parsedProvinsiId}
        searchParams={{
          page: searchParams.page ?? "1",
          limit: searchParams.limit ?? "10",
        }}
      />
    </>
  );
}
