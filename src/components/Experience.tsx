"use client";

import { motion } from "framer-motion";
import { Briefcase, HeartHandshake, GraduationCap } from "lucide-react";
import { profile, ExperienceItem } from "@/data/profile";
import { fadeInUp, staggerContainer } from "@/lib/animations";

function ExperienceCard({ item }: { item: ExperienceItem }) {
  return (
    <motion.div variants={fadeInUp} className="card-surface">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-semibold text-zinc-100">{item.role}</h3>
          <p className="text-sm text-indigo-400">{item.organization}</p>
        </div>
        <span className="font-mono text-xs text-zinc-500">{item.period}</span>
      </div>
      <ul className="mt-3 list-disc space-y-1 pl-4 text-sm text-zinc-400">
        {item.highlights.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </motion.div>
  );
}

export default function Experience() {
  const workExperiences = profile.experiences.filter((item) => item.category === "Work");
  const volunteeringExperiences = profile.experiences.filter(
    (item) => item.category === "Volunteering",
  );

  return (
    <section id="experience" className="section-block">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={staggerContainer}
        className="space-y-16"
      >
        <div className="grid gap-12 md:grid-cols-2">
          {/* Work Experience */}
          <div className="space-y-6">
            <h2 className="section-title flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-indigo-400" />
              Experience
            </h2>
            <div className="space-y-4">
              {workExperiences.map((item) => (
                <ExperienceCard key={`${item.organization}-${item.period}`} item={item} />
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="space-y-6">
            <h2 className="section-title flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-indigo-400" />
              Education
            </h2>
            <div className="space-y-4">
              {profile.education.map((edu) => (
                <motion.div key={edu.degree} variants={fadeInUp} className="card-surface">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-semibold text-zinc-100">{edu.degree}</h3>
                      <p className="text-sm text-indigo-400">{edu.institution}</p>
                    </div>
                    <span className="font-mono text-xs text-zinc-500">{edu.period}</span>
                  </div>
                  {edu.note && <p className="mt-2 text-xs text-zinc-400">{edu.note}</p>}
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Volunteering */}
        <div className="space-y-6">
          <h2 className="section-title flex items-center gap-2">
            <HeartHandshake className="h-5 w-5 text-indigo-400" />
            Volunteering
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {volunteeringExperiences.map((item) => (
              <ExperienceCard key={`${item.organization}-${item.period}`} item={item} />
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
