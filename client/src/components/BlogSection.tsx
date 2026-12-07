import { ArrowRight, Calendar } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "wouter";

export default function BlogSection() {
  return (
    <section id="blog" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-display font-medium mb-6">
            Blog
          </h2>
          <div className="w-full h-px bg-white/10" />
        </motion.div>

        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 overflow-hidden rounded-xl border border-white/5 bg-card/30 backdrop-blur-sm hover:border-accent/30 transition-colors"
        >
          <img
            src="/attached_assets/chassis_frame_hole_pattern_evidence.png"
            alt="CAD evidence for the visual SLAM rover chassis"
            className="h-full min-h-64 w-full object-cover"
            loading="lazy"
          />
          <div className="flex flex-col p-8 md:p-10">
            <div className="mb-5 flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar className="h-4 w-4 text-accent" />
              <span>September 8, 2026</span>
            </div>
            <h3 className="mb-4 text-2xl font-display font-medium md:text-3xl">
              The chassis I researched, picked, and then didn&apos;t print
            </h3>
            <p className="mb-8 flex-grow leading-relaxed text-muted-foreground">
              A visual SLAM rover build log about verifying actual CAD geometry before committing filament, and why measured dimensions beat a promising description.
            </p>
            <Link
              href="/blog/chassis-i-researched-picked-and-didnt-print"
              className="inline-flex items-center gap-2 self-start font-medium text-accent transition-colors hover:text-accent/80"
            >
              Read build log
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
