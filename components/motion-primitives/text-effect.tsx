'use client'
import { motion, Variants, HTMLMotionProps } from 'motion/react'
import React from 'react'

type TextEffectProps = {
  children: string
  per?: 'word' | 'char' | 'line'
  as?: keyof React.JSX.IntrinsicElements
  variants?: { container?: Variants; item?: Variants }
  className?: string
  preset?: 'fade-in-blur' | 'blur' | 'shake' | 'scale' | 'fade' | 'slide'
  delay?: number
  speedReveal?: number
  speedSegment?: number
  trigger?: boolean
  onAnimationComplete?: () => void
  segmentWrapperClassName?: string
} & Omit<HTMLMotionProps<'div'>, 'children'>

const presetVariants: Record<string, { container: Variants; item: Variants }> = {
  'fade-in-blur': {
    container: { hidden: {}, visible: { transition: { staggerChildren: 0.05 } } },
    item: {
      hidden: { opacity: 0, filter: 'blur(12px)', y: 8 },
      visible: { opacity: 1, filter: 'blur(0px)', y: 0, transition: { duration: 0.4 } },
    },
  },
  blur: {
    container: { hidden: {}, visible: { transition: { staggerChildren: 0.05 } } },
    item: {
      hidden: { opacity: 0, filter: 'blur(12px)' },
      visible: { opacity: 1, filter: 'blur(0px)', transition: { duration: 0.4 } },
    },
  },
  fade: {
    container: { hidden: {}, visible: { transition: { staggerChildren: 0.05 } } },
    item: {
      hidden: { opacity: 0 },
      visible: { opacity: 1, transition: { duration: 0.4 } },
    },
  },
  scale: {
    container: { hidden: {}, visible: { transition: { staggerChildren: 0.05 } } },
    item: {
      hidden: { opacity: 0, scale: 0 },
      visible: { opacity: 1, scale: 1, transition: { duration: 0.4 } },
    },
  },
  slide: {
    container: { hidden: {}, visible: { transition: { staggerChildren: 0.05 } } },
    item: {
      hidden: { opacity: 0, y: 20 },
      visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
    },
  },
  shake: {
    container: { hidden: {}, visible: { transition: { staggerChildren: 0.05 } } },
    item: {
      hidden: { x: 0 },
      visible: { x: [-5, 5, -5, 5, 0], transition: { duration: 0.4 } },
    },
  },
}

export function TextEffect({
  children,
  per = 'word',
  as = 'p',
  variants,
  className,
  preset = 'fade-in-blur',
  delay = 0,
  speedSegment = 0.3,
  trigger = true,
  onAnimationComplete,
  segmentWrapperClassName,
  ...props
}: TextEffectProps) {
  const selectedVariants = variants ?? presetVariants[preset]

  const containerVariants: Variants = {
    ...selectedVariants.container,
    visible: {
      ...(selectedVariants.container.visible as object),
      transition: {
        staggerChildren: speedSegment,
        delayChildren: delay,
      },
    },
  }

  const segments =
    per === 'line'
      ? children.split('\n')
      : per === 'word'
        ? children.split(' ')
        : children.split('')

  const MotionTag = motion[as as keyof typeof motion] as typeof motion.p

  return (
    <MotionTag
      className={className}
      variants={containerVariants}
      initial='hidden'
      animate={trigger ? 'visible' : 'hidden'}
      onAnimationComplete={onAnimationComplete}
      {...(props as HTMLMotionProps<'p'>)}
    >
      {segments.map((segment, i) => (
        <motion.span
          key={i}
          variants={selectedVariants.item}
          className={segmentWrapperClassName}
          style={{ display: 'inline-block', whiteSpace: per === 'word' ? 'pre' : undefined }}
        >
          {segment}
          {per === 'word' && i < segments.length - 1 ? ' ' : ''}
        </motion.span>
      ))}
    </MotionTag>
  )
}
