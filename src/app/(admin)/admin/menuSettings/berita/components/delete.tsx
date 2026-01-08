"use client";

import { DeleteBeritaFunction } from '@/app/(admin)/admin/menuSettings/berita/action/delete';
import React, {useState} from 'react'
import { RiDeleteBin5Line, RiDeleteBinFill } from "react-icons/ri";
import { toast } from 'react-toastify';

interface DeleteBtnProps {
  beritaId: number;
}

function DeleteBerita({ beritaId }: DeleteBtnProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const handleCancelDelete = () => {
    closeModal();
  };

  const handleConfirmDelete = async () => {
    try {
      await DeleteBeritaFunction(beritaId);
      closeModal();
      toast.success("News article deleted successfully");
    } catch (error) {
      toast.error("Failed to delete news article:" + error);
    }
  };

  return (
    <>
      <button className="ms-4" onClick={openModal}>
        <RiDeleteBin5Line size={20} className="text-red-900" />
      </button>

      {/* Modal */}
      <dialog open={isModalOpen} id="my_modal_5" className="modal modal-bottom sm:modal-middle open">
        <div className="modal-box">
          <div className="flex flex-col items-center">
            <p className="py-4 px-5 bg-red-100 rounded-lg">
              <RiDeleteBinFill className="text-red-500" size={50} />
            </p>
            <h3 className="font-bold mt-4 text-lg">Anda yakin ingin menghapus Data ini?</h3>
            <p className="mt-2 text-center text-sm font-light">Tindakan ini tidak dapat dibatalkan. Data yang dihapus akan hilang secara permanen.</p>
          </div>
          <div className="modal-action flex justify-center items-center">
            <button className="btn btn-outline" onClick={handleCancelDelete}>Batalkan</button>
            <button className="btn bg-red-500 text-white hover:bg-red-400" onClick={handleConfirmDelete}>
              Iya, Hapus
            </button>
          </div>
        </div>
      </dialog>
    </>
  )
}

export default DeleteBerita