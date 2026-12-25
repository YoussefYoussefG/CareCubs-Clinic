import Link from "next/link";
import LogoMark from "@/components/LogoMark";

export default function ForbiddenPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50/40 to-slate-100 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl border border-slate-100 p-8 text-center">
        <div className="flex justify-center mb-6">
          <LogoMark size="md" variant="color" showText />
        </div>
        <p className="text-sm font-semibold uppercase tracking-widest text-teal-600 mb-2">
          403 Forbidden
        </p>
        <h1 className="text-2xl font-bold text-slate-900 mb-3">
          Access Denied
        </h1>
        <p className="text-slate-600 text-sm mb-8">
          You don&apos;t have permission to view this portal. Please sign in with an authorized account.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="px-5 py-2.5 rounded-lg border border-slate-200 text-slate-700 font-medium hover:bg-slate-50 transition-colors"
          >
            Go Home
          </Link>
          <Link
            href="/Login"
            className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 text-white font-medium shadow-md transition-all"
          >
            Sign In
          </Link>
        </div>
      </div>
    </main>
  );
}
