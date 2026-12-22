import Image from 'next/image'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase-server'
export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/auth/sign-in')
  } const { data: profile } = await supabase
    .from('profiles')
    .select('full_name, email')
    .eq('user_id', user.id)
    .maybeSingle()
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="flex min-h-screen">

        {/* Sidebar */}
        <aside className="hidden w-64 flex-col border-r border-slate-200 bg-white p-6 md:flex">
          <div className="mb-12 flex items-center gap-3">
            <Image
              src="/777972A6-C0A4-4FB5-9CCC-D0FFD4CDA612.png"
              alt="Epixs"
              width={42}
              height={42}
              priority
            />
            <div>
              <h1 className="text-xl font-bold">Epixs</h1>
              <p className="text-xs text-slate-500">See • Analyse • Discover</p>
            </div>
          </div>

          <nav className="space-y-2 text-sm">
            <a href="#overview" className="block rounded-xl bg-blue-50 px-4 py-3 font-semibold text-blue-700">
              Overview
            </a>
            <a href="#analysis" className="block rounded-xl px-4 py-3 text-slate-600 hover:bg-slate-100">
              New analysis
            </a>
            <a href="#history" className="block rounded-xl px-4 py-3 text-slate-600 hover:bg-slate-100">
              Analysis history
            </a>
            <a href="#account" className="block rounded-xl px-4 py-3 text-slate-600 hover:bg-slate-100">
              My account
            </a>
          </nav>

          <div className="mt-auto rounded-xl bg-slate-50 p-4">
            <p className="text-sm font-semibold">Need assistance?</p>
            <p className="mt-1 text-xs text-slate-500">
              Contact the Epixs support team.
            </p>
            <a href="mailto:epixs.support@gmail.com" className="mt-3 block text-xs font-semibold text-blue-700">
              Contact support
            </a>
          </div>
        </aside>

        {/* Main content */}
        <section className="min-w-0 flex-1">
          <header className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4 md:px-10">
            <div className="flex items-center gap-3 md:hidden">
              <Image
                src="/777972A6-C0A4-4FB5-9CCC-D0FFD4CDA612.png"
                alt="Epixs"
                width={36}
                height={36}
              />
              <span className="font-bold">Epixs</span>
            </div>
            <p className="hidden text-sm text-slate-500 md:block">
              Your AI analysis workspace
            </p>
            <span className="rounded-full bg-blue-50 px-3 py-2 text-xs font-medium text-blue-700">
              Free plan
            </span>
          </header>

          <div id="overview" className="mx-auto max-w-6xl p-5 md:p-10">
            <div className="mb-8">
              <p className="mb-2 text-sm font-medium text-blue-700">
                SEE • ANALYSE • DISCOVER
              </p>
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
                Welcome to Epixs.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-500">
                Your intelligent workspace for recognising, analysing and
                understanding files, documents and images.
              </p>
            </div>

            {/* Usage and plan */}
            <div className="mb-8 grid gap-5 md:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <p className="text-sm text-slate-500">Your current plan</p>
                <h3 className="mt-2 text-2xl font-bold">Free</h3>
                <p className="mt-2 text-sm text-slate-500">
                  Includes 5 analyses. Account and usage tracking will be
                  connected in the next development phase.
                </p>
              </div>

              <div className="rounded-2xl bg-blue-700 p-6 text-white">
                <p className="text-sm text-blue-100">Discover more with Epixs</p>
                <h3 className="mt-2 text-2xl font-bold">Your files. Understood.</h3>
                <p className="mt-2 text-sm text-blue-100">
                  Turn uploaded information into useful insights.
                </p>
              </div>
            </div>

            {/* Analysis */}
            <div id="analysis" className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 md:p-8">
              <h3 className="text-xl font-bold">Start a new analysis</h3>
              <p className="mt-2 text-sm text-slate-500">
                Ready to discover what's inside your files?
              </p>

              <div className="mt-6 rounded-xl border-2 border-dashed border-blue-200 bg-blue-50/50 p-8 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-2xl text-blue-700">
                  ↑
                </div>
                <h4 className="mt-4 font-semibold">Upload and analyse</h4>
                <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
                  Your independent Epixs upload experience is being built.
                  The existing AI workspace remains available in the meantime.
                </p>
                <Link
                  href="/"
                  className="mt-5 inline-flex rounded-xl bg-blue-700 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-800"
                >
                  Open current AI workspace
                </Link>
                <p className="mt-3 text-xs text-slate-400">
                  Temporary connection to the existing AI prototype
                </p>
              </div>
            </div>

            {/* History */}
            <div id="history" className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8">
              <h3 className="text-lg font-bold">Recent analyses</h3>
              <div className="py-10 text-center">
                <p className="font-medium text-slate-600">
                  Your analysis history will appear here.
                </p>
                <p className="mt-2 text-sm text-slate-400">
                  Previous analyses will be saved to your account once
                  customer accounts are integrated.
                </p>
              </div>
            </div>

            <section id="account" className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="text-xl font-bold">My account</h3>
              <div className="mt-4 space-y-2 text-sm text-slate-600">
                <p>
                  <span className="font-semibold">Name: </span>
                  {profile?.full_name || 'Name not provided'}
                </p>
                <p>
                  <span className="font-semibold">Email: </span>
                  {profile?.email || user.email}
                </p>
              </div>
            </section>

            <footer className="mt-8 text-center text-xs text-slate-400">
              © {new Date().getFullYear()} Epixs. See • Analyse • Discover.
            </footer>
          </div>
        </section>
      </div>
    </main>
  )
}
