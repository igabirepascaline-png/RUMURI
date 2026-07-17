'use client'
import { motion, Variants, HTMLMotionProps } from 'motion/react'
import React from 'react'

type AnimatedGroupProps = {
  children: React.ReactNode
  className?: string
  variants?: { container?: Variants; item?: Variants }
} & Omit<HTMLMotionProps<'div'>, 'children'>

const defaultVariants = {
  container: {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
  },
  item: {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  },
}

export function AnimatedGroup({ children, className, variants, ...props }: AnimatedGroupProps) {
  const containerVariants = variants?.container ?? defaultVariants.container
  const itemVariants = variants?.item ?? defaultVariants.item

  return (
    <motion.div
      className={className}
      variants={containerVariants}
      initial='hidden'
      animate='visible'
      {...props}
    >
      {React.Children.map(children, (child, i) => (
        <motion.div key={i} variants={itemVariants}>
          {child}
        </motion.div>
      ))}
    </motion.div>
  )
}
