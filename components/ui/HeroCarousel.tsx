"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";

const images = [
    "/images/ispeak1.jpeg",
    "/images/ispeak2.jpeg",
    "/images/ispeak3.jpeg",
    "/images/ispeak4.jpeg",
    "/images/ispeak5.jpeg",
];

export default function HeroCarousel() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [direction, setDirection] = useState(0); // -1 for left, 1 for right

    const nextSlide = useCallback(() => {
        setDirection(1);
        setCurrentIndex((prev) => (prev + 1) % images.length);
    }, []);

    useEffect(() => {
        const timer = setInterval(nextSlide, 7000); // Slower interval (7 seconds)
        return () => clearInterval(timer);
    }, [nextSlide]);

    const variants: Variants = {
        enter: (direction: number) => ({
            x: direction > 0 ? "20%" : "-20%",
            opacity: 0,
            scale: 1.05,
        }),
        center: {
            x: 0,
            opacity: 1,
            scale: 1,
            transition: {
                x: { duration: 0.8, ease: [0.4, 0, 0.2, 1] },
                opacity: { duration: 0.8, ease: "easeInOut" },
                scale: { duration: 1.0, ease: [0.4, 0, 0.2, 1] },
            },
        },
        exit: (direction: number) => ({
            x: direction < 0 ? "20%" : "-20%",
            opacity: 0,
            scale: 1.05,
            transition: {
                x: { duration: 0.8, ease: [0.4, 0, 0.2, 1] },
                opacity: { duration: 0.8, ease: "easeInOut" },
                scale: { duration: 1.0, ease: [0.4, 0, 0.2, 1] },
            },
        }),
    };

    return (
        <section className="relative h-[80vh] w-full overflow-hidden bg-black">
            {/* Images */}
            <div className="relative h-full w-full">
                <AnimatePresence initial={false} custom={direction}>
                    <motion.div
                        key={currentIndex}
                        custom={direction}
                        variants={variants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        className="absolute inset-0 h-full w-full"
                    >
                        <Image
                            src={images[currentIndex]}
                            alt={`Slide ${currentIndex + 1}`}
                            fill
                            priority
                            className="object-cover"
                            style={{ objectPosition: 'center 25%' }}
                        />
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Professional Overlays */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black/90" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40" />

            {/* Decorative Border Overlay */}
            <div className="absolute inset-4 border border-gold/10 pointer-events-none" />
            <div className="absolute inset-8 border border-gold/5 pointer-events-none" />

            {/* Indicators */}
            <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 gap-3">
                {images.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => {
                            if (index === currentIndex) return;
                            setDirection(index > currentIndex ? 1 : -1);
                            setCurrentIndex(index);
                        }}
                        className={cn(
                            "h-1.5 transition-all duration-700 rounded-full",
                            currentIndex === index ? "w-8 bg-gold" : "w-2 bg-white/30 hover:bg-white/50"
                        )}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>

            {/* Bottom Corner Accent */}
            <div className="absolute bottom-0 right-0 p-8 pointer-events-none opacity-20">
                <div className="font-glacial text-4xl font-bold tracking-tighter text-gold select-none">
                    iSPEAK
                </div>
            </div>
        </section>
    );
}
