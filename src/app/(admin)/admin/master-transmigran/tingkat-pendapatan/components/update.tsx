"use client";

import { update } from "@/app/(admin)/admin/master-transmigran/tingkat-pendapatan/actions/update";
import { useState } from "react";
import { Button, Input, Modal } from "react-daisyui";
import { CiEdit } from "react-icons/ci";
import { toast } from "react-toastify";

interface UpdateTingkatPendapatanProps {
 id: number;
 nama: string;
}

const UpdateTingkatPendapatan: React.FC<UpdateTingkatPendapatanProps> = ({
 id,
 nama,
}) => {
 const [item, setItem] = useState(nama);
 const [isOpen, setIsOpen] = useState(false);

 const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
  event.preventDefault();
  const formData = new FormData(event.target as HTMLFormElement);

  const response = await update(formData, id);

  if (response.status == 200) {
   toast.success(response.message);
   setIsOpen(false); // Close the modal
  } else {
   toast.error(response.message);
  }
 };

 return (
  <div>
   <CiEdit
    size={20}
    className='text-blue-900 mr-2 cursor-pointer'
    onClick={() => setIsOpen(true)}
   />

   {/* Modal */}
   <Modal open={isOpen}>
    <Modal.Body>
     <form onSubmit={handleSubmit}>
      <div
       className='btn btn-sm btn-circle btn-ghost absolute right-2 top-2'
       onClick={() => setIsOpen(false)}
      >
       ✕
      </div>
      <div>
       <label className='font-bold text-lg mb-4'>
        Nama <span className='text-red-600'>*</span>
       </label>
       {/* Input field */}
       <Input
        type='text'
        name='nama'
        placeholder='Masukkan nama tingkat pendapatan'
        className='input input-bordered w-full mb-2'
        value={item}
        onChange={(e) => setItem(e.target.value)}
        maxLength={30}
       />
       <p className='text-sm text-gray-500'>Maksimal 30 Karakter</p>
      </div>

      {/* Modal action buttons */}
      <div className='modal-action'>
       <Button
        type='button'
        onClick={() => setIsOpen(false)}
        className='btn-outline'
       >
        Batalkan
       </Button>
       <Button type='submit' className='bg-blue-900 text-white'>
        Update <span className='ml-2'>&rarr;</span>
       </Button>
      </div>
     </form>
    </Modal.Body>
   </Modal>
  </div>
 );
};

export default UpdateTingkatPendapatan;
