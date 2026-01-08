"use client";
import Pagination from "@/components/Pagination";

interface PaginateAdminProps {
  page: number;
  limit: number;
  total: number;
}

const PaginateAdmin: React.FC<PaginateAdminProps> = ({
  page,
  limit,
  total,
}) => {
  return (
    <>
      <hr />
      <div className="flex justify-between mt-2">
        <div className=" flex">
          <a className="py-2 mr-2">Show rows per page</a>
          <select
            className="select select-bordered"
            value={limit}
            onChange={(event) => {
              window.location.href = `?page=${page}&limit=${event.target.value}`;
            }}
          >
            <option>5</option>
            <option>10</option>
            <option>25</option>
            <option>50</option>
          </select>
        </div>
        <Pagination
          currentPage={page}
          totalItems={total}
          itemsPerPage={limit}
          onPageChange={(newPage) => {
            window.location.href = `?page=${newPage}&limit=${limit}`;
          }}
        />
      </div>
    </>
  );
};

export default PaginateAdmin;
