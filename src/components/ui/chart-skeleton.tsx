import React from "react";
import { motion } from "@/lib/motion";

export const ChartSkeleton: React.FC<{ height?: number; className?: string }> = ({ height = 320, className }) => (
  <motion.div
    className={`w-full flex items-center justify-center bg-muted rounded-lg overflow-hidden relative ${className || ""}`}
    style={{ height }}
    initial={{ opacity: 0.5 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
  >
    <motion.div
      className="absolute left-0 top-0 h-full w-1/3 bg-gradient-to-r from-transparent via-[hsl(var(--clay-orange)/0.15)] to-transparent"
      initial={{ x: "-100%" }}
      animate={{ x: "200%" }}
      transition={{ duration: 1.6, repeat: Infinity }}
    />
    <div className="w-2/3 h-2/3 bg-muted-foreground/10 rounded-xl animate-pulse" />
  </motion.div>
);
