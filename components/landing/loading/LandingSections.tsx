"use client";

import dynamic from "next/dynamic";
import LazySection from "./LazySection";

const Stats = dynamic(() => import("@/components/landing/Stats"), {
  loading: () => null,
});
const Features = dynamic(() => import("@/components/landing/Features"), {
  loading: () => null,
});
const HowItWorks = dynamic(() => import("@/components/landing/HowItWorks"), {
  loading: () => null,
});
const ForUsers = dynamic(() => import("@/components/landing/ForUsers"), {
  loading: () => null,
});
const Testimonials = dynamic(() => import("@/components/landing/Testimonials"), {
  loading: () => null,
});
const CTABanner = dynamic(() => import("@/components/landing/CTABanner"), {
  loading: () => null,
});
const Footer = dynamic(() => import("@/components/landing/Footer"), {
  loading: () => null,
});

export default function LandingSections() {
  return (
    <>
      <LazySection
        fallbackClassName="bg-surface border-y border-slate/20"
        minHeight={320}
      >
        <Stats />
      </LazySection>
      <LazySection fallbackClassName="bg-white" minHeight={850}>
        <Features />
      </LazySection>
      <LazySection fallbackClassName="bg-midnight" minHeight={750}>
        <HowItWorks />
      </LazySection>
      <LazySection fallbackClassName="bg-surface" minHeight={700}>
        <ForUsers />
      </LazySection>
      <LazySection fallbackClassName="bg-white" minHeight={700}>
        <Testimonials />
      </LazySection>
      <LazySection fallbackClassName="bg-primary" minHeight={520}>
        <CTABanner />
      </LazySection>
      <LazySection fallbackClassName="bg-midnight" minHeight={420}>
        <Footer />
      </LazySection>
    </>
  );
}
