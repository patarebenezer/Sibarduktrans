import EmbedPdf from '@/app/(root)/tataCaraBertransmigrasi/components/embedPdf'
import Hero from '@/app/(root)/tataCaraBertransmigrasi/components/hero'
import ListFoto from '@/app/(root)/tataCaraBertransmigrasi/components/listFoto'
import ListVideo from '@/app/(root)/tataCaraBertransmigrasi/components/listVideo'
import TataCara from '@/app/(root)/tataCaraBertransmigrasi/components/tataCara'
import React from 'react'

function tataCaraBertransmigrasi
() {
  return (
    <>
      <Hero />
      <ListVideo />
      <ListFoto/>
      <EmbedPdf />
      <TataCara />
    </>
  )
}

export default tataCaraBertransmigrasi
