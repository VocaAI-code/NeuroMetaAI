import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What is NeuroGride and how does it work?",
    answer:
      "NeuroGride is a next-generation AI assistant powered by advanced language models. It understands natural language, context, and nuance to help you with writing, coding, analysis, research, and creative tasks. Simply type your question or request, and NeuroGride will provide helpful, accurate responses.",
  },
  {
    question: "What should I use NeuroGride for?",
    answer:
      "NeuroGride excels at a wide range of tasks including writing and editing content, coding and debugging, research and analysis, brainstorming ideas, summarizing documents, answering questions, and creative projects. It's designed to be your versatile AI companion for both professional and personal use.",
  },
  {
    question: "How much does it cost to use?",
    answer:
      "NeuroGride offers a free tier for everyone to get started. Our Pro plan at $20/month provides significantly more usage and advanced features. For power users, the Max plan at $100/month offers the highest limits and priority access. All plans can be cancelled anytime.",
  },
  {
    question: "Is my data secure with NeuroGride?",
    answer:
      "Absolutely. We take data security seriously. Your conversations are encrypted, and we follow industry-leading security practices. We don't use your data to train our models without explicit consent, and you can delete your conversation history at any time.",
  },
  {
    question: "Can I use NeuroGride for my business?",
    answer:
      "Yes! NeuroGride is designed for both personal and professional use. Our Pro and Max plans include features perfect for business use, including team collaboration, API access, and priority support. Contact our sales team for custom enterprise solutions.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-hero opacity-30" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-medium text-foreground mb-4">
            Frequently asked questions
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border border-border/50 rounded-lg px-6 bg-card/30 backdrop-blur-sm data-[state=open]:border-primary/30 transition-colors"
              >
                <AccordionTrigger className="text-left font-display text-lg font-medium text-foreground hover:no-underline py-4">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-4 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
