// ListFoto.tsx (Server Component)

import { getFotoLokasi } from '@/app/(root)/informasiLokasi/[provinsi]/[lokasi]/action/getLokasi';
import ListFotoCarousel from '@/app/(root)/informasiLokasi/[provinsi]/[lokasi]/components/listFotoCarousel';
import { Files } from '@/types/files';
import React from 'react';

interface Props {
  lokasiId: number;
}

export default async function ListFoto({ lokasiId }: Props) {
  try {
    const response = await getFotoLokasi(lokasiId);

    if (response.status === 200 && response.data) {
      // Pass the fetched data to the client component
      return <ListFotoCarousel fotoList={response.data as Files[]} />;
    } else {
      return <div>Data tidak tersedia.</div>;
    }
  } catch (error) {
    return <div>Gagal mengambil foto: {(error as Error).message}</div>;
  }
}
