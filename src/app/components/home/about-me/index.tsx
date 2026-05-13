'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FaEnvelope, FaGithub, FaLinkedinIn } from "react-icons/fa";


function AboutMe() {
const ref = useRef<HTMLDivElement>(null);
const isInView = useInView(ref, { once: true });

  const bottomAnimation = (index: number) => ({
    initial: { y: '20%', opacity: 0 },
    animate: isInView ? { y: 0, opacity: 1 } : { y: '10%', opacity: 0 },
    transition: { duration: 1, delay: 0.8 + index * 0.3 },
  })

  return(
    <section id='aboutme'>
      <div ref={ref} className='2xl:py-20 py-11'>
        <div className='container'>
            <div className='grid md:grid-cols-2 gap-x-6 gap-y-8 justify-center'>
              <div className='flex items-center flex-col gap-6'>
                <motion.div
                  {...bottomAnimation(0)}
                  className="w-full max-w-md rounded-2xl bg-dark_black text-white p-8 min-h-[420px] flex flex-col justify-between dark:bg-white/5">
                  <div>
                    <p className="text-white/60 dark:text-white/60 mb-4">Core Technologies</p>
                    <div className="flex flex-wrap gap-3">
                      {['Java', 'TypeScript', 'AWS', 'PostgreSQL', 'K8s', 'Microservices'].map((skill) => (
                        <span key={skill} className="rounded-full border border-white/20 px-4 py-2 text-sm">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-white">Cologne, Germany</h4>
                    <p className="mt-3 text-white/70">Backend-focused consultant building cloud-native platforms, automation, and observability for production systems.</p>
                  </div>
                </motion.div>
              </div>
              <motion.div
                  {...bottomAnimation(1)} className='flex flex-col justify-between max-w-xl text-left gap-11 xl:gap-16 border border-dark_black/10 p-6 2xl:p-10 rounded-2xl bg-pale-yellow'>
                <h3 className='text-dark_black'>About <span className='instrument-font italic font-normal dark:text-black/70'>Me!</span></h3>
                <p className='text-lg text-justify text-dark_black leading-relaxed'>
                  Hi, I'm Ioannis, a Full Stack Software Engineer focused on scalable backend systems, microservices, and cloud-native infrastructure.
                  <br/><br/>
                  I own system design, improve performance, and build production-ready observability across distributed platforms. My work emphasizes clean architecture, automation, and pragmatic engineering that makes systems easier to operate and extend.</p>
                   <div className="flex gap-4">
                    <a href="https://github.com/ioannislafiotis" className="text-dark_black/60 dark:text-black/60 hover:text-sky-500 dark:hover:text-sky-400 text-2xl transition" aria-label="GitHub">
                      <FaGithub />
                    </a>
                    <a href="https://www.linkedin.com/in/ioannis-lafiotis" className="text-dark_black/60 dark:text-black/60 hover:text-blue-700 dark:hover:text-blue-400 text-2xl transition" aria-label="LinkedIn">
                      <FaLinkedinIn />
                    </a>
                    <a href="mailto:jannis.lafiotis@gmail.com" className="text-dark_black/60 dark:text-black/60 hover:text-green dark:hover:text-green text-2xl transition" aria-label="Email">
                      <FaEnvelope />
                    </a>
                  </div>
              </motion.div>
            </div>
          </div>
        </div>
    </section>
  )

}

export default AboutMe
