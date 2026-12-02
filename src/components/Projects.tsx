"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { GithubIcon } from "@/icons/GithubIcon";
import { projects } from "@/data/projects";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export default function Projects() {
  return (
    <section id="projects" className="section-block">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={staggerContainer}
        className="space-y-10"
      >
        <motion.div variants={fadeInUp}>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            Selected software engineering and web development work.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <motion.article
              key={project.title}
              variants={fadeInUp}
              whileHover={{ y: -4 }}
              className="card-surface group flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-lg font-semibold transition-colors group-hover:text-indigo-400">
                    {project.title}
                  </h3>
                  <div className="flex items-center gap-3 text-zinc-400">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-zinc-100"
                    >
                      <GithubIcon className="h-5 w-5" />
                    </a>
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-zinc-100"
                      >
                        <ExternalLink className="h-5 w-5" />
                      </a>
                    )}
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-zinc-400">{project.description}</p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-zinc-800/60 pt-4">
                {project.techStack.map((tech) => (
                  <span key={tech} className="font-mono text-xs text-indigo-300/90">
                    {tech}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
