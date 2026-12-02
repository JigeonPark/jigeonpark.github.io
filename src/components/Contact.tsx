"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/icons";

import { profile } from "@/data/profile";
import { fadeInUp } from "@/lib/animations";

export default function Contact() {
  return (
    <section id="contact" className="section-block">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeInUp}
        className="mx-auto max-w-xl space-y-6 text-center"
      >
        <h2 className="section-title">Get In Touch</h2>
        <p className="text-sm leading-relaxed text-zinc-400 sm:text-base">
          I&apos;m currently open to software engineering internships, part-time dev roles, and
          collaborative projects in Adelaide or remote.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 rounded-lg bg-zinc-100 px-5 py-2.5 text-sm font-medium text-zinc-950 transition hover:bg-zinc-300"
          >
            <Mail className="h-4 w-4" />
            {profile.email}
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn-secondary">
            <LinkedinIcon className="h-4 w-4" />
            LinkedIn
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="btn-secondary">
            <GithubIcon className="h-4 w-4" />
            GitHub
          </a>
        </div>
      </motion.div>
    </section>
  );
}
