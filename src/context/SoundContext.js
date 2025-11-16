'use client'
import React from 'react'
export const SoundContext = React.createContext(true)

export const SoundProvider = ({ children }) => {
  const [soundEnabled, setSoundEnabled] = React.useState(true)

  const toggleSound = () => {
    setSoundEnabled(!soundEnabled)
  }

  const contextValue = {
    soundEnabled,
    toggleSound
  }

  return (
    <SoundContext.Provider value={contextValue}>
      {children}
    </SoundContext.Provider>
  )
}
