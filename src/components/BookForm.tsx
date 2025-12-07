import { useState } from "react";
import { addBook } from "../services/api";

interface BookFormProps {
  onBookAdded?: () => void;
}

export default function BookForm({ onBookAdded }: BookFormProps) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addBook(title, author, description);
      alert("Book added successfully!");
      setTitle("");
      setAuthor("");
      setDescription("");
  
      if (onBookAdded) onBookAdded();
    } catch (error) {
      alert(error instanceof Error ? error.message : "Failed to add book");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 bg-white p-6 rounded-xl shadow-sm border border-slate-200"
    >
      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-700">Title</label>
        <input
          type="text"
          placeholder="Book title"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 focus:border-slate-500 focus:ring-2 focus:ring-slate-100 outline-none"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-700">Author</label>
        <input
          type="text"
          placeholder="Author name"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 focus:border-slate-500 focus:ring-2 focus:ring-slate-100 outline-none"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-700">
          Description
        </label>
        <textarea
          placeholder="Short description"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 focus:border-slate-500 focus:ring-2 focus:ring-slate-100 outline-none"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
        />
      </div>

      <button
        type="submit"
        className="inline-flex items-center justify-center w-full rounded-lg bg-slate-900 text-white px-4 py-2.5 text-sm font-semibold shadow-sm transition hover:bg-slate-800"
      >
        Add Book
      </button>
    </form>
  );
}
