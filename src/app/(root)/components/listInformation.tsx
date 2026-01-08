import Link from "next/link";
import { FaArrowRight, FaDownload, FaGlobeAmericas } from "react-icons/fa";
import { IoBookOutline, IoDocumentTextOutline } from "react-icons/io5";

const ListInformation = () => {
  return (
    <>
      <div className="bg-slate-50">
        <div className="mx-5 lg:mx-20 py-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 px-4 py-10 justify-center">
            <div className="flex-none card bg-white shadow-md border-2">
              <div className="card-body justify-between items-center text-center lg:items-start lg:text-left">
                <div className="w-14">
                  <div className="card-title h-14 bg-blue-900 items-center justify-center rounded-md mb-4">
                    <IoDocumentTextOutline className="text-white" />
                  </div>
                </div>
                  <h2 className="card-title">Berita Tentang Transmigrasi</h2>
                <div className="card-actions justify-start">
                  <Link
                    href="/berita"
                    className="btn btn-square btn-outline btn-primary"
                  >
                    <FaArrowRight />
                  </Link>
                </div>
              </div>
            </div>

            <div className="flex-none card bg-white shadow-md border-2">
              <div className="card-body justify-between items-center text-center lg:items-start lg:text-left">
                <div className="w-14">
                  <div className="card-title h-14 bg-blue-900 items-center justify-center rounded-md mb-4">
                    <FaGlobeAmericas className="text-white" />
                  </div>
                </div>
                  <h2 className="card-title">Kegiatan Transmigrasi</h2>
                <div className="card-actions justify-start">
                  <Link
                    href="/kegiatan"
                    className="btn btn-square btn-outline btn-primary"
                  >
                    <FaArrowRight />
                  </Link>
                </div>
              </div>
            </div>

            <div className="flex-none card bg-white shadow-md border-2">
              <div className="card-body justify-between items-center text-center lg:items-start lg:text-left">
                <div className="w-14">
                  <div className="card-title h-14 bg-blue-900 items-center justify-center rounded-md mb-4">
                    <FaDownload className="text-white" />
                  </div>
                </div>
                  <h2 className="card-title">Download</h2>
                <div className="card-actions justify-start">
                  <Link
                    href="/daftarBerkas"
                    className="btn btn-square btn-outline btn-primary"
                  >
                    <FaArrowRight />
                  </Link>
                </div>
              </div>
            </div>

            <div className="flex-none card bg-white shadow-md border-2">
              <div className="card-body justify-between items-center text-center lg:items-start lg:text-left">
                <div className="w-14">
                  <div className="card-title h-14 bg-blue-900 items-center justify-center rounded-md mb-4">
                    <IoBookOutline className="text-white" />
                  </div>
                </div>
                  <h2 className="card-title">FAQ</h2>
                <div className="card-actions justify-start">
                  <Link
                    href="/faq"
                    className="btn btn-square btn-outline btn-primary"
                  >
                    <FaArrowRight />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ListInformation;
