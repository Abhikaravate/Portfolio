import { motion } from "framer-motion";
import { teamMembers } from "../data";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "../components/Icons";

export default function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            Meet the <span className="text-gradient">Team</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-400 max-w-2xl mx-auto"
          >
            We are a duo of passionate full-stack developers combining solid backend architecture with stunning frontend experiences. From MCA students to delivering enterprise-level applications.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="glass-card p-6 md:p-8 flex flex-col md:flex-row gap-6 items-center md:items-start"
            >
              <div className="w-32 h-32 shrink-0 rounded-2xl overflow-hidden border-2 border-brand-500/30">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-center md:text-left flex-1">
                <h3 className="text-2xl font-bold text-white mb-1">{member.name}</h3>
                <p className="text-brand-400 font-medium mb-4">{member.role}</p>
                <p className="text-slate-300 text-sm mb-6 leading-relaxed">
                  {member.bio}
                </p>
                <div className="flex items-center justify-center md:justify-start gap-4">
                  <a href={member.socials.github} className="text-slate-400 hover:text-white transition-colors">
                    <GithubIcon size={20} />
                  </a>
                  <a href={member.socials.linkedin} className="text-slate-400 hover:text-white transition-colors">
                    <LinkedinIcon size={20} />
                  </a>
                  <a href={member.socials.twitter} className="text-slate-400 hover:text-white transition-colors">
                    <TwitterIcon size={20} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
