"use client"
import React from 'react'
import Link from 'next/link'

const Navbar = () => {
    return (
        <nav className="sticky top-0 z-50 w-full border-b border-slate-800 bg-slate-950/80 backdrop-blur-md text-slate-200">
            <div className="mx-auto flex max-w-7xl items-center justify-between p-4 px-6 sm:px-8">
                
                {/* Logo Section */}
                <Link href="/" className="group flex items-center gap-1.5 transition-transform duration-200 active:scale-95">
                    <span className="bg-gradient-to-r from-violet-400 to-indigo-500 bg-clip-text text-2xl font-black tracking-tight text-transparent group-hover:opacity-90">
                        Bit<span className="text-violet-500 font-extrabold">Links</span>
                    </span>
                    {/* Visual accent dot */}
                    <span className="h-2 w-2 rounded-full bg-violet-500 animate-pulse"></span>
                </Link>

                {/* Navigation Links */}
                <ul className="flex items-center gap-1 text-sm font-medium sm:gap-2">
                    <li>
                        <Link href="/" className="rounded-md px-3 py-2 transition-all duration-200 hover:bg-slate-900 hover:text-violet-400">
                            Home
                        </Link>
                    </li>
                    <li>
                        <Link href="/about" className="rounded-md px-3 py-2 transition-all duration-200 hover:bg-slate-900 hover:text-violet-400">
                            About
                        </Link>
                    </li>
                    <li>
                        <Link href="/contact" className="rounded-md px-3 py-2 transition-all duration-200 hover:bg-slate-900 hover:text-violet-400">
                            Contact
                        </Link>
                    </li>
                    <li className="ml-2">
                        {/* Call to Action Primary Button */}
                        <Link href="/generate" className="rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-indigo-500/10 transition-all duration-200 hover:from-violet-500 hover:to-indigo-500 hover:shadow-indigo-500/20 active:scale-95">
                            Generate
                        </Link>
                    </li>
                </ul>

            </div>
        </nav>
    )
}

export default Navbar