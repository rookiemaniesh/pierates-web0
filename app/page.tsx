'use client'

import { useEffect, useState } from 'react'

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 flex items-center justify-center relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="wave wave1"></div>
        <div className="wave wave2"></div>
        <div className="wave wave3"></div>
      </div>

      {/* Floating treasure chests */}
      <div className="treasure-chest treasure-chest-1">💰</div>
      <div className="treasure-chest treasure-chest-2">🏴‍☠️</div>
      <div className="treasure-chest treasure-chest-3">⚓</div>

      <div className={`text-center z-10 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        {/* Main heading */}
        <div className="mb-8">
          <h1 className="text-6xl md:text-8xl font-bold text-yellow-400 mb-4 pirate-title">
            Pie-Rates
          </h1>
          <div className="text-2xl md:text-3xl text-white font-semibold mb-2">
            🏴‍☠️ Ahoy There, Matey! 🏴‍☠️
          </div>
        </div>

        {/* Coming soon message */}
        <div className="bg-black bg-opacity-50 backdrop-blur-sm rounded-2xl p-8 md:p-12 mx-4 border-2 border-yellow-400 shadow-2xl">
          <h2 className="text-3xl md:text-4xl font-bold text-yellow-400 mb-6">
            We're Building Something Epic!
          </h2>
          <p className="text-lg md:text-xl text-white mb-8 leading-relaxed">
            Our crew of digital pirates is hard at work crafting an adventure 
            that will blow your mind! 🚀
          </p>
          
         

         
        </div>

        {/* Footer */}
        <div className="mt-12 text-white text-sm opacity-75">
          <p>© 2024 Pie-Rates. All rights reserved. | pierates.dev</p>
        </div>
      </div>

      {/* Parallax stars */}
      <div className="stars"></div>
      <div className="stars2"></div>
      <div className="stars3"></div>
    </main>
  )
}
