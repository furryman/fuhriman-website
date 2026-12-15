'use client'

import dynamic from 'next/dynamic'
import Image from 'next/image'
import MagneticButton from '@/components/MagneticButton'
import styles from './Hero.module.css'

const HeroScene = dynamic(() => import('./HeroScene'), { ssr: false, loading: () => null })

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.heroContent}`}>
        <div className={styles.textColumn}>
          <p className={styles.greeting}>Hi, my name is</p>
          <h1 className={`${styles.name} gradient-text`}>Adam Fuhriman</h1>
          <h2 className={styles.tagline}>From code to cloud, automated.</h2>
          <p className={styles.description}>
            The best infrastructure is the kind nobody has to think about. I&apos;ve spent 6+ years
            in DevOps building the pipelines, Kubernetes platforms and monitoring that let
            developers ship without worrying about what runs underneath.
          </p>
          <div className={styles.cta}>
            <MagneticButton href="#contact" className="btn">
              Get in Touch
            </MagneticButton>
            <MagneticButton href="#projects" className={styles.secondary}>
              View My Work
            </MagneticButton>
            <MagneticButton href="/how-its-built" className={styles.secondary}>
              How I Built This
            </MagneticButton>
          </div>
        </div>
        <div className={styles.heroVisual}>
          {/* Headshot — always visible on tablet+ */}
          <div className={styles.headshotLayer}>
            <Image
              src="/headshot.jpg"
              alt="Adam Fuhriman"
              width={300}
              height={300}
              className={styles.headshot}
              priority
            />
          </div>
          {/* 3D cluster — desktop-only ambient layer behind headshot */}
          <div className={styles.clusterLayer} aria-hidden="true">
            <HeroScene />
          </div>
        </div>
      </div>
    </section>
  )
}
