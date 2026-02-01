'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useState } from 'react';

interface ProjectCardProps {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  isActive: boolean;
  problemType: string;
  algorithms: string[];
  features: string[];
}

export function ProjectCard({
  id,
  title,
  subtitle,
  image,
  isActive,
  problemType,
  algorithms,
  features,
}: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const cardContent = (
    <motion.div
      className="relative h-80 rounded-xl overflow-hidden group"
      onHoverStart={() => isActive && setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={isActive ? { y: -8 } : {}}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
      {/* Background with gradient and image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${image})`,
          opacity: isHovered ? 0.4 : 0.6,
        }}
      />

      {/* Gradient overlay */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-primary/20 via-primary/10 to-accent/20"
        animate={{
          opacity: isHovered ? 1 : 0.5,
        }}
        transition={{ duration: 0.3 }}
      />

      {/* Glass morphism base */}
      <div className="absolute inset-0 bg-card/80 backdrop-blur-sm border border-border/50" />

      {/* Content container */}
      <motion.div
        className="relative h-full flex flex-col justify-between p-6"
        animate={{
          opacity: isHovered ? 0 : 1,
        }}
        transition={{ duration: 0.3 }}
      >
        <div>
          <h3 className="text-xl font-bold text-foreground mb-2">{title}</h3>
          <p className="text-sm text-muted-foreground">{subtitle}</p>
        </div>

        {!isActive && (
          <div className="flex items-center justify-center">
            <span className="text-xs font-semibold text-muted-foreground bg-muted px-3 py-1 rounded-full">
              Coming Soon
            </span>
          </div>
        )}
      </motion.div>

      {/* Hover overlay content */}
      {isActive && (
        <motion.div
          className="absolute inset-0 flex flex-col justify-between p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <div>
            <div className="inline-block mb-4">
              <span className="text-xs font-semibold text-accent bg-primary/30 px-3 py-1 rounded-full backdrop-blur-sm">
                {problemType}
              </span>
            </div>
            <h3 className="text-xl font-bold text-foreground mb-4">{title}</h3>
          </div>

          <div className="space-y-3">
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase mb-2">
                Algorithms
              </p>
              <div className="flex flex-wrap gap-2">
                {algorithms.map((algo) => (
                  <span
                    key={algo}
                    className="text-xs px-2 py-1 bg-primary/40 text-foreground rounded border border-primary/50"
                  >
                    {algo}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase mb-2">
                Features
              </p>
              <div className="flex flex-wrap gap-2">
                {features.map((feature) => (
                  <span
                    key={feature}
                    className="text-xs px-2 py-1 bg-accent/40 text-foreground rounded border border-accent/50"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Disabled state indicator */}
      {!isActive && (
        <div className="absolute inset-0 bg-black/40" />
      )}
    </motion.div>
  );

  if (isActive) {
    return (
      <Link href={`/projects/${id}`} className="block">
        {cardContent}
      </Link>
    );
  }

  return cardContent;
}
