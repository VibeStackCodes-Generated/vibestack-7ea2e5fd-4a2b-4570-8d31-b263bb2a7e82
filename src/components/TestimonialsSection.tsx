import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Amanda Foster",
    role: "CMO, Salesforce",
    avatar: "https://img.vibestack.site/s/woman%20executive%20headshot%20studio/200/200",
    text: "Marcus doesn't just train your body — he rewires how you think about health. His approach to habit architecture changed my relationship with fitness permanently. Down 18 lbs and stronger than my 20s.",
    rating: 5,
  },
  {
    name: "Robert Kim",
    role: "Managing Director, JP Morgan",
    avatar: "https://img.vibestack.site/s/asian%20man%20business%20headshot/200/200",
    text: "I've had trainers before. Marcus is different. He understands the demands of finance — the travel, the stress, the unpredictable hours. My program adapts to my week, not the other way around.",
    rating: 5,
  },
  {
    name: "Lisa Patel",
    role: "Surgeon, NYU Langone",
    avatar: "https://img.vibestack.site/s/indian%20woman%20doctor%20headshot/200/200",
    text: "12-hour shifts, on-call weekends — I thought getting fit was impossible with my schedule. Marcus proved me wrong. The flexible nutrition framework is genius for healthcare professionals.",
    rating: 5,
  },
  {
    name: "Michael Torres",
    role: "Founder, Meridian Capital",
    avatar: "https://img.vibestack.site/s/latino%20man%20entrepreneur%20headshot/200/200",
    text: "The ROI on coaching with Marcus is insane. Better sleep, sharper focus, more energy for my team. I've recommended him to every founder in my network. This isn't a luxury — it's a business investment.",
    rating: 5,
  },
  {
    name: "Jennifer Wu",
    role: "Senior Partner, Skadden Arps",
    avatar: "https://img.vibestack.site/s/woman%20lawyer%20professional%20headshot/200/200",
    text: "As a litigator, I'm skeptical by nature. But the data doesn't lie — I've lost 25 pounds, my blood pressure is normal for the first time in a decade, and I have energy to play with my kids after work.",
    rating: 5,
  },
  {
    name: "Thomas Wright",
    role: "CTO, Databricks",
    avatar: "https://img.vibestack.site/s/man%20tech%20executive%20headshot/200/200",
    text: "Marcus's approach is like good engineering — systematic, data-driven, and iterative. He tracks everything and adjusts weekly. I've never had a coach who was this analytical about results.",
    rating: 5,
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 sm:py-32 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge variant="outline" className="border-primary/50 text-primary mb-4 px-3 py-1 text-xs font-semibold tracking-wider uppercase">
            Testimonials
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight mb-4">
            Trusted by <span className="text-primary">Industry Leaders</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Don't take my word for it. Here's what high-performers across industries say about working with me.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
            >
              <Card className="bg-card border-border/50 h-full hover:border-primary/20 transition-colors">
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                    "{t.text}"
                  </p>
                  <div className="flex items-center gap-3">
                    <img
                      src={t.avatar}
                      alt={`${t.name} headshot`}
                      className="w-10 h-10 rounded-full object-cover"
                      loading="lazy"
                    />
                    <div>
                      <p className="font-semibold text-sm">{t.name}</p>
                      <p className="text-xs text-muted-foreground">{t.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
