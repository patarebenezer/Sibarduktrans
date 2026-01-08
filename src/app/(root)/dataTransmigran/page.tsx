import ChartKelompok from '@/app/(root)/dataTransmigran/components/chartKelompok'
import ChartPeriode from '@/app/(root)/dataTransmigran/components/chartPeriode'
import ChartProvinsiAsal from '@/app/(root)/dataTransmigran/components/chartProvinsiAsal'
import ChartProvinsiTujuan from '@/app/(root)/dataTransmigran/components/chartProvinsiTujuan'
import Hero from '@/app/(root)/dataTransmigran/components/hero'
import TableTransmigran from '@/app/(root)/dataTransmigran/components/tableTransmigran'
import React from 'react'

function dataTransmigran() {
  return (
    <>
      <Hero />
      <TableTransmigran />
      <ChartPeriode />
      <ChartProvinsiAsal />
      <ChartProvinsiTujuan />
      <ChartKelompok />
    </>
  )
}

export default dataTransmigran