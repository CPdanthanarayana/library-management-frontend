import { useEffect, useState } from "react";
import { getBooks, deleteBook, updateBook } from "../services/api";
import BookForm from "../components/BookForm";

export default function BooksPage() {
  const [books, setBooks] = useState<any[]>([]);
  const [editingBook, setEditingBook] = useState<any | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  // Load books from backend
  const loadBooks = async () => {
    const data = await getBooks();
    setBooks(data);
  };

  useEffect(() => {
    loadBooks();
  }, []);

  // Delete handler
  const handleDelete = async (id: number) => {
    try {
      await deleteBook(id);
      setBooks(books.filter((b) => b.id !== id));
      alert("Book deleted successfully!");
    } catch (error) {
      alert(error instanceof Error ? error.message : "Failed to delete book");
    }
  };

  // Edit handler
  const handleEdit = (book: any) => {
    setEditingBook(book);
  };

  // Save updated book
  const handleUpdate = async () => {
    if (!editingBook) return;
    try {
      const updated = await updateBook(
        editingBook.id,
        editingBook.title,
        editingBook.author,
        editingBook.description
      );
      setBooks(books.map((b) => (b.id === updated.id ? updated : b)));
      setEditingBook(null); // close edit mode
      alert("Book updated successfully!");
    } catch (error) {
      alert(error instanceof Error ? error.message : "Failed to update book");
    }
  };

  // Logout handler
  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  // Filter books based on search query
  const filteredBooks = books.filter(
    (b) =>
      b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (b.description &&
        b.description.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-5xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-slate-900 mb-3">
            Add Book
          </h2>
          <button
            onClick={handleLogout}
            className="inline-flex items-center rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-slate-400 hover:text-slate-900 transition"
          >
            Logout
          </button>
        </div>
        <div>
          <BookForm onBookAdded={loadBooks} />
        </div>

        <div className="bg-white border border-slate-200 rounded-xl shadow-sm">
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
            <h2 className="text-xl font-semibold text-slate-900">Book List</h2>
            <span className="text-sm text-slate-500">
              {filteredBooks.length} items
            </span>
          </div>

          <div className="px-6 py-3 border-b border-slate-200">
            <input
              type="text"
              placeholder="Search by title, author, or description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 focus:border-slate-500 focus:ring-2 focus:ring-slate-100 outline-none"
            />
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full text-sm text-left text-slate-700">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-600">
                <tr>
                  <th className="px-6 py-3 border-b border-slate-200">Title</th>
                  <th className="px-6 py-3 border-b border-slate-200">
                    Author
                  </th>
                  <th className="px-6 py-3 border-b border-slate-200">
                    Description
                  </th>
                  <th className="px-6 py-3 border-b border-slate-200 text-right">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredBooks.map((b, idx) => (
                  <tr
                    key={b.id}
                    className={idx % 2 === 0 ? "bg-white" : "bg-slate-50"}
                  >
                    <td className="px-6 py-3 align-top border-b border-slate-100">
                      {b.title}
                    </td>
                    <td className="px-6 py-3 align-top border-b border-slate-100">
                      {b.author}
                    </td>
                    <td className="px-6 py-3 align-top border-b border-slate-100">
                      {b.description}
                    </td>
                    <td className="px-6 py-3 align-top border-b border-slate-100">
                      <div className="flex flex-col sm:flex-row gap-2 sm:justify-end">
                        <button
                          onClick={() => handleEdit(b)}
                          className="inline-flex items-center rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-slate-400 hover:text-slate-900 transition justify-center"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(b.id)}
                          className="inline-flex items-center rounded-lg bg-rose-500 px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-rose-600 justify-center"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {editingBook && (
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 space-y-3">
            <h3 className="text-lg font-semibold text-slate-900">Edit Book</h3>
            <input
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 focus:border-slate-500 focus:ring-2 focus:ring-slate-100 outline-none"
              value={editingBook.title}
              onChange={(e) =>
                setEditingBook({ ...editingBook, title: e.target.value })
              }
            />
            <input
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 focus:border-slate-500 focus:ring-2 focus:ring-slate-100 outline-none"
              value={editingBook.author}
              onChange={(e) =>
                setEditingBook({ ...editingBook, author: e.target.value })
              }
            />
            <textarea
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 focus:border-slate-500 focus:ring-2 focus:ring-slate-100 outline-none"
              value={editingBook.description}
              onChange={(e) =>
                setEditingBook({ ...editingBook, description: e.target.value })
              }
              rows={3}
            />
            <div className="flex justify-end gap-2 pt-1">
              <button
                onClick={() => setEditingBook(null)}
                className="inline-flex items-center rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-slate-400 hover:text-slate-900 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleUpdate}
                className="inline-flex items-center rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-slate-800"
              >
                Save
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
