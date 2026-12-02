"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, MapPin } from "lucide-react";
import { GithubIcon } from "@/icons";
import { profile } from "@/data/profile";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export default function Hero() {
  return (
    <section className="flex min-h-[82vh] flex-col justify-center py-20">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
        className="max-w-3xl space-y-6"
      >
        <motion.div
          variants={fadeInUp}
          className="flex items-center font-mono text-sm text-indigo-400 mb-2"
        >
          <div className="flex justify-between w-full m-0">
            <p>Hi, my name is</p>
            <p className="inline-flex items-center gap-1 text-xs text-zinc-500">
              <MapPin className="h-3.5 w-3.5" />
              {profile.location}
            </p>
          </div>
        </motion.div>

        <motion.h1 variants={fadeInUp} className="text-4xl font-bold tracking-tight sm:text-6xl">
          {profile.name}.<span className="mt-2 block text-zinc-400">{profile.heroHeadline}</span>
        </motion.h1>

        <motion.p
          variants={fadeInUp}
          className="max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg"
        >
          {profile.summary}
        </motion.p>

        <motion.div variants={fadeInUp} className="flex flex-wrap items-center gap-4 pt-2">
          <a href="#projects" className="btn-primary">
            View Projects
            <ArrowDownRight className="h-4 w-4" />
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="btn-secondary">
            <GithubIcon className="h-4 w-4" />
            GitHub
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
