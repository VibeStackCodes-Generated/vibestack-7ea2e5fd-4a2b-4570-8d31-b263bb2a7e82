import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";

const transformations = [
  {
    name: "David Chen",
    role: "VP of Engineering, Stripe",
    before: "https://img.vibestack.site/s/man%20overweight%20office%20worker/400/500",
    after: "https://img.vibestack.site/s/fit%20man%20business%20professional/400/500",
    weightLost: "34 lbs",
    duration: "16 weeks",
    quote: "I went from barely fitting in my suits to running a half marathon. Marcus understood my 60-hour weeks and built around them.",
  },
  {
    name: "Sarah Mitchell",
    role: "Partner, McKinsey & Co.",
    before: "https://img.vibestack.site/s/woman%20tired%20office%20desk/400/500",
    after: "https://img.vibestack.site/s/fit%20woman%20confident%20professional/400/500",
    weightLost: "22 lbs",
    duration: "12 weeks",
    quote: "The nutrition framework was a game-changer. I travel 3 weeks a month and still hit my goals.",
  },
  {
    name: "James Rodriguez",
    role: "Founder & CEO, TechVault",
    before: "https://img.vibestack.site/s/stressed%20man%20entrepreneur/400/500",
    after: "https://img.vibestack.site/s/athletic%20man%20confident%20smile/400/500",
    weightLost: "28 lbs",
    duration: "12 weeks",
    quote: "My energy levels are through the roof. I'm making better decisions, sleeping better, and my team notices the difference.",
  },
];

export default function ResultsSection() {
  return (
    <section id="results" className="py-20 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge variant="outline" className="border-primary/50 text-primary mb-4 px-3 py-1 text-xs font-semibold tracking-wider uppercase">
            Transformations
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight mb-4">
            Real People. <span className="text-primary">Real Results.</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            These aren't fitness models. They're executives, founders, and professionals who transformed their bodies while crushing it at work.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {transformations.map((t, index) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
            >
              <Card className="bg-card border-border/50 overflow-hidden group">
                <div className="relative">
                  <div className="grid grid-cols-2">
                    <div className="relative aspect-[3/4]">
                      <img
                        src={t.before}
                        alt={`${t.name} before transformation`}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      <div className="absolute top-3 left-3">
                        <Badge className="bg-background/80 text-foreground text-xs">Before</Badge>
                      </div>
                    </div>
                    <div className="relative aspect-[3/4]">
                      <img
                        src={t.after}
                        alt={`${t.name} after transformation`}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      <div className="absolute top-3 right-3">
                        <Badge className="bg-primary text-primary-foreground text-xs">After</Badge>
                      </div>
                    </div>
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h3 className="font-bold text-lg">{t.name}</h3>
                      <p className="text-sm text-muted-foreground">{t.role}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-black text-primary">-{t.weightLost}</p>
                      <p className="text-xs text-muted-foreground">{t.duration}</p>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground italic leading-relaxed">
                    "{t.quote}"
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
