"use client";

import { SubmitEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { apiFetch } from "@/lib/api";
import { saveAuth } from "@/lib/auth";
import type { AuthResponse } from "@/lib/types";

export default function LoginPage(){
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>){
        event.preventDefault();
        setError("");
        setLoading(true);

        try {
            const data = await apiFetch<AuthResponse>("/api/auth/login", {
                method: "POST",
                auth: false,
                body: JSON.stringify({ email, password }),
            });

            saveAuth(data.token, data.name, data.email);
            router.push("/dashboard");

        } catch(err) {
            setError(err instanceof Error? err.message : "Falha ao fazer login.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <main>
            <form className="card auth-card" onSubmit={handleSubmit}>
                <h1>Entrar</h1>
                <p className="muted">Use seu email e senha para acessar o dashboard.</p>

                <label>
                    Email
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="seu@email.com"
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
                    />
                </label>

                {error && <p className="error-message">{error}</p>}

                <button className="button primary full-width" type="submit" disabled={loading}>
                    {loading ? "Entrando..." : "Entrar"}
                </button>

                <p className="muted centered-text">
                    Ainda não tem conta? <Link href="/register">Cadastre-se</Link>
                </p>
            </form>
        </main>
    );
}