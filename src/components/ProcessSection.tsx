import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { Phone, ClipboardCheck, Rocket, TrendingUp } from "lucide-react";

const steps = [
  {
    icon: Phone,
    step: "01",
    title: "Free Strategy Call",
    description: "30-minute call to understand your goals, schedule, and challenges. No pressure, no pitch — just honest advice on whether we're a fit.",
  },
  {
    icon: ClipboardCheck,
    step: "02",
    title: "Custom Blueprint",
    description: "I build your personalized training, nutrition, and lifestyle plan based on your assessment, schedule, and preferences.",
  },
  {
    icon: Rocket,
    step: "03",
    title: "Launch & Execute",
    description: "We kick off your program with full onboarding. You'll have everything you need in your app within 48 hours of signing up.",
  },
  {
    icon: TrendingUp,
    step: "04",
    title: "Iterate & Optimize",
    description: "Weekly data reviews and program adjustments. Your plan evolves as you do — no cookie-cutter templates here.",
  },
];

export default function ProcessSection() {
  return (
    <section className="py-20 sm:py-32 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge variant="outline" className="border-primary/50 text-primary mb-4 px-3 py-1 text-xs font-semibold tracking-wider uppercase">
            How It Works
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight mb-4">
            Your Path to <span className="text-primary">Transformation</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A proven 4-step process that's transformed 500+ professionals. Simple, systematic, and designed for your busy life.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-[60%] w-[80%] h-px bg-gradient-to-r from-primary/30 to-transparent" />
              )}
              <div className="text-center">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <step.icon className="h-7 w-7 text-primary" />
                </div>
                <span className="text-xs font-bold text-primary tracking-widest uppercase">
                  Step {step.step}
                </span>
                <h3 className="text-lg font-bold mt-2 mb-3">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
