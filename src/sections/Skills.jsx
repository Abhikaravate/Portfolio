import { motion } from "framer-motion";
import { skills } from "../data";

const SkillCategory = ({ title, items, delayOffset }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: delayOffset }}
    className="glass-card p-6"
  >
    <h3 className="text-xl font-bold text-white mb-6 border-b border-slate-700 pb-3">{title}</h3>
    <div className="space-y-4">
      {items.map((skill, i) => (
        <div key={skill.name}>
          <div className="flex justify-between mb-1">
            <span className="text-sm font-medium text-slate-300">{skill.name}</span>
            <span className="text-sm font-medium text-brand-400">{skill.level}%</span>
          </div>
          <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${skill.level}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: delayOffset + i * 0.1 }}
              className="h-full bg-gradient-to-r from-brand-600 to-brand-400 rounded-full"
            />
          </div>
        </div>
      ))}
    </div>
  </motion.div>
);

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-slate-900/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            Technical <span className="text-gradient">Proficiency</span>
          </motion.h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Our technology stack is carefully curated to build scalable, high-performance web applications.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <SkillCategory title="Frontend Development" items={skills.frontend} delayOffset={0.1} />
          <SkillCategory title="Backend & APIs" items={skills.backend} delayOffset={0.2} />
          <SkillCategory title="Databases" items={skills.database} delayOffset={0.3} />
          <SkillCategory title="Tools & DevOps" items={skills.tools} delayOffset={0.4} />
        </div>
      </div>
    </section>
  );
}
