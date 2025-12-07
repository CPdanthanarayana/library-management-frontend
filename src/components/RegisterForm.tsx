import { useState } from "react";
import { register } from "../services/api";

interface RegisterFormProps {
  onRegistered?: () => void;
}

export default function RegisterForm({ onRegistered }: RegisterFormProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const result = await register(username, password);
      alert("Registration successful!");
      console.log(result);
      setUsername("");
      setPassword("");
      if (onRegistered) onRegistered();
    } catch (error) {
      alert(error instanceof Error ? error.message : "Registration failed");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-700">Username</label>
        <input
          type="text"
          placeholder="Choose a username"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 focus:border-slate-500 focus:ring-2 focus:ring-slate-100 outline-none"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-700">Password</label>
        <input
          type="password"
          placeholder="Create a password"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 focus:border-slate-500 focus:ring-2 focus:ring-slate-100 outline-none"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      <button
        type="submit"
        className="inline-flex items-center justify-center w-full rounded-lg bg-slate-900 text-white px-4 py-2.5 text-sm font-semibold shadow-sm transition hover:bg-slate-800"
      >
        Create account
      </button>
    </form>
  );
}
