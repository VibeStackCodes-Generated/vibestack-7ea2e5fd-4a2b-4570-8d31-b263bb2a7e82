import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dumbbell, Utensils, Brain, Users, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const programs = [
  {
    icon: Dumbbell,
    title: "Executive Strength",
    description: "Efficient 45-minute strength sessions designed for busy schedules. 3-4x per week, gym or home. Progressive overload programming that builds real strength without living in the gym.",
    features: ["Custom workout plans", "Video form checks", "Travel-friendly alternatives", "Progressive programming"],
  },
  {
    icon: Utensils,
    title: "Nutrition Architecture",
    description: "Flexible nutrition frameworks that work around business dinners, travel, and unpredictable schedules. No meal prep required — just smart strategies.",
    features: ["Macro-based approach", "Restaurant navigation guide", "Travel nutrition playbook", "Weekly check-ins"],
  },
  {
    icon: Brain,
    title: "Mindset & Recovery",
    description: "Stress management, sleep optimization, and mental performance coaching. Because your body can't transform if your mind is running on fumes.",
    features: ["Sleep optimization", "Stress protocols", "Habit architecture", "Biofeedback tracking"],
  },
  {
    icon: Users,
    title: "Corporate Wellness",
    description: "Team-based programs for companies that want to invest in their people. Group coaching, workshops, and wellness challenges that build culture.",
    features: ["Team challenges", "Lunch & learn sessions", "Executive retreats", "ROI reporting"],
  },
];

export default function ProgramsSection() {
  return (
    <section id="programs" className="py-20 sm:py-32 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge variant="outline" className="border-primary/50 text-primary mb-4 px-3 py-1 text-xs font-semibold tracking-wider uppercase">
            Programs
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight mb-4">
            Engineered for <span className="text-primary">Your Lifestyle</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Every program is built around the reality of a demanding career. No 2-hour gym sessions. No restrictive diets. Just smart, sustainable systems.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {programs.map((program, index) => (
            <motion.div
              key={program.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="bg-card border-border/50 hover:border-primary/30 transition-all duration-300 h-full group">
                <CardHeader>
                  <div className="flex items-center gap-4 mb-2">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <program.icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl font-bold">{program.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-6 leading-relaxed">{program.description}</p>
                  <div className="grid grid-cols-2 gap-2">
                    {program.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <a href="#contact">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold px-8 h-14">
              Find Your Program
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
