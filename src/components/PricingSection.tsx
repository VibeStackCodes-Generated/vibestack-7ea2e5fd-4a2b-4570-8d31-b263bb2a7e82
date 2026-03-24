import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, ArrowRight, Zap } from "lucide-react";
import { motion } from "framer-motion";

const plans = [
  {
    name: "Essentials",
    price: "$497",
    period: "/month",
    description: "For professionals ready to build a foundation of strength and healthy habits.",
    features: [
      "Custom training program (updated monthly)",
      "Nutrition framework & macro targets",
      "Weekly video check-in (15 min)",
      "App-based workout tracking",
      "Email support (24h response)",
      "Travel workout alternatives",
    ],
    popular: false,
    cta: "Get Started",
  },
  {
    name: "Executive",
    price: "$997",
    period: "/month",
    description: "The complete transformation package for high-performers who want premium support.",
    features: [
      "Everything in Essentials",
      "Bi-weekly 1:1 video coaching (30 min)",
      "Daily check-ins via private chat",
      "Detailed nutrition plans (weekly)",
      "Sleep & recovery optimization",
      "Supplement protocol",
      "Priority scheduling",
      "Quarterly body composition analysis",
    ],
    popular: true,
    cta: "Apply Now",
  },
  {
    name: "Chairman",
    price: "$2,497",
    period: "/month",
    description: "White-glove, concierge-level coaching for C-suite executives and founders.",
    features: [
      "Everything in Executive",
      "Unlimited 1:1 coaching sessions",
      "In-person training (NYC metro)",
      "Chef-prepared meal plan coordination",
      "Executive health panel review",
      "Direct phone/text access to Marcus",
      "Spouse/partner included",
      "Annual wellness retreat invitation",
    ],
    popular: false,
    cta: "Apply Now",
  },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="py-20 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge variant="outline" className="border-primary/50 text-primary mb-4 px-3 py-1 text-xs font-semibold tracking-wider uppercase">
            Investment
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight mb-4">
            Invest in Your <span className="text-primary">Greatest Asset</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Three tiers designed for different levels of support. All include a 12-week minimum commitment because real transformation takes time.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                  <Badge className="bg-primary text-primary-foreground font-semibold px-4 py-1">
                    <Zap className="h-3 w-3 mr-1" />
                    Most Popular
                  </Badge>
                </div>
              )}
              <Card className={`h-full flex flex-col ${
                plan.popular
                  ? "bg-card border-primary/50 shadow-lg shadow-primary/5"
                  : "bg-card border-border/50"
              }`}>
                <CardHeader className="pb-4">
                  <CardTitle className="text-lg font-bold">{plan.name}</CardTitle>
                  <div className="flex items-baseline gap-1 mt-2">
                    <span className="text-4xl font-black">{plan.price}</span>
                    <span className="text-muted-foreground text-sm">{plan.period}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">{plan.description}</p>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col">
                  <ul className="space-y-3 flex-1">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <a href="#contact" className="block mt-8">
                    <Button
                      className={`w-full font-semibold h-12 ${
                        plan.popular
                          ? "bg-primary text-primary-foreground hover:bg-primary/90"
                          : "bg-secondary text-foreground hover:bg-secondary/80"
                      }`}
                    >
                      {plan.cta}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </a>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-sm text-muted-foreground mt-8"
        >
          All plans require a 12-week minimum commitment. Satisfaction guaranteed or your first month refunded.
        </motion.p>
      </div>
    </section>
  );
}
