import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Check, Sparkles } from "lucide-react";

const plans = [
  {
    name: "Free",
    description: "NeuroGride",
    price: "$0",
    period: "Free for everyone",
    features: [
      "Chat with NeuroGride on web & mobile",
      "Write, edit, and create content",
      "Analyze text and images",
      "Generate code snippets",
      "Basic search capabilities",
    ],
    cta: "Get Started",
    featured: false,
  },
  {
    name: "Pro",
    description: "For everyday productivity",
    price: "$20",
    period: "Per month, billed monthly",
    features: [
      "Everything in Free, plus:",
      "5x more usage than Free",
      "Access advanced AI models",
      "Unlimited projects",
      "Priority response times",
      "Extended context windows",
      "API access included",
    ],
    cta: "Start Pro Trial",
    featured: true,
  },
  {
    name: "Max",
    description: "For power users",
    price: "$100",
    period: "Per month, billed monthly",
    features: [
      "Everything in Pro, plus:",
      "20x more usage than Pro",
      "Highest output limits",
      "Priority access always",
      "Advanced integrations",
      "Dedicated support",
    ],
    cta: "Contact Sales",
    featured: false,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export function Pricing() {
  return (
    <section id="pricing" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-medium text-foreground mb-4">
            Choose Your Plan
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Start for free, upgrade when you need more power.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto"
        >
          {plans.map((plan) => (
            <motion.div
              key={plan.name}
              variants={itemVariants}
              className={`relative p-8 rounded-2xl border transition-all duration-300 ${
                plan.featured
                  ? "border-primary/50 bg-gradient-to-b from-primary/10 to-transparent glow-primary"
                  : "border-border/50 bg-card/30 hover:border-border"
              }`}
            >
              {plan.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 flex items-center gap-1 px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-medium">
                  <Sparkles className="h-3 w-3" />
                  Most Popular
                </div>
              )}

              <div className="mb-6">
                <div className="flex items-center gap-2 mb-2">
                  <div className="p-1.5 rounded-lg bg-secondary">
                    <Sparkles className="h-4 w-4 text-muted-foreground" />
                  </div>
                </div>
                <h3 className="font-display text-2xl font-medium text-foreground">
                  {plan.name}
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {plan.description}
                </p>
              </div>

              <div className="mb-6">
                <span className="font-display text-4xl font-semibold text-foreground">
                  {plan.price}
                </span>
                <p className="text-sm text-muted-foreground mt-1">
                  {plan.period}
                </p>
              </div>

              <Button
                variant={plan.featured ? "hero" : "outline"}
                className="w-full mb-6"
              >
                {plan.cta}
              </Button>

              <ul className="space-y-3">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                    <span className="text-sm text-muted-foreground">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        <p className="text-center text-sm text-muted-foreground mt-8">
          Prices shown do not include applicable tax. Usage limits apply.
        </p>
      </div>
    </section>
  );
}
