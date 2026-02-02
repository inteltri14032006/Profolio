import React from 'react';
import { motion } from 'framer-motion';
interface SectionProps {
  id: string;
  className?: string;
  children: ReactNode;
  noPadding?: boolean;
}
export function Section({
  id,
  className = '',
  children,
  noPadding = false
}: SectionProps) {
  return (
    <section
      id={id}
      className={`relative w-full overflow-hidden ${noPadding ? '' : 'py-20 md:py-32'} ${className}`}>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {children}
      </div>
    </section>);

}