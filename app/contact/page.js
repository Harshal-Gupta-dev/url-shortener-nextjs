"use client"
import React from 'react'

const Contact = () => {
  return (
    <main className="relative min-h-[calc(100vh-69px)] overflow-hidden bg-slate-950 text-slate-200">

      {/* Background Radial Glow */}
      <div className="absolute top-0 left-1/2 -z-10 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-violet-500/5 blur-[100px]" />

      <section className="mx-auto max-w-5xl px-6 pt-16 pb-12 sm:px-8 sm:pt-24">
        <div className="text-center">
          <h1 className="bg-gradient-to-b from-white to-slate-400 bg-clip-text text-3xl font-black tracking-tight text-transparent sm:text-5xl">
            Get in Touch
          </h1>
          <p className="mx-auto mt-4 max-w-md text-sm text-slate-400">
            Have questions about dynamic routing aliases or API scale limitations? Drop a message below.
          </p>
        </div>

        {/* Dual Column Layout */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-5">

          {/* Left Column: Direct Info */}
          <div className="space-y-6 lg:col-span-2">
            <div className="rounded-2xl border border-slate-900 bg-slate-900/20 p-6 backdrop-blur-sm">
              <h3 className="text-base font-semibold text-white">Developer Support</h3>
              <p className="mt-2 text-sm text-slate-400">
                For architectural feedback or repository collaboration queries.
              </p>
              <div className="mt-4 text-sm font-medium text-violet-400">
                harshalgp8081@gmail.com
              </div>
            </div>

            <div className="rounded-2xl border border-slate-900 bg-slate-900/20 p-6 backdrop-blur-sm">
              <h3 className="text-base font-semibold text-white">Project Infrastructure</h3>
              <p className="mt-2 text-sm text-slate-400">
                Built with a high-performance Next.js application core running on a standard Node platform layout.
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Form Panel */}
          <div className="rounded-2xl border border-slate-900 bg-slate-900/40 p-6 backdrop-blur-sm lg:col-span-3">
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className="mt-1.5 w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-600 outline-none transition-all duration-200 focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="john@example.com"
                  className="mt-1.5 w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-600 outline-none transition-all duration-200 focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Message
                </label>
                <textarea
                  rows={4}
                  placeholder="Your message details..."
                  className="mt-1.5 w-full resize-none rounded-xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-600 outline-none transition-all duration-200 focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/10 transition-all duration-200 hover:from-violet-500 hover:to-indigo-500 active:scale-[0.98]"
              >
                Send Message
              </button>
            </form>
          </div>

        </div>
      </section>

    </main>
  )
}

export default Contact