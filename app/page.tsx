"use client";

import React, { useState } from 'react';

export default function AuthPage() {
  const [isSignUp, setIsSignUp] = useState(false);

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-gray-100 p-4 font-sans overflow-hidden">
      
      {/* Decorative Background Blobs */}
      <div className="absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-amber-400 opacity-70 blur-2xl" />
      <div className="absolute -top-16 -right-16 h-64 w-64 bg-red-500 opacity-80 blur-3xl transform rotate-45" style={{ clipPath: 'polygon(100% 0, 0 0, 100% 100%)' }} />

      {/* Main Card Container */}
      <div className="relative z-10 flex w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl min-h-[550px]">
        
        {/* Left Side Panel: Context Switcher (Green Section) */}
        <div className="relative flex w-2/5 flex-col items-center justify-center bg-gradient-to-br from-emerald-400 to-teal-500 p-12 text-center text-white max-md:hidden transition-all duration-500">
          
          {/* Logo / Brand Name */}
          <div className="absolute top-8 left-8 flex items-center space-x-2">
            <div className="flex h-8 w-8 items-center justify-center rounded border-2 border-white/80 p-1 text-xs font-bold tracking-tighter">
              KSl
            </div>
            <span className="text-sm font-semibold tracking-wide opacity-90">HOTEL</span>
          </div>

          {/* Background subtle geometric shapes */}
          <div className="absolute top-20 right-16 h-8 w-8 rotate-45 bg-white/10" />
          <div className="absolute bottom-24 right-12 h-6 w-12 -rotate-12 bg-white/10" />
          <div className="absolute bottom-40 left-12 h-16 w-8 rotate-12 bg-white/5" />

          {/* Dynamic Left Panel Messaging */}
          {isSignUp ? (
            <>
              <h2 className="mb-4 text-4xl font-bold tracking-wide">Welcome!</h2>
              <p className="mb-8 max-w-xs text-sm leading-relaxed opacity-90">
                Your comfort starts here — sign in to book and manage your perfect hotel stay.
              </p>
              <button 
                onClick={() => setIsSignUp(false)}
                className="rounded-full border-2 border-white px-12 py-2.5 text-xs font-bold uppercase tracking-wider transition-all duration-200 hover:bg-white hover:text-teal-600 active:scale-95"
              >
                Sign In
              </button>
            </>
          ) : (
            <>
              <h2 className="mb-4 text-4xl font-bold tracking-wide">Hello, Friend!</h2>
              <p className="mb-8 max-w-xs text-sm leading-relaxed opacity-90">
                Enter your personal details and start your journey with us today
              </p>
              <button 
                onClick={() => setIsSignUp(true)}
                className="rounded-full border-2 border-white px-12 py-2.5 text-xs font-bold uppercase tracking-wider transition-all duration-200 hover:bg-white hover:text-teal-600 active:scale-95"
              >
                Sign Up
              </button>
            </>
          )}
        </div>

        {/* Right Side Panel: Interactive Inputs Form (White Section) */}
        <div className="flex w-full flex-col justify-center px-6 py-12 md:w-3/5 md:px-20">
          <div className="w-full text-center">
            <h1 className="text-3xl font-bold tracking-wide text-teal-500 md:text-4xl transition-all">
              {isSignUp ? 'Create Account' : 'Sign In'}
            </h1>

            {/* Registration/Login Form */}
            <form className="mt-8 space-y-4 text-left" onSubmit={(e) => e.preventDefault()}>
              
              {/* Name Input - Only renders on Sign Up mode */}
              {isSignUp && (
                <div className="relative flex items-center transition-all animate-fadeIn">
                  <svg className="absolute left-4 h-4 w-4 text-gray-400 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <input
                    type="text"
                    placeholder="Name"
                    className="w-full rounded-lg bg-gray-50 py-3.5 pl-12 pr-4 text-sm text-gray-700 outline-none transition-all placeholder:text-gray-400 focus:bg-gray-100 focus:ring-1 focus:ring-teal-400"
                  />
                </div>
              )}

              {/* Email Input */}
              <div className="relative flex items-center">
                <svg className="absolute left-4 h-4 w-4 text-gray-400 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full rounded-lg bg-gray-50 py-3.5 pl-12 pr-4 text-sm text-gray-700 outline-none transition-all placeholder:text-gray-400 focus:bg-gray-100 focus:ring-1 focus:ring-teal-400"
                />
              </div>

              {/* Password Input */}
              <div className="relative flex items-center">
                <svg className="absolute left-4 h-4 w-4 text-gray-400 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <input
                  type="password"
                  placeholder="Password"
                  className="w-full rounded-lg bg-gray-50 py-3.5 pl-12 pr-4 text-sm text-gray-700 outline-none transition-all placeholder:text-gray-400 focus:bg-gray-100 focus:ring-1 focus:ring-teal-400"
                />
              </div>

              {/* Forgot Password Link - Only renders on Sign In mode */}
              {!isSignUp && (
                <div className="text-right">
                  <button type="button" className="text-xs text-gray-400 hover:text-teal-500 hover:underline transition-colors">
                  </button>
                </div>
              )}

              {/* CTA Action Button */}
              <div className="pt-4 text-center">
                <button
                  type="submit"
                  className="w-48 rounded-full bg-teal-500 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-md transition-all duration-200 hover:bg-teal-600 hover:shadow-lg active:scale-95"
                >
                  {isSignUp ? 'Sign Up' : 'Sign In'}
                </button>
              </div>
            </form>

            {/* Mobile-Only Responsive Link */}
            <p className="mt-6 text-sm text-gray-500 md:hidden">
              {isSignUp ? 'Already have an account? ' : "Don't have an account? "}
              <button 
                onClick={() => setIsSignUp(!isSignUp)}
                className="font-semibold text-teal-500 hover:underline focus:outline-none"
              >
                {isSignUp ? 'Sign In' : 'Sign Up'}
              </button>
            </p>

          </div>
        </div>
        
      </div>
    </div>
  );
}
