"use client";

import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';

interface CardProps extends HTMLMotionProps<"div"> {
  glass?: boolean;
}

export default function Card({ className, glass = false, children, ...props }: CardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      className={cn(
        "rounded-2xl p-6 shadow-sm border",
        glass ? "glass" : "bg-white border-cream-dark shadow-md",
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}
