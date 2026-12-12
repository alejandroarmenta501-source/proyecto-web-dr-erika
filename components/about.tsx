"use client"

import { useState, useEffect, useRef, type TouchEvent } from "react"
import Image from "next/image"
import { Shield, Heart, Activity } from "lucide-react"

const ABOUT_IMAGES = [
  {
    src: "/images/dra-erika_banner1.jpg",
    alt: "Dra. Erika Zabaleta, médica internista",
  },
  {
    src: "/images/dra-erika_banner2.jpg",
    alt: "Dra. Erika Zabaleta en consulta médica",
  },
  {
    src: "/images/dra-erika_banner3.jpg",
    alt: "Dra. Erika Zabaleta, atención médica preventiva",
  },
]

export function About() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const touchStartX = useRef<number | null>(null)
  const touchStartY = useRef<number | null>(null)

  useEffect(() => {
    if (isPaused) return
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % ABOUT_IMAGES.length)
    }, 4800)
    return () => clearInterval(interval)
  }, [isPaused])

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    setIsPaused(true)
    touchStartX.current = e.touches[0].clientX
    touchStartY.current = e.touches[0].clientY
  }

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current !== null && touchStartY.current !== null) {
      const deltaX = e.changedTouches[0].clientX - touchStartX.current
      const deltaY = e.changedTouches[0].clientY - touchStartY.current
      if (Math.abs(deltaX) > 40 && Math.abs(deltaX) > Math.abs(deltaY)) {
        setCurrentIndex((prev) =>
          deltaX < 0
            ? (prev + 1) % ABOUT_IMAGES.length
            : (prev - 1 + ABOUT_IMAGES.length) % ABOUT_IMAGES.length
        )
      }
    }
    touchStartX.current = null
    touchStartY.current = null
    setIsPaused(false)
  }
  return (
    <section id="sobre-mi" className="py-24 bg-primary/5 scroll-mt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Título en Móvil (visible antes de la foto en pantallas pequeñas) */}
        <div className="block md:hidden mb-8">
          <p className="text-sm uppercase tracking-widest text-primary font-medium mb-3">
            Sobre Mí
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground text-balance leading-tight">
            Medicina Preventiva con Base Científica
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image - Left Column */}
          <div className="relative aspect-[3/4] max-w-md mx-auto w-full">
            <div className="absolute -inset-3 bg-primary/15 rounded-3xl rotate-2 transition-transform" />
            <div
              className="relative h-full w-full overflow-hidden rounded-3xl shadow-md touch-pan-y select-none"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              onTouchCancel={() => setIsPaused(false)}
            >
              <div
                className="flex h-full w-full transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              >
                {ABOUT_IMAGES.map((img, index) => (
                  <div key={img.src} className="relative h-full w-full flex-shrink-0">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      className="object-cover object-[50%_20%]"
                      sizes="(max-w-md) 100vw, 50vw"
                      priority={index === 0}
                    />
                  </div>
                ))}
              </div>

              {/* Indicadores discretos */}
              <div
                className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10 rounded-full bg-black/20 px-2.5 py-1.5 backdrop-blur-sm"
                role="tablist"
                aria-label="Selector de imagen"
              >
                {ABOUT_IMAGES.map((img, index) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => setCurrentIndex(index)}
                    aria-label={`Ver imagen ${index + 1}`}
                    aria-selected={currentIndex === index}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      currentIndex === index
                        ? "w-5 bg-white"
                        : "w-1.5 bg-white/60 hover:bg-white/80"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Content - Right Column */}
          <div className="space-y-6">
            {/* Título en Desktop */}
            <div className="hidden md:block">
              <p className="text-sm uppercase tracking-widest text-primary font-medium mb-3">
                Sobre Mí
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground text-balance leading-tight">
                Medicina Preventiva con Base Científica
              </h2>
            </div>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              Como médica internista con más de diez años de experiencia, entiendo la medicina como el arte de enseñar a vivir mejor. Mi propósito es traducir la ciencia en herramientas prácticas para que tomes el control de tu salud.
            </p>

            <div className="space-y-5 pt-2">
              {/* Anticipación */}
              <div className="flex gap-4">
                <div className="flex-shrink-0 mt-1">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Shield className="h-4 w-4" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground text-base">Anticipación</h3>
                  <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                    No espero a que aparezca la enfermedad; intervengo en sus causas para cambiar su curso.
                  </p>
                </div>
              </div>

              {/* Longevidad Activa */}
              <div className="flex gap-4">
                <div className="flex-shrink-0 mt-1">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Heart className="h-4 w-4" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground text-base">Longevidad Activa</h3>
                  <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                    El objetivo real no es solo sumar años, sino vivirlos con absoluta calidad, autonomía y bienestar.
                  </p>
                </div>
              </div>

              {/* Decisiones Informadas */}
              <div className="flex gap-4">
                <div className="flex-shrink-0 mt-1">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Activity className="h-4 w-4" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground text-base">Decisiones Informadas</h3>
                  <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                    Te acompaño a diseñar una estrategia científica y personalizada para proteger tu presente y asegurar tu futuro.
                  </p>
                </div>
              </div>
            </div>

            {/* Cierre */}
            <div className="pt-6 border-t border-primary/10">
              <p className="italic text-primary font-medium text-lg leading-relaxed">
                "Prevenir no es seguir una lista de consejos; es tomar decisiones cotidianas que transformen tu vida."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
