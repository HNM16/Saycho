"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Heart } from "lucide-react"

export default function RomanticEnvelopePage() {
  const [showEnvelope, setShowEnvelope] = useState(false)
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false)
  const [showButton, setShowButton] = useState(true)

  const handleButtonClick = () => {
    setShowButton(false)
    setShowEnvelope(true)
  }

  const handleEnvelopeClick = () => {
    if (!isEnvelopeOpen) {
      setIsEnvelopeOpen(true)
    }
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-background flex items-center justify-center">
      {/* Animated starry background */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `twinkle ${2 + Math.random() * 3}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}

        {/* Floating hearts */}
        {[...Array(8)].map((_, i) => (
          <Heart
            key={`heart-${i}`}
            className="absolute text-pink-300/20"
            size={20 + Math.random() * 30}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${3 + Math.random() * 2}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      {/* Click Me Button */}
      {showButton && (
        <div className="relative z-10 animate-in fade-in duration-1000">
          <Button
            onClick={handleButtonClick}
            size="lg"
            className="text-2xl px-12 py-8 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold shadow-2xl transition-all duration-300 hover:scale-110"
            style={{
              animation: "pulseGlow 2s ease-in-out infinite",
            }}
          >
            <Heart className="mr-3 animate-pulse" size={28} />
            Click Me
            <Heart className="ml-3 animate-pulse" size={28} />
          </Button>
        </div>
      )}

      {/* Envelope */}
      {showEnvelope && (
        <div
          className="relative z-20 cursor-pointer"
          onClick={handleEnvelopeClick}
          style={{
            animation: "fallFromSky 2s ease-out forwards",
            perspective: "1000px",
          }}
        >
          <div className="relative w-80 h-56">
            {/* Envelope body */}
            <div className="absolute inset-0 bg-gradient-to-br from-pink-200 to-pink-300 rounded-lg shadow-2xl border-4 border-pink-400">
              {/* Decorative heart seal */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <Heart className="text-red-400 fill-red-400" size={48} />
              </div>
            </div>

            {/* Envelope flap */}
            <div
              className="absolute top-0 left-0 w-full h-32 bg-gradient-to-br from-pink-300 to-pink-400 origin-top border-4 border-pink-400 shadow-xl"
              style={{
                clipPath: "polygon(0 0, 50% 60%, 100% 0)",
                animation: isEnvelopeOpen ? "openEnvelope 1s ease-out forwards" : "none",
                transformStyle: "preserve-3d",
              }}
            >
              <div className="absolute top-4 left-1/2 -translate-x-1/2">
                <Heart className="text-red-300 fill-red-300" size={24} />
              </div>
            </div>

            {/* Letter inside */}
            {isEnvelopeOpen && (
              <div
                className="absolute top-8 left-1/2 -translate-x-1/2 w-128 bg-white rounded-lg shadow-2xl p-8 border-2 border-pink-200"
                style={{
                  animation: "revealLetter 1s ease-out 0.5s forwards",
                  opacity: 0,
                }}
              >
                <div className="text-center space-y-4">
                  <Heart className="mx-auto text-pink-500 fill-pink-500 animate-pulse" size={32} />
                  <p
                    className="text-sm font-serif leading-relaxed"
                    style={{ color: "deeppink" }}
                    contentEditable
                    suppressContentEditableWarning
                  >
                   Прости меня.
                    Сегодня я обидел тебя, накричав и повысив голос во время разговора.
                     Больше такого не будет. <br />
                      Сейчас я на работе, но не могу сосредоточиться, потому что думаю о тебе. <br />
Прости меня ещё раз, я не оправдал твоих ожиданий, но завтра всё исправлю, обязательно, обещаю.
Я бы хотел написать «люблю тебя», но понимаю, что ты пока не разрешаешь.

                   <br /> <br /> <p>С любовью,
N
Для Sayora</p>
                  </p>
                  <div className="flex justify-center gap-2 pt-4">
                    <Heart className="text-pink-400 fill-pink-400" size={16} />
                    <Heart className="text-pink-500 fill-pink-500" size={20} />
                    <Heart className="text-pink-400 fill-pink-400" size={16} />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Hover hint */}
          {!isEnvelopeOpen && (
            <p className="text-center mt-6 text-foreground/80 text-sm animate-pulse">
              Click the envelope to open it ✨
            </p>
          )}
        </div>
      )}
    </main>
  )
}
