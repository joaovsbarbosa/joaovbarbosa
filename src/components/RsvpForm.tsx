"use client";

import { useState } from "react";

export default function RsvpForm() {
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) {
      setError("Digite seu nome");
      return;
    }
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/attendance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ guestName: name }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error ?? "Algo deu errado, tente novamente");
        setLoading(false);
        return;
      }

      setDone(true);
    } catch {
      setError("Não foi possível conectar. Tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  if (done) {
    return (
      <p className="mt-6 font-display text-2xl italic text-foreground">
        Prontinho, {name}! Te espero lá 🎉
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 flex w-full max-w-xs flex-col gap-4">
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        type="text"
        placeholder="Seu nome"
        className="rounded-xl border border-foreground/15 bg-card px-4 py-3 text-base text-foreground outline-none focus:border-accent"
      />

      {error && <p className="text-sm text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="inline-flex items-center justify-center rounded-full bg-accent px-8 py-3 text-sm font-semibold text-white shadow-sm transition-transform active:scale-95 disabled:opacity-60"
      >
        {loading ? "Enviando..." : "Confirmar presença"}
      </button>
    </form>
  );
}
