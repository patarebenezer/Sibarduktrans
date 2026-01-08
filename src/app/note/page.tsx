import AddNote from "./components/add";
import ListNote from "./components/list";

export const revalidate = 60;

export default function PageTest() {
  return (
    <div className="mx-auto w-[800px] my-[50px] rounded-md border ">
      <div className="text-xl font-bold p-4 border-b text-center">NOTE</div>
      <div className="p-4 space-y-4">
        <AddNote />
        <ListNote />
      </div>
    </div>
  );
}
