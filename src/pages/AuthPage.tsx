import { useState } from "react";
import LoginForm from "../components/LoginForm";
import RegisterForm from "../components/RegisterForm";

export default function AuthPage() {
  const [mode, setMode] = useState<"login" | "register">("login");

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 space-y-6">
          <div className="space-y-2 text-center">
            <h1 className="text-2xl font-semibold text-slate-900">
              Library Portal
            </h1>
            <p className="text-sm text-slate-500">
              {mode === "login"
                ? "Sign in to manage your books"
                : "Create an account to get started"}
            </p>
          </div>

          <div className="flex gap-2 bg-slate-100 p-1 rounded-lg">
            <button
              onClick={() => setMode("login")}
              className={`w-1/2 rounded-md px-3 py-2 text-sm font-semibold transition ${
                mode === "login"
                  ? "bg-white shadow-sm text-slate-900"
                  : "text-slate-600 hover:text-slate-800"
              }`}
            >
              Login
            </button>
            <button
              onClick={() => setMode("register")}
              className={`w-1/2 rounded-md px-3 py-2 text-sm font-semibold transition ${
                mode === "register"
                  ? "bg-white shadow-sm text-slate-900"
                  : "text-slate-600 hover:text-slate-800"
              }`}
            >
              Register
            </button>
          </div>

          <div className="pt-2">
            {mode === "login" ? (
              <LoginForm />
            ) : (
              <RegisterForm onRegistered={() => setMode("login")} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
