import { getNotes } from "@/app/note/actions/list";
import { Note } from "@/types/note";

export default async function ListNote() {
  try {
    const notes = await getNotes();

    if (notes.status === 200) {
      return <ListNoteComponent notes={notes.data ?? []} />;
    } else {
      return (
        <div>
          <div>Failed to fetch notes (not in the catch block)</div>
          <div>Error: {notes.message}</div>
        </div>
      );
    }
  } catch (error) {
    console.error(error);

    return (
      <div>
        <div>Failed to fetch notes (in the catch block)</div>
        <div>Error: {String(error)}</div>
      </div>
    );
  }
}

const ListNoteComponent = ({ notes }: { notes: Note[] }) => {
  return (
    <table className="table">
      <thead>
        <tr>
          <th>No</th>
          <th>Content</th>
          <th>Created At</th>
          <th>Updated At</th>
        </tr>
      </thead>
      <tbody>
        {notes.map((post, index) => (
          <tr key={post.id}>
            <td>{index + 1}</td>
            <td>{post.content}</td>
            <td>{post.created_at}</td>
            <td>{post.updated_at}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};
