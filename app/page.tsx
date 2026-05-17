"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./page.module.css";

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: { x: number; y: number; vx: number; vy: number; size: number; opacity: number }[] = [];
    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.5 + 0.1,
      });
    }

    let animId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(192, 166, 120, ${p.opacity})`;
        ctx.fill();
      });
      animId = requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className={styles.root}>
      <canvas ref={canvasRef} className={styles.canvas} />
      <div className={styles.decoNumber}>KAL</div>

      <header className={styles.header}>
        <span className={styles.logoMark}>Kyle Adrian Liwanag</span>
        <nav className={styles.nav}>
          <a href="#" className={styles.navLink}>Work</a>
          <a href="#" className={styles.navLink}>About</a>
          <a href="#" className={styles.navLink}>Contact</a>
        </nav>
      </header>

      <main className={styles.main}>
        <p className={styles.eyebrow}>Welcome</p>
        <h1 className={styles.heading}>
          Hello, I&apos;m<br />
          <span className={styles.headingEm}>Kyle Adrian</span>
        </h1>
        <p className={styles.tagline}>
          This is the homepage — a space where ideas take shape and projects
          come to life. Explore what&apos;s been built.
        </p>
        <div className={styles.ctaRow}>
          <a href="#" className={styles.btnPrimary}>View My Work</a>
          <a href="#" className={styles.btnGhost}>Get in Touch</a>
        </div>
      </main>

      <footer className={styles.footer}>
        <span className={styles.footerCopy}>© {new Date().getFullYear()} Kyle Adrian Liwanag</span>
        <span className={styles.statusDot}>Available for projects</span>
      </footer>
    </div>
  );
}
