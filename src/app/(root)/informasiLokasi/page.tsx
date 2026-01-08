import Hero from '@/app/(root)/informasiLokasi/components/hero';
import ListProvinsi from '@/app/(root)/informasiLokasi/components/listProvinsi';
import React from 'react';

interface ProvinsiProps {
  page: string;
  limit: string;
}

function infromasiLokasi({ searchParams }: { searchParams: ProvinsiProps }) {
  return (
    <>
      <Hero />
      <ListProvinsi   
      searchParams={{
        page: searchParams.page ?? 1,
        limit: searchParams.limit ?? 10,
      }} />
    </>
  );
}

export default infromasiLokasi;
