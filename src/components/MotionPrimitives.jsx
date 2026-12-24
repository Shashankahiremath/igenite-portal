import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useSpring, useInView, useMotionValue, animate } from 'motion/react';
import { CIVIC_EASE } from '../utils/motionConstants';

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001
  });

  return (
    <motion.div
      aria-hidden="true"
      className="no-print scroll-progress-bar"
      style={{ scaleX, transformOrigin: '0% 50%' }}
    />
  );
}

export function FadeInView({ children, delay = 0, y = 14, className, style }) {
  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.04 }}
      transition={{ duration: 0.38, delay, ease: CIVIC_EASE }}
    >
      {children}
    </motion.div>
  );
}

function OdometerDigit({ digit, delay = 0, active }) {
  const num = Number(digit);
  return (
    <span
      aria-hidden="true"
      style={{
        display: 'inline-block',
        overflow: 'hidden',
        height: '1.15em',
        lineHeight: '1.15em',
        verticalAlign: 'bottom',
        width: '0.62em',
        textAlign: 'center'
      }}
    >
      <motion.span
        initial={{ y: '0em' }}
        animate={{ y: active ? `-${num * 1.15}em` : '0em' }}
        transition={{
          duration: 0.78 + num * 0.04,
          delay,
          ease: CIVIC_EASE
        }}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center'
        }}
      >
        {DIGITS.map((d) => (
          <span key={d} style={{ height: '1.15em', lineHeight: '1.15em', display: 'block' }}>
            {d}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

export function Odometer({ value, baseDelay = 0.05 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const text = String(value);
  const chars = text.split('');
  const nodes = [];
  let digitIndex = 0;
  for (let idx = 0; idx < chars.length; idx += 1) {
    const ch = chars[idx];
    if (ch >= '0' && ch <= '9') {
      const delay = baseDelay + digitIndex * 0.065;
      digitIndex += 1;
      nodes.push(<OdometerDigit key={`${idx}-${ch}`} digit={ch} delay={delay} active={inView} />);
    } else {
      nodes.push(
        <span key={`${idx}-${ch}`} aria-hidden="true" style={{ lineHeight: '1.15em', whiteSpace: 'pre' }}>
          {ch}
        </span>
      );
    }
  }

  return (
    <span
      ref={ref}
      aria-label={text}
      style={{
        display: 'inline-flex',
        alignItems: 'baseline',
        justifyContent: 'center',
        fontVariantNumeric: 'tabular-nums',
        lineHeight: 1.15
      }}
    >
      {nodes}
    </span>
  );
}

export function AnimatedNumber({ value, duration = 0.85, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const motionVal = useMotionValue(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(motionVal, value, {
      duration,
      ease: CIVIC_EASE,
      onUpdate: (latest) => {
        if (ref.current) {
          ref.current.textContent = `${Math.round(latest)}${suffix}`;
        }
      }
    });
    return () => controls.stop();
  }, [inView, value, duration, suffix, motionVal]);

  return (
    <span ref={ref} style={{ fontVariantNumeric: 'tabular-nums' }}>
      {Math.round(value)}{suffix}
    </span>
  );
}
