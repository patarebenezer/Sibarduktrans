"use client";

import { create } from "../actions/create";

export default function AddNote() {
  const handleSubmit = async (formData: FormData) => {
    try {
      const response = await create(formData);
      console.log(response);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <form action={handleSubmit}>
      <div className="flex items-center gap-4">
        <input
          name="content"
          type="text"
          className="input input-bordered w-full"
          placeholder="Masukan catatan disini..."
        />
        <button className="btn btn-primary">Add</button>
      </div>
    </form>
  );
}
