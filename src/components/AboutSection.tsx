import { Badge } from "@/components/ui/badge";
import { Award, Briefcase, GraduationCap, Heart } from "lucide-react";
import { motion } from "framer-motion";

const credentials = [
  { icon: Award, label: "NASM Certified Personal Trainer" },
  { icon: GraduationCap, label: "M.S. Exercise Science, Columbia" },
  { icon: Briefcase, label: "Former Goldman Sachs Analyst" },
  { icon: Heart, label: "Precision Nutrition Level 2" },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-[3/4] rounded-2xl overflow-hidden">
              <img
                src="https://img.vibestack.site/s/fitness%20coach%20professional%20portrait/600/800"
                alt="Marcus Cole, elite fitness coach for professionals"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground rounded-2xl p-6 shadow-2xl">
              <p className="text-4xl font-black">14+</p>
              <p className="text-sm font-semibold">Years Coaching</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Badge variant="outline" className="border-primary/50 text-primary mb-4 px-3 py-1 text-xs font-semibold tracking-wider uppercase">
              About Marcus
            </Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight mb-6">
              I've Been in
              <span className="text-primary"> Your Seat.</span>
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Before I became a coach, I spent 6 years on Wall Street — 80-hour weeks, client dinners, red-eye flights. I gained 40 pounds and couldn't climb a flight of stairs without getting winded.
              </p>
              <p>
                That wake-up call changed everything. I left finance, earned my M.S. in Exercise Science from Columbia, and dedicated my career to helping professionals like you build sustainable fitness habits that enhance — not compete with — your career.
              </p>
              <p>
                My approach is different because I understand your world. I know what it's like to have a board meeting at 7 AM and a client dinner at 8 PM. Every program I design works within your reality, not against it.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-8">
              {credentials.map((cred) => (
                <div key={cred.label} className="flex items-center gap-3 bg-secondary/50 rounded-lg px-4 py-3">
                  <cred.icon className="h-5 w-5 text-primary flex-shrink-0" />
                  <span className="text-sm font-medium">{cred.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
