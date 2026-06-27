"use client"
import React from 'react'
import Link from 'next/link'

const Home = () => {
  return (
    <main className="relative min-h-[calc(100vh-69px)] overflow-hidden bg-slate-950 text-slate-200">

      {/* Background Subtle Gradient Glow */}
      <div className="absolute top-0 left-1/2 -z-10 h-[600px] w-[1000px] -translate-x-1/2 rounded-full bg-indigo-500/10 blur-[120px]" />

      {/* Hero Section */}
      <section className="mx-auto max-w-5xl px-6 pt-20 pb-16 text-center sm:px-8 sm:pt-32">
        <h1 className="bg-gradient-to-b from-white via-slate-200 to-slate-500 bg-clip-text text-4xl font-black tracking-tight text-transparent sm:text-6xl">
          Shorten Your Links.<br />
          <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
            Optimize Your Reach.
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-base text-slate-400 sm:text-lg">
          BitLinks is a fast, performance-driven URL shortener built for developers and creators. Generate clean analytics-ready paths in a single click.
        </p>

        <div className="mt-10 flex items-center justify-center gap-4">
          <Link
            href="/generate"
            className="group flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-indigo-500/20 transition-all duration-200 hover:from-violet-500 hover:to-indigo-500 hover:shadow-indigo-500/30 active:scale-95"
          >
            Get Started Free
            <svg
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>

          <Link
            href="/about"
            className="rounded-xl border border-slate-800 bg-slate-900/50 px-6 py-3.5 text-sm font-semibold text-slate-300 backdrop-blur-sm transition-all duration-200 hover:bg-slate-900 hover:text-white"
          >
            Learn More
          </Link>
        </div>
      </section>

      {/* Mini Feature Showcase Matrix */}
      <section className="mx-auto max-w-7xl px-6 py-12 sm:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">

          {/* Card 1 */}
          <div className="rounded-2xl border border-slate-900 bg-slate-900/20 p-6 backdrop-blur-sm transition-colors duration-200 hover:border-slate-800/80">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-500/10 text-violet-400">
              ⚡
            </div>
            <h3 className="mt-4 text-base font-semibold text-white">Instant Generation</h3>
            <p className="mt-2 text-sm text-slate-400">
              No bloating registration gates. Input your target routing path and receive a hashed payload immediately.
            </p>
          </div>

          {/* Card 2 */}
          <div className="rounded-2xl border border-slate-900 bg-slate-900/20 p-6 backdrop-blur-sm transition-colors duration-200 hover:border-slate-800/80">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-400">
              🛠️
            </div>
            <h3 className="mt-4 text-base font-semibold text-white">Next.js Routing</h3>
            <p className="mt-2 text-sm text-slate-400">
              Leverages high-speed asynchronous middleware processing pipelines to ensure low-latency redirection loops.
            </p>
          </div>

          {/* Card 3 */}
          <div className="rounded-2xl border border-slate-900 bg-slate-900/20 p-6 backdrop-blur-sm transition-colors duration-200 hover:border-slate-800/80">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400">
              📱
            </div>
            <h3 className="mt-4 text-base font-semibold text-white">Fluid Design</h3>
            <p className="mt-2 text-sm text-slate-400">
              Fully optimized for desktop monitors, tablet layouts, and small mobile viewport breakpoints natively.
            </p>
          </div>

        </div>
      </section>

    </main>
  )
}

export default Home