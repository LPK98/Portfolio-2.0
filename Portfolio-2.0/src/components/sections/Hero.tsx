import { motion, type Variants } from 'framer-motion'
import { ArrowDown, Download, Mail } from 'lucide-react'
import { profile } from '../../data/profile'
import { AvatarStage } from './AvatarStage'

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
}

const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
}

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-heading" className="relative flex min-h-svh items-center overflow-hidden pb-16 pt-28 lg:pb-10 lg:pt-24">
      <div className="shell grid items-center gap-14 lg:grid-cols-[11fr_9fr] lg:gap-8">
        <motion.div variants={container} initial="hidden" animate="show" className="relative z-10 text-center lg:text-left">
          <motion.h1
            id="hero-heading"
            variants={item}
            className="text-[clamp(2.6rem,5.6vw,6.25rem)] font-extrabold tracking-[-0.015em] [font-stretch:90%]"
          >
            <span className="block text-white/90">Hello, I&rsquo;m</span>
            <span className="text-gradient text-gradient-animated block pb-2">{profile.shortName}.</span>
          </motion.h1>

          <motion.div variants={item} className="mt-4 flex flex-col items-center gap-1 lg:items-start">
            <p className="font-display text-2xl font-semibold text-white [font-stretch:90%] sm:text-[1.7rem]">{profile.title}</p>
            <p className="text-sm font-medium text-mist">{profile.secondaryTitle}</p>
          </motion.div>

          <motion.p variants={item} className="mx-auto mt-6 max-w-xl text-[1.05rem] leading-relaxed text-mist lg:mx-0 2xl:max-w-2xl 2xl:text-lg">
            {profile.heroIntro}
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <a href="#projects" className="btn btn-primary w-full sm:w-auto">
              <ArrowDown aria-hidden="true" className="size-4" />
              See my projects
            </a>
            <a href="#contact" className="btn btn-ghost w-full sm:w-auto">
              <Mail aria-hidden="true" className="size-4" />
              Get in touch
            </a>
            <a href={profile.cv.url} download={profile.cv.fileName} className="btn btn-ghost w-full sm:w-auto">
              <Download aria-hidden="true" className="size-4" />
              Download CV
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex justify-center"
        >
          <AvatarStage />
        </motion.div>
      </div>
    </section>
  )
}
