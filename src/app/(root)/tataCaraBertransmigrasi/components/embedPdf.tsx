import React from 'react'

function EmbedPdf() {
  return (
    <div className="px-5 lg:px-20">
      <iframe
        src={`/api/getFile?path=${encodeURIComponent(
          "pdfExample/blankPDF.pdf"
        )}`}
        width="100%"
        height="700px"
      ></iframe>
    </div>
  )
}

export default EmbedPdf