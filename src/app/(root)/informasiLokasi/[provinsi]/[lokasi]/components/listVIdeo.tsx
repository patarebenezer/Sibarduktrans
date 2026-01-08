// ListVideo.tsx (Server Component)

import { getVideoLokasi } from '@/app/(root)/informasiLokasi/[provinsi]/[lokasi]/action/getLokasi';
import ListVideoCarousel from '@/app/(root)/informasiLokasi/[provinsi]/[lokasi]/components/listVideoCarousel';
import { Files } from '@/types/files';
import React from 'react';

interface Props {
  lokasiId: number;
}

export default async function ListVideo({ lokasiId }: Props) {
  try {
    const response = await getVideoLokasi(lokasiId);

    if (response.status === 200 && response.data) {
      // Pass the fetched data to the client component
      return <ListVideoCarousel lokasiList={response.data as Files[]} />;
    } else {
      return <div>Data video tidak tersedia.</div>;
    }
  } catch (error) {
    return <div>Gagal mengambil video: {(error as Error).message}</div>;
  }
}
