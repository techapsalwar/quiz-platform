import React, { useState, useRef, useEffect } from 'react';
import { Head, useForm, usePage } from '@inertiajs/react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

export default function Join({ initialCode = '' }) {
    const containerRef = useRef(null);
    const formRef = useRef(null);
    const { errors } = usePage().props;

    const { data, setData, post, processing } = useForm({
        code: initialCode,
    });

    useGSAP(() => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        tl.fromTo('.join-card',
            { opacity: 0, y: 50, scale: 0.95 },
            { opacity: 1, y: 0, scale: 1, duration: 0.6 }
        )
        .fromTo('.join-title',
            { opacity: 0, y: -20 },
            { opacity: 1, y: 0, duration: 0.4 },
            '-=0.3'
        )
        .fromTo('.code-input',
            { opacity: 0, x: -30 },
            { opacity: 1, x: 0, duration: 0.4 },
            '-=0.2'
        )
        .fromTo('.join-button',
            { opacity: 0, scale: 0.8 },
            { opacity: 1, scale: 1, duration: 0.3 },
            '-=0.1'
        );
    }, { scope: containerRef });

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/sessions/join');
    };

    // Auto-submit if we have an initial code
    useEffect(() => {
        if (initialCode && initialCode.length >= 6) {
            post('/sessions/join');
        }
    }, []);

    return (
        <>
            <Head title="Join Quiz" />

            <div ref={containerRef} className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 flex items-center justify-center p-4">
                {/* Animated background elements */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
                    <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-3xl"></div>
                </div>

                <div className="join-card relative bg-white/10 backdrop-blur-xl rounded-3xl p-8 md:p-12 w-full max-w-md border border-white/20 shadow-2xl">
                    {/* Logo/Icon */}
                    <div className="flex justify-center mb-6">
                        <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-xl">
                            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                            </svg>
                        </div>
                    </div>

                    <h1 className="join-title text-3xl md:text-4xl font-bold text-white text-center mb-2">
                        Join Quiz
                    </h1>
                    <p className="text-white/60 text-center mb-8">
                        Enter the code shared by your teacher
                    </p>

                    <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                        <div className="code-input">
                            <input
                                type="text"
                                value={data.code}
                                onChange={(e) => setData('code', e.target.value.toUpperCase())}
                                placeholder="Enter code"
                                className={`w-full px-6 py-4 bg-white/10 border-2 ${errors.code ? 'border-red-400' : 'border-white/20'} rounded-xl text-white text-center text-2xl font-mono tracking-widest placeholder-white/30 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400/30 transition-all`}
                                maxLength={8}
                                autoFocus
                                autoComplete="off"
                            />
                            {errors.code && (
                                <p className="mt-2 text-red-400 text-sm text-center">{errors.code}</p>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={processing || data.code.length < 4}
                            className="join-button w-full py-4 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold text-lg rounded-xl transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 shadow-lg hover:shadow-xl"
                        >
                            {processing ? (
                                <span className="flex items-center justify-center gap-2">
                                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                    </svg>
                                    Joining...
                                </span>
                            ) : (
                                'Join Now'
                            )}
                        </button>
                    </form>

                    {/* Help text */}
                    <div className="mt-8 text-center">
                        <p className="text-white/40 text-sm">
                            The code is usually displayed on your teacher's screen
                        </p>
                    </div>

                    {/* Back link */}
                    <div className="mt-6 text-center">
                        <a
                            href="/dashboard"
                            className="text-white/60 hover:text-white text-sm transition-colors inline-flex items-center gap-1"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                            </svg>
                            Back to Dashboard
                        </a>
                    </div>
                </div>
            </div>
        </>
    );
}
