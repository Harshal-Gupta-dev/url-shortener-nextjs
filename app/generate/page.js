"use client"
import React, { useState } from 'react'
import Link from 'next/link';
import Image from 'next/image';
import copy from "../../public/copy.svg"
import { ToastContainer, toast } from 'react-toastify';


const Generate = () => {
    const [url, setUrl] = useState("");
    const [shorturl, setShorturl] = useState("")
    const [generated, setGenerated] = useState("")
    const [error, setError] = useState("")


    /**
     * * @name handleChange
     * @description fetching the url and showing to the user 
     */

    const handleChange = () => {

        if (url.length === 0 || shorturl.length === 0) {
            setError("Fields are required");
            return;
        }

        setError("")
        const myHeaders = new Headers();
        myHeaders.append("Content-Type", "application/json");

        const raw = JSON.stringify({
            "url": url,
            "shorturl": shorturl
        });

        const requestOptions = {
            method: "POST",
            headers: myHeaders,
            body: raw,
            redirect: "follow"
        };

        fetch("http://localhost:3000/api/generate", requestOptions)
            .then((response) => response.json())
            .then((result) => {
                alert(result.message);
                setUrl("")
                setShorturl("")
                if (result.error == true) {
                    setGenerated("")
                    return;
                }
                setGenerated(`${process.env.NEXT_PUBLIC_HOST}/${shorturl}`);

            })
            .catch((error) => console.error(error));
    }

    const handleCopy = (generated) => {
        navigator.clipboard.writeText(generated);

    }
    const notify = () => toast("Text Copied!", {
        theme: "dark",
        autoClose: 1000
    });


    return (
        <main className="relative min-h-[calc(100vh-69px)] overflow-hidden bg-slate-950 text-slate-200">
            
            {/* Background Subtle Gradient Glow */}
            <div className="absolute top-0 left-1/2 -z-10 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-violet-500/5 blur-[120px]" />

            <section className="mx-auto max-w-2xl px-6 pt-16 pb-12 sm:pt-24">
                
                {/* Header Section */}
                <div className="text-center mb-10">
                    <h1 className="bg-gradient-to-b from-white to-slate-400 bg-clip-text text-3xl font-black tracking-tight text-transparent sm:text-4xl">
                        Link Shortener Workspace
                    </h1>
                    <p className="mt-2 text-sm text-slate-400">
                        Create clean, short aliases for your destination URLs instantly.
                    </p>
                </div>

                {/* Primary Card Container */}
                <div className="rounded-2xl border border-slate-900 bg-slate-900/30 p-6 shadow-2xl backdrop-blur-sm sm:p-8">
                    <div className="flex flex-col gap-5">
                        
                        {/* Target URL Input */}
                        <div>
                            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                                Destination URL
                            </label>
                            <input 
                                type="text"
                                value={url}
                                className="w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-600 outline-none transition-all duration-200 focus:border-violet-500 focus:ring-1 focus:ring-violet-500" 
                                placeholder="Enter your url"
                                onChange={(e) => { setUrl(e.target.value) }}
                            />
                        </div>

                        {/* Custom Short Alias Input */}
                        <div>
                            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                                Custom Alias Path
                            </label>
                            <input 
                                type="text"
                                value={shorturl}
                                className="w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-white placeholder-slate-600 outline-none transition-all duration-200 focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
                                placeholder="Enter your Shorturl"
                                required
                                onChange={(e) => { setShorturl(e.target.value) }}
                            />
                        </div>

                        {/* Generation Action Button */}
                        <button
                            className="mt-2 w-full rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/10 transition-all duration-200 hover:from-violet-500 hover:to-indigo-500 active:scale-[0.99]" 
                            onClick={handleChange}
                        >
                            Generate
                        </button>

                        {/* Inline Error Output */}
                        {error && (
                            <p className="text-center text-sm font-semibold text-red-400 animate-pulse mt-1">
                                {error}
                            </p>
                        )}

                        {/* Success Data Output Panel */}
                        {generated && (
                            <div className="mt-2 rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4 transition-all duration-300">
                                <span className="block text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2">
                                    Your short link is ready:
                                </span>
                                <code className="block w-full">
                                    <div className="flex items-center justify-between gap-3 bg-slate-950 rounded-lg p-3 border border-slate-900">
                                        <Link 
                                            target="_blank" 
                                            href={generated}
                                            className="font-mono text-xs text-slate-300 hover:text-violet-400 truncate hover:underline"
                                        >
                                            {generated}
                                        </Link>
                                        <Image
                                            src={copy}
                                            alt="My SVG Icon"
                                            className="w-5 h-5 cursor-pointer opacity-60 hover:opacity-100 transition-all duration-150 active:scale-95 hover:scale-105 shrink-0"
                                            onClick={() => {
                                                handleCopy(generated);
                                                notify();
                                            }}
                                        />
                                    </div>
                                </code>
                            </div>
                        )}
                    </div>
                </div>
            </section>
            <ToastContainer />
        </main>
    )
}

export default Generate