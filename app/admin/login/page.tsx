import Image from "next/image";
import { loginAction } from "../actions";

type LoginPageProps = {
  searchParams?: Promise<{
    error?: string;
  }>;
};

export default async function AdminLoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;
  const hasError = params?.error === "1";

  return (
    <main className="min-h-screen bg-limia-light px-4 py-16 text-limia-dark">
      <div className="mx-auto max-w-md rounded-4xl bg-white p-8 shadow-[0_24px_80px_rgba(63,64,63,0.12)]">
        <Image
          src="/renkliseffaf.png"
          alt="Limia Dijital"
          width={220}
          height={64}
          priority
          style={{ height: "auto" }}
          className="h-auto w-[min(100%,220px)]"
        />
        <h1 className="mt-4 text-3xl font-bold">Yönetici Girişi</h1>
        <p className="mt-3 text-sm leading-6 text-limia-dark/60">
          İçerikleri düzenlemek için admin bilgileriyle giriş yapın.
        </p>

        {hasError ? (
          <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-bold text-red-700">
            Kullanıcı adı veya şifre hatalı.
          </div>
        ) : null}

        <form action={loginAction} className="mt-8 grid gap-5">
          <label className="grid gap-2 text-sm font-bold">
            Kullanıcı Adı
            <input
              name="username"
              type="text"
              autoComplete="username"
              required
              className="rounded-2xl border border-limia-dark/10 px-4 py-3 font-normal outline-none transition-all duration-300 focus:border-primary"
            />
          </label>
          <label className="grid gap-2 text-sm font-bold">
            Şifre
            <input
              name="password"
              type="password"
              autoComplete="current-password"
              required
              className="rounded-2xl border border-limia-dark/10 px-4 py-3 font-normal outline-none transition-all duration-300 focus:border-primary"
            />
          </label>
          <button
            type="submit"
            className="rounded-full bg-primary px-6 py-4 text-sm font-bold uppercase tracking-[0.18em] text-white shadow-soft-orange transition-all duration-300 hover:-translate-y-1 hover:bg-limia-dark"
          >
            Giriş Yap
          </button>
        </form>
      </div>
    </main>
  );
}
