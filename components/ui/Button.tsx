import React from 'react';
import { motion } from 'framer-motion';
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  children: ReactNode;
  href?: string;
}
export function Button({
  variant = 'primary',
  children,
  className = '',
  href,
  ...props
}: ButtonProps) {
  const baseStyles =
  'inline-flex items-center justify-center px-6 py-3 rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-950 disabled:opacity-50 disabled:pointer-events-none';
  const variants = {
    primary: 'bg-cyan-500 text-slate-950 hover:bg-cyan-400 focus:ring-cyan-500',
    secondary:
    'bg-slate-800 text-slate-200 hover:bg-slate-700 focus:ring-slate-500',
    outline:
    'border border-slate-700 text-slate-300 hover:border-cyan-500/50 hover:text-cyan-400 hover:bg-cyan-950/10 focus:ring-cyan-500'
  };
  const combinedClassName = `${baseStyles} ${variants[variant]} ${className}`;
  if (href) {
    return (
      <motion.a
        href={href}
        className={combinedClassName}
        whileHover={{
          scale: 1.02
        }}
        whileTap={{
          scale: 0.98
        }}>

        {children}
      </motion.a>);

  }
  return (
    <motion.button
      className={combinedClassName}
      whileHover={{
        scale: 1.02
      }}
      whileTap={{
        scale: 0.98
      }}
      {...props}>

      {children}
    </motion.button>);

}