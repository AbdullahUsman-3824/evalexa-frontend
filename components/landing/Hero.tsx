// No "use client" — this is now a Server Component
import { Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-midnight text-white overflow-hidden flex items-center pt-20">
      {/* Orbs: reduced blur, opacity-only pulse (compositor-friendly) */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-2xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan/20 rounded-full blur-2xl animate-pulse [animation-delay:1s]" />
        <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-primary/10 rounded-full blur-2xl animate-pulse [animation-delay:2s]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* LEFT — one-shot CSS entrance */}
          <div className="text-center lg:text-left space-y-6 md:space-y-8 animate-fade-in-left">
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full border border-cyan text-cyan text-sm font-medium animate-fade-up anim-delay-200">
              <Sparkles className="w-4 h-4" />
              <span>AI-Powered Recruitment Platform</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight animate-fade-up anim-delay-300">
              Hire Smarter. <span className="text-cyan">Hire Faster.</span>
            </h1>

            <p className="text-lg sm:text-xl text-secondary max-w-2xl animate-fade-up anim-delay-400">
              Hyrvanta helps you hire faster with AI screening, candidate
              ranking, and interview support, while also letting you explore
              jobs and companies before you sign in.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 items-center lg:items-start animate-fade-up anim-delay-500">
              <Link
                href="/signup"
                className="w-full sm:w-auto px-8 py-4 bg-primary text-midnight font-bold rounded-lg text-center cursor-pointer hover:bg-primary/90 hover:scale-105 active:scale-95 transition duration-200"
              >
                Start Hiring Free
              </Link>
              <Link
                href="/jobs"
                className="w-full sm:w-auto px-8 py-4 border-2 border-white text-white font-medium rounded-lg text-center cursor-pointer hover:bg-white hover:text-midnight hover:scale-105 active:scale-95 transition duration-200"
              >
                Explore Jobs
              </Link>
            </div>

            <p className="text-sm text-secondary/90 animate-fade-up anim-delay-500">
              Browse jobs and companies without signing up.
            </p>
          </div>

          {/* RIGHT — entrance + infinite float, both on compositor */}
          <div className="relative hidden lg:flex justify-center items-center animate-fade-in-right anim-delay-300">
            <div className="relative w-full max-w-2xl animate-float will-change-transform">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/preview/dashboard.png"
                  alt="Hyrvanta recruiter dashboard preview"
                  fill
                  priority
                  sizes="(min-width: 1024px) 42rem, 100vw"
                />
              </div>

              <div className="absolute -top-1 -right-1 w-8 h-8 bg-success rounded-lg shadow-lg animate-spin-slow will-change-transform" />
              <div className="absolute -bottom-1 -left-1 w-6 h-6 bg-cyan rounded-full shadow-lg animate-spin-slow-reverse will-change-transform" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
