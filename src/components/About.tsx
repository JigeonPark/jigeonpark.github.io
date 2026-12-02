"use client";

import { motion } from "framer-motion";
import { Code2 } from "lucide-react";
import { profile } from "@/data/profile";
import { fadeInUp } from "@/lib/animations";

export default function About() {
  const allSkills = [
    ...profile.skills.frontend,
    ...profile.skills.backendAndSystems,
    ...profile.skills.toolsAndCerts,
  ];

  return (
    <section id="about" className="section-block">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={fadeInUp}
        className="grid gap-12 md:grid-cols-5"
      >
        <div className="space-y-4 md:col-span-3">
          <h2 className="section-title">About Me</h2>
          {profile.aboutParagraphs.map((paragraph, index) => (
            <p key={index} className="leading-relaxed text-zinc-400">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="space-y-4 md:col-span-2">
          <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-zinc-300">
            <Code2 className="h-4 w-4 text-indigo-400" />
            Skills &amp; Certificate
          </h3>
          <div className="flex flex-wrap gap-2">
            {allSkills.map((skill) => (
              <span key={skill} className="skill-badge">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
