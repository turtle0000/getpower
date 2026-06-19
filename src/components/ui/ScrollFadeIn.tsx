"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ScrollFadeInProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    delay?: number;
}

export function ScrollFadeIn({ children, className, delay = 0, ...props }: ScrollFadeInProps) {
    return (
        <motion.div
            {...props}
            className={cn(className)}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.65, ease: "easeOut", delay }}
        >
            {children}
        </motion.div>
    );
}
