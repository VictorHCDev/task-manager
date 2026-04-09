"use client";

import { SubmitEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { apiFetch } from "@/lib/api";
import { saveAuth } from "@/lib/auth";
import type { AuthResponse } from "@/lib/types";

export default function RegisterPage() {
    const router = useRouter();
    const [name, setName] = useState("");
    const [email, setEmail]=  useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        setError("");
        setLoading(true);

        try {
            const data = await apiFetch<AuthResponse>("/api/auth/register", {
                method: "POST",
                auth: false,
                body: JSON.stringify({ name, email, password })
            });

            saveAuth(data.token, data.name, data.email);
            router.push("/dashboard");
        } catch (err){
            setError(err instanceof Error ? err.message : "Falha ao cadastrar usuário.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="page-center">
            <form className="card auth-card" onSubmit={handleSubmit}>
                <h1>Criar Conta</h1>
                <p className="muted">Cadastre-se para começar a gerenciar suas tarefas</p>

                <label>
                    Nome
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Seu Nome"
                        required
                        minLength={2}
                    />
                </label>

                <label>
                    E-mail
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="voce@email.com"
                        required
                    />
                </label>

                <label>
                    Senha
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Mínimo de 6 caracteres"
                        required
                        minLength={6}
                    />
                </label>

                {error && <p className="error-message">{error}</p>}

                <button className="button primary full-width" type="submit" disabled={loading}>
                    {loading ? "Criando conta..." : "Cadastrar"}
                </button>

                <p className="muted centered-text">
                    Já tem conta? <Link href="/login">Entrar</Link>
                </p>
            </form>
        </main>
    );
}