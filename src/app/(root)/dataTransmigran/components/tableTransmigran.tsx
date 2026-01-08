import React from 'react'

function TableTransmigran() {
  return (
    <div className='py-20 px-5 lg:px-28'>
      <table className='table table-zebra'>
        <thead className='bg-blue-900 text-white text-center'>
          <tr>
            <th className='w- md:w-14 lg:w-14 rounded-tl-xl'>No</th>
            <th>Provinsi</th>
            <th className='w-0 md:w-96 lg:w-96 rounded-tr-xl'>Jumlah Transmigran</th>
          </tr>
        </thead>
        <tbody className='text-center'>
          <tr>
            <td>1</td>
            <td>Aceh</td>
            <td>1451</td>
          </tr>
          <tr>
            <td>1</td>
            <td>Aceh</td>
            <td>1451</td>
          </tr>
          <tr>
            <td>1</td>
            <td>Aceh</td>
            <td>1451</td>
          </tr>
          <tr>
            <td>1</td>
            <td>Aceh</td>
            <td>1451</td>
          </tr>
          <tr>
            <td>1</td>
            <td>Aceh</td>
            <td>1451</td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}

export default TableTransmigran