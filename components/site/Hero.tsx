"use client";

import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

interface HeroProps {
  title: string;
  subtitle: string;
  cta: string;
  ctaLink: string;
  stats: string;
  statsLabel: string;
  slides: { id: string; imageUrl: string; alt: string }[];
}

export default function Hero({
  title,
  subtitle,
  cta,
  ctaLink,
  stats,
  statsLabel,
  slides,
}: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center pt-16">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-white -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
              {title}
            </h1>
            <p className="mt-6 text-lg text-gray-600 max-w-lg">{subtitle}</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={ctaLink}
                className="bg-black text-white px-8 py-3.5 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors inline-block"
              >
                {cta}
              </a>
              <div className="text-sm text-gray-500">
                <span className="font-semibold text-black">{stats}</span>{" "}
                {statsLabel}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            {slides.length > 0 ? (
              <Swiper
                modules={[Autoplay, Pagination]}
                autoplay={{ delay: 4000 }}
                pagination={{ clickable: true }}
                loop
                className="rounded-2xl overflow-hidden shadow-2xl aspect-[4/3]"
              >
                {slides.map((slide) => (
                  <SwiperSlide key={slide.id}>
                    <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-100 flex items-center justify-center">
                      {slide.imageUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={slide.imageUrl}
                          alt={slide.alt}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="text-gray-400 text-lg">
                          {slide.alt || "Slide"}
                        </div>
                      )}
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            ) : (
              <div className="rounded-2xl overflow-hidden shadow-2xl aspect-[4/3] bg-gradient-to-br from-gray-900 to-gray-700 flex items-center justify-center">
                <div className="text-center text-white px-8">
                  <p className="text-3xl font-bold">ISOMEET</p>
                  <p className="mt-2 text-gray-300">Connect. Create. Collaborate.</p>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
