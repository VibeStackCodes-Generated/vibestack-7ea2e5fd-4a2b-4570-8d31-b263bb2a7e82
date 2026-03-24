import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Play } from "lucide-react";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://img.vibestack.site/s/fitness%20gym%20dark%20moody/1600/900"
          alt="Dark moody gym interior with professional equipment"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge variant="outline" className="border-primary/50 text-primary mb-6 px-4 py-1.5 text-xs font-semibold tracking-wider uppercase">
              Limited Spots — Q2 2026 Cohort Open
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-7xl font-black leading-[0.95] tracking-tight mb-6"
          >
            Build the Body
            <br />
            <span className="text-primary">Your Career</span>
            <br />
            Demands.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl text-muted-foreground leading-relaxed mb-8 max-w-lg"
          >
            Elite coaching for executives and professionals who refuse to choose between peak performance at work and peak physical condition. 12-week transformations that fit your schedule.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a href="#contact">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold text-base px-8 h-14 w-full sm:w-auto">
                Start Your Transformation
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </a>
            <a href="#results">
              <Button size="lg" variant="outline" className="border-border/50 text-foreground hover:bg-secondary font-semibold text-base px-8 h-14 w-full sm:w-auto">
                <Play className="mr-2 h-4 w-4 fill-primary text-primary" />
                See Client Results
              </Button>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex items-center gap-8 mt-12 pt-8 border-t border-border/30"
          >
            <div>
              <p className="text-3xl font-black text-primary">500+</p>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Professionals Transformed</p>
            </div>
            <div className="w-px h-10 bg-border/30" />
            <div>
              <p className="text-3xl font-black text-primary">12</p>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Week Programs</p>
            </div>
            <div className="w-px h-10 bg-border/30" />
            <div>
              <p className="text-3xl font-black text-primary">98%</p>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Client Retention</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
