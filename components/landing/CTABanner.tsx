import ScrollReveal from "./animations/ScrollReveal";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function CTABanner() {
  return (
    <section
      id="pricing"
      className="relative bg-primary py-20 md:py-28 overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <ScrollReveal distance={30} className="space-y-8">
          {/* Headline */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold text-midnight leading-tight">
            Ready to Transform Your Hiring?
          </h2>

          {/* Subtext */}
          <p className="text-lg sm:text-xl text-midnight max-w-2xl mx-auto">
            Join 500+ companies using Hyrvanta to hire smarter, faster, and
            better. Start your free trial today — no credit card required.
          </p>

          {/* CTA Button */}
          <ScrollReveal
            distance={20}
            delay={0.2}
            className="flex flex-col sm:flex-row gap-4 justify-center items-stretch"
          >
            <Link href="/signup">
              <div
                className="inline-flex items-center space-x-2 px-8 py-4 bg-white text-midnight font-bold rounded-lg hover:bg-surface hover:scale-105 active:scale-95 transition-[background-color,transform] duration-200 shadow-xl cursor-pointer w-full sm:w-auto justify-center"
              >
                <span>Get Started for Free</span>
                <ArrowRight className="w-5 h-5" />
              </div>
            </Link>

            <a
              href="#contact"
              className="inline-flex items-center px-8 py-4 border-2 border-white text-white font-bold rounded-lg hover:bg-white hover:text-primary hover:scale-105 active:scale-95 transition-all duration-200 w-full sm:w-auto justify-center"
            >
              Schedule a Demo
            </a>
          </ScrollReveal>

          {/* Trust Indicators */}
          <ScrollReveal
            distance={0}
            delay={0.4}
            className="pt-8 flex flex-wrap justify-center items-center gap-6 text-midnight/80 text-sm"
          >
            <div className="flex items-center space-x-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
              <span>Free 14-day trial</span>
            </div>

            <div className="flex items-center space-x-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
              <span>No credit card required</span>
            </div>

            <div className="flex items-center space-x-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
              <span>Cancel anytime</span>
            </div>
          </ScrollReveal>
        </ScrollReveal>
      </div>
    </section>
  );
}
