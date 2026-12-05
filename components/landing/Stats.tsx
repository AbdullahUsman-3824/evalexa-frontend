import ScrollReveal from "./animations/ScrollReveal";

export default function Stats() {
  const stats = [
    { number: "10x", label: "Faster Hiring" },
    { number: "94%", label: "Match Accuracy" },
    { number: "500+", label: "Companies" },
    { number: "50K+", label: "Candidates Screened" },
  ];

  return (
    <section className="bg-surface py-16 md:py-24 border-y border-slate/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <ScrollReveal key={index} delay={index * 0.1} className="text-center">
              <div className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-primary-dark mb-2">
                {stat.number}
              </div>
              <div className="text-base sm:text-lg text-slate font-medium">
                {stat.label}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
