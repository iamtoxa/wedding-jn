import type { HTMLMotionProps, Variants } from 'motion/react'
import { motion } from 'motion/react'

export const fadeEase = [0.22, 1, 0.36, 1] as const

const directionOffset = {
  up: { y: 32 },
  down: { y: -32 },
  left: { x: 32 },
  right: { x: -32 },
  none: {},
} as const

type Direction = keyof typeof directionOffset

interface FadeInProps extends HTMLMotionProps<'div'> {
  delay?: number
  direction?: Direction
  duration?: number
  once?: boolean
  amount?: number | 'some' | 'all'
  trigger?: 'view' | 'mount'
  distance?: number
}

export function FadeIn({
  children,
  delay = 0,
  direction = 'up',
  duration = 0.75,
  once = true,
  amount = 0.25,
  trigger = 'view',
  distance,
  className,
  ...props
}: FadeInProps) {
  const offset = directionOffset[direction]
  const axis = 'x' in offset ? 'x' : 'y' in offset ? 'y' : null
  const hidden = {
    opacity: 0,
    ...(axis && distance !== undefined
      ? { [axis]: distance }
      : offset),
  }
  const visible = { opacity: 1, x: 0, y: 0 }

  const transition = {
    duration,
    delay,
    ease: fadeEase,
  }

  if (trigger === 'mount') {
    return (
      <motion.div
        initial={hidden}
        animate={visible}
        transition={transition}
        className={className}
        {...props}
      >
        {children}
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={hidden}
      whileInView={visible}
      viewport={{ once, amount, margin: '0px 0px -60px 0px' }}
      transition={transition}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  )
}

interface FadeInStaggerProps extends HTMLMotionProps<'div'> {
  stagger?: number
  delayChildren?: number
  once?: boolean
  amount?: number | 'some' | 'all'
  trigger?: 'view' | 'mount'
}

export function FadeInStagger({
  children,
  stagger = 0.12,
  delayChildren = 0.08,
  once = true,
  amount = 0.2,
  trigger = 'view',
  className,
  ...props
}: FadeInStaggerProps) {
  const variants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren,
      },
    },
  }

  const shared = {
    variants,
    initial: 'hidden' as const,
    className,
    ...props,
  }

  if (trigger === 'mount') {
    return (
      <motion.div animate="visible" {...shared}>
        {children}
      </motion.div>
    )
  }

  return (
    <motion.div
      whileInView="visible"
      viewport={{ once, amount, margin: '0px 0px -60px 0px' }}
      {...shared}
    >
      {children}
    </motion.div>
  )
}

interface FadeInItemProps extends HTMLMotionProps<'div'> {
  direction?: Direction
  distance?: number
  duration?: number
  scale?: number
}

export function FadeInItem({
  children,
  direction = 'up',
  distance,
  duration = 0.65,
  scale = 1,
  className,
  ...props
}: FadeInItemProps) {
  const offset = directionOffset[direction]
  const axis = 'x' in offset ? 'x' : 'y' in offset ? 'y' : null

  const variants: Variants = {
    hidden: {
      opacity: 0,
      scale,
      ...(axis && distance !== undefined
        ? { [axis]: distance }
        : offset),
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      transition: {
        duration,
        ease: fadeEase,
      },
    },
  }

  return (
    <motion.div variants={variants} className={className} {...props}>
      {children}
    </motion.div>
  )
}
