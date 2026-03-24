import { motion } from "framer-motion";

const companies = [
  "Goldman Sachs",
  "McKinsey",
  "Google",
  "JP Morgan",
  "Stripe",
  "Meta",
  "Deloitte",
  "Amazon",
];

export default function LogoBar() {
  return (
    <section className="py-12 border-y border-border/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-xs text-muted-foreground uppercase tracking-widest mb-8"
        >
          Trusted by professionals from
        </motion.p>
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 sm:gap-x-12">
          {companies.map((company, index) => (
            <motion.span
              key={company}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="text-lg sm:text-xl font-bold text-muted-foreground/40 hover:text-muted-foreground/60 transition-colors"
            >
              {company}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}
