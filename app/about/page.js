import React from 'react'
import Link from 'next/link'

const About = () => {
  return (
    <main className="relative min-h-[calc(100vh-69px)] overflow-hidden bg-slate-950 text-slate-200">
      
      {/* Background Radial Glow */}
      <div className="absolute top-0 left-1/2 -z-10 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-indigo-500/5 blur-[100px]" />

      <section className="mx-auto max-w-4xl px-6 pt-16 pb-12 sm:px-8 sm:pt-24">
        
        {/* Header Block */}
        <div className="text-center">
          <h1 className="bg-gradient-to-b from-white to-slate-400 bg-clip-text text-3xl font-black tracking-tight text-transparent sm:text-5xl">
            About BitLinks
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-400">
            A high-performance URL shortener and routing management tool designed to provide clean link aliasing without tracking bloat.
          </p>
        </div>

        <hr className="my-12 border-slate-900" />

        {/* Content Section */}
        <div className="space-y-12">
          
          {/* Mission Segment */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <h2 className="text-lg font-bold text-white md:col-span-1">The Project Goal</h2>
            <div className="text-sm leading-relaxed text-slate-400 md:col-span-2">
              BitLinks was engineered to simplify link optimization while maintaining absolute developer transparency. By eliminating heavy commercial tracking scripts, the platform prioritizes low-latency server-side redirection loops, ensuring data packages travel smoothly between clients and target destinations.
            </div>
          </div>

          {/* Technical Architecture Segment */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <h2 className="text-lg font-bold text-white md:col-span-1">Engineering Stack</h2>
            <div className="space-y-4 text-sm text-slate-400 md:col-span-2">
              <p>
                Built on top of the modern <span className="text-violet-400 font-semibold">Next.js App Router</span> architecture, BitLinks takes advantage of hybrid component structures to split work efficiently between client layouts and asynchronous server route pipelines.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="rounded-xl border border-slate-900 bg-slate-900/30 p-4">
                  <h4 className="font-semibold text-white text-xs uppercase tracking-wider">Frontend Engine</h4>
                  <p className="mt-1 text-xs">React, Tailwind CSS, structural custom hooks for instant application layout responsiveness.</p>
                </div>
                <div className="rounded-xl border border-slate-900 bg-slate-900/30 p-4">
                  <h4 className="font-semibold text-white text-xs uppercase tracking-wider">Backend Handling</h4>
                  <p className="mt-1 text-xs">Asynchronous state parameters, customizable routing slugs, and secure API data formatting pipelines.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action Banner */}
          <div className="rounded-2xl border border-slate-900 bg-gradient-to-r from-violet-950/20 to-indigo-950/20 p-8 text-center backdrop-blur-sm">
            <h3 className="text-lg font-bold text-white">Ready to create an optimized link?</h3>
            <p className="mx-auto mt-2 max-w-md text-xs text-slate-400">
              Jump directly into the live workspace environment and generate custom routing paths instantly.
            </p>
            <div className="mt-6">
              <Link 
                href="/generate"
                className="rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-2.5 text-xs font-semibold text-white shadow-md shadow-indigo-500/10 transition-all duration-200 hover:from-violet-500 hover:to-indigo-500 active:scale-95"
              >
                Go to Generator workspace
              </Link>
            </div>
          </div>

        </div>

      </section>

    </main>
  )
}

export default About