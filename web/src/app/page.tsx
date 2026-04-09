import Link from "next/link";

export default function HomePage() {
  return (
    <main className="page-center">
        <section className="card hero-card">
            <span className="badge">Projeto Simples</span>
            <h1>Taskboard</h1>
            <p>
                Um gerenciador de tarefas simples para demonstrar fundamentos reais de frontend,
                backend, autenticação JWT, integração REST e persistência em PostgreSQL.
            </p>

            <div className="hero-actions">
                <Link className="button primary" href="/login">Entrar</Link>
                <Link className="button secondary" href="/register">Criar Conta</Link>
            </div>
        </section>
    </main>
  );
}
