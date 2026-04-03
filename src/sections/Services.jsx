import { motion } from "framer-motion";
import { services } from "../data";

export default function Services() {
  return (
    <section id="services" className="py-24 relative bg-slate-900/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            Our <span className="text-gradient">Services</span>
          </motion.h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Comprehensive digital solutions to help your business scale efficiently and securely.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card p-8 flex flex-col items-start bg-gradient-to-b from-slate-800/40 to-slate-800/10"
              >
                <div className="w-14 h-14 rounded-xl bg-brand-500/10 flex items-center justify-center text-brand-400 mb-6 border border-brand-500/20">
                  <Icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                <p className="text-slate-400 text-sm mb-6 flex-1">
                  {service.description}
                </p>
                <div className="mt-auto px-4 py-2 bg-slate-800 rounded-lg border border-slate-700 w-full text-center">
                  <span className="text-sm font-medium text-slate-300">{service.priceHint}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
