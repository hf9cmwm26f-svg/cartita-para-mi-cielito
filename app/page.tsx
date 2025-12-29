"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Music, Heart, Sparkles } from "lucide-react"
import { useState, useEffect } from "react"

export default function CelloLoveCard() {
  const [isHovered, setIsHovered] = useState(false)
  const [showMessage, setShowMessage] = useState(false)
  const [musicNotes, setMusicNotes] = useState<Array<{ id: number; left: number; delay: number }>>([])

  useEffect(() => {
    // Generate random music notes
    const notes = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
    }))
    setMusicNotes(notes)
  }, [])

  return (
    <main className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background music notes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {musicNotes.map((note) => (
          <div
            key={note.id}
            className="absolute animate-float opacity-10"
            style={{
              left: `${note.left}%`,
              animationDelay: `${note.delay}s`,
              animationDuration: `${8 + Math.random() * 4}s`,
            }}
          >
            <Music className="w-8 h-8 text-primary" />
          </div>
        ))}
      </div>

      <Card
        className="max-w-2xl w-full bg-card/95 backdrop-blur-sm border-2 border-accent/20 shadow-2xl relative overflow-hidden"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Decorative corner elements */}
        <div className="absolute top-0 left-0 w-32 h-32 opacity-10">
          <svg viewBox="0 0 100 100" className="w-full h-full text-primary">
            <path d="M 0,0 L 100,0 L 0,100 Z" fill="currentColor" />
          </svg>
        </div>
        <div className="absolute bottom-0 right-0 w-32 h-32 opacity-10">
          <svg viewBox="0 0 100 100" className="w-full h-full text-primary">
            <path d="M 100,100 L 0,100 L 100,0 Z" fill="currentColor" />
          </svg>
        </div>

        <div className="p-8 md:p-12 relative z-10">
          {/* Header with date */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/80 text-secondary-foreground text-sm font-medium mb-4">
              <Sparkles className="w-4 h-4" />
              <span>29 de Diciembre de 2025</span>
              <Sparkles className="w-4 h-4" />
            </div>
          </div>

          {/* Main Title */}
          <div className="text-center mb-8">
            <h1 className="text-5xl md:text-7xl font-bold text-primary mb-4 tracking-tight leading-tight">
              <span className="block text-balance">Día del</span>
              <span className="block text-balance italic">Violonchelo</span>
            </h1>
          </div>

          {/* Cello illustration */}
          <div className="flex justify-center mb-8 relative">
            <div className={`transition-transform duration-500 ${isHovered ? "scale-110 rotate-2" : "scale-100"}`}>
              <img
                src="/elegant-cello-instrument-musical-warm-tones.jpg"
                alt="Violonchelo"
                className="w-32 h-48 object-contain drop-shadow-2xl"
              />
            </div>
          </div>

          {/* Heart divider */}
          <div className="flex justify-center items-center gap-3 mb-8">
            <div className="h-[1px] w-16 bg-gradient-to-r from-transparent to-accent"></div>
            <Heart className="w-6 h-6 text-accent fill-accent animate-pulse" />
            <div className="h-[1px] w-16 bg-gradient-to-l from-transparent to-accent"></div>
          </div>

          {/* Main message */}
          <div className="text-center space-y-6 mb-8">
            <p className="text-2xl md:text-3xl font-medium text-foreground text-balance leading-relaxed">
              Para el amor de mi vida
            </p>
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto text-balance leading-relaxed">
              Como las cuerdas de un violonchelo que vibran en perfecta armonía, así vibra mi corazón cuando estás
              cerca.
            </p>
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto text-balance leading-relaxed">
              Tu música es la melodía más hermosa que mis oídos han escuchado, y tu amor es la sinfonía que le da
              sentido a mi existencia.
            </p>
          </div>

          {/* Interactive button */}
          <div className="flex justify-center mb-6">
            <Button
              size="lg"
              onClick={() => setShowMessage(!showMessage)}
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              <Music className="w-5 h-5 mr-2" />
              {showMessage ? "Cerrar mensaje" : "Mensaje especial"}
            </Button>
          </div>

          {/* Hidden message reveal */}
          {showMessage && (
            <div className="animate-fadeIn mt-6 p-6 bg-secondary/50 rounded-2xl border border-accent/30">
              <p className="text-center text-lg text-foreground leading-relaxed text-balance">
                En este día tan especial, quiero celebrar no solo tu pasión por la música, sino también el privilegio de
                ser testigo de tu arte y de tu alma. Cada nota que tocas es un regalo para el mundo, pero para mí,
                <span className="font-bold text-primary"> eres tú el regalo más preciado</span>. Te amo más que a las
                palabras, más que a las notas, más que a todo lo que existe.
                <span className="block mt-4 font-semibold text-primary">Feliz Día del Violonchelo, mi amor ❤️🎻</span>
              </p>
            </div>
          )}

          {/* Musical decorative elements */}
          <div className="flex justify-center gap-4 mt-8 opacity-40">
            <span className="text-4xl">♪</span>
            <span className="text-5xl text-primary">♫</span>
            <span className="text-4xl">♪</span>
          </div>
        </div>
      </Card>

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 0.1;
          }
          50% {
            transform: translateY(-100vh) rotate(180deg);
            opacity: 0.1;
          }
          90% {
            opacity: 0.1;
          }
        }
        .animate-float {
          animation: float linear infinite;
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out forwards;
        }
      `}</style>
    </main>
  )
}
