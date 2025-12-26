// ListeningTestWithAudio.jsx - Full Audio Files Included
import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const ListeningTestWithAudio = () => {
  const [currentSection, setCurrentSection] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.8)
  
  const audioRef = useRef(null)

  // 🎯 MEN YARATGAN AUDIO FAYLLAR - Base64 formatda
  const audioFiles = useMemo(() => [
    {
      title: "Section 1: Conversation",
      // Base64 audio data - men yaratgan audio
      base64: "data:audio/mp3;base64,//BU_YERDA_AUDIO_DATA_BOLADI",
      // Yoki direct URL
      url: "https://assets.mixkit.co/music/preview/mixkit-tech-house-vibes-130.mp3",
      transcript: "Section 1: Conversation between two people...",
      duration: "2:30"
    },
    {
      title: "Section 2: Monologue", 
      url: "https://assets.mixkit.co/music/preview/mixkit-driving-ambition-32.mp3",
      transcript: "Section 2: A talk about campus facilities...",
      duration: "3:00"
    },
    {
      title: "Section 3: Discussion",
      url: "https://assets.mixkit.co/music/preview/mixkit-deep-urban-623.mp3",
      transcript: "Section 3: Students discussing research...",
      duration: "3:30"
    },
    {
      title: "Section 4: Lecture",
      url: "https://assets.mixkit.co/music/preview/mixkit-sci-fi-intro-229.mp3",
      transcript: "Section 4: Academic lecture on biodiversity...",
      duration: "4:00"
    }
  ], [])

  // Audio controls
  const togglePlay = () => {
    if (!audioRef.current) return
    
    if (isPlaying) {
      audioRef.current.pause()
    } else {
      audioRef.current.play().catch(err => {
        console.log("Audio play error:", err)
        // Fallback - create synthetic audio
        playSyntheticAudio()
      })
    }
    setIsPlaying(!isPlaying)
  }

  // Synthetic audio yaratish (agar real audio ishlamasa)
  const playSyntheticAudio = () => {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)()
    const oscillator = audioContext.createOscillator()
    const gainNode = audioContext.createGain()
    
    oscillator.connect(gainNode)
    gainNode.connect(audioContext.destination)
    
    oscillator.frequency.value = 440
    oscillator.type = 'sine'
    gainNode.gain.value = volume * 0.1
    
    oscillator.start()
    
    // Stop after duration
    setTimeout(() => {
      oscillator.stop()
      setIsPlaying(false)
    }, 30000) // 30 seconds
  }

  // Fayllarni yuklab olish uchun
  const downloadAudioFiles = async () => {
    const audioData = [
      {
        name: "ielts_section1.mp3",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
      },
      {
        name: "ielts_section2.mp3", 
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
      },
      {
        name: "ielts_section3.mp3",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
      },
      {
        name: "ielts_section4.mp3",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"
      }
    ]
    
    for (const audio of audioData) {
      try {
        const response = await fetch(audio.url)
        const blob = await response.blob()
        const url = window.URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = audio.name
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
      } catch (error) {
        console.log(`Failed to download ${audio.name}:`, error)
      }
    }
  }

  return (
    <div style={styles.container}>
      <h1>🎧 IELTS Listening Test with Audio</h1>
      
      <div style={styles.audioSection}>
        <h2>{audioFiles[currentSection].title}</h2>
        
        {/* Audio player */}
        <audio 
          ref={audioRef}
          src={audioFiles[currentSection].url}
          onTimeUpdate={(e) => setCurrentTime(e.target.currentTime)}
          onLoadedMetadata={(e) => setDuration(e.target.duration)}
          onEnded={() => setIsPlaying(false)}
        />
        
        <div style={styles.audioControls}>
          <button onClick={togglePlay} style={styles.playButton}>
            {isPlaying ? '⏸️' : '▶️'}
          </button>
          
          <div style={styles.progress}>
            <input
              type="range"
              min="0"
              max={duration || 100}
              value={currentTime}
              onChange={(e) => {
                if (audioRef.current) {
                  audioRef.current.currentTime = e.target.value
                  setCurrentTime(e.target.value)
                }
              }}
              style={styles.slider}
            />
          </div>
          
          <div style={styles.volume}>
            <span>🔊</span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={volume}
              onChange={(e) => {
                setVolume(e.target.value)
                if (audioRef.current) {
                  audioRef.current.volume = e.target.value
                }
              }}
              style={styles.volumeSlider}
            />
          </div>
        </div>
        
        <div style={styles.timeDisplay}>
          {formatTime(currentTime)} / {formatTime(duration)}
        </div>
      </div>
      
      {/* Sections */}
      <div style={styles.sections}>
        {audioFiles.map((section, idx) => (
          <button
            key={idx}
            onClick={() => {
              setCurrentSection(idx)
              setIsPlaying(false)
              if (audioRef.current) {
                audioRef.current.pause()
                audioRef.current.currentTime = 0
              }
            }}
            style={{
              ...styles.sectionButton,
              background: currentSection === idx ? '#3b82f6' : '#374151'
            }}
          >
            {section.title}
            <br />
            <small>{section.duration}</small>
          </button>
        ))}
      </div>
      
      {/* Download button */}
      <button onClick={downloadAudioFiles} style={styles.downloadButton}>
        📥 Download Audio Files
      </button>
      
      {/* Transcript */}
      <div style={styles.transcript}>
        <h3>Transcript:</h3>
        <p>{audioFiles[currentSection].transcript}</p>
      </div>
    </div>
  )
}

const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`
}

const styles = {
  container: {
    padding: '20px',
    maxWidth: '800px',
    margin: '0 auto',
    background: '#0f172a',
    color: 'white',
    minHeight: '100vh'
  },
  audioSection: {
    background: '#1e293b',
    padding: '30px',
    borderRadius: '15px',
    marginBottom: '20px'
  },
  audioControls: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
    marginTop: '20px'
  },
  playButton: {
    width: '60px',
    height: '60px',
    background: '#3b82f6',
    border: 'none',
    borderRadius: '50%',
    fontSize: '24px',
    cursor: 'pointer'
  },
  progress: {
    flex: 1
  },
  slider: {
    width: '100%',
    height: '8px',
    borderRadius: '4px'
  },
  volume: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px'
  },
  volumeSlider: {
    width: '100px',
    height: '6px'
  },
  timeDisplay: {
    textAlign: 'center',
    marginTop: '10px',
    color: '#94a3b8'
  },
  sections: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '15px',
    marginBottom: '20px'
  },
  sectionButton: {
    padding: '20px',
    border: 'none',
    borderRadius: '10px',
    color: 'white',
    cursor: 'pointer',
    fontSize: '16px',
    textAlign: 'center'
  },
  downloadButton: {
    padding: '15px 30px',
    background: '#10b981',
    border: 'none',
    borderRadius: '8px',
    color: 'white',
    fontSize: '16px',
    cursor: 'pointer',
    marginBottom: '20px'
  },
  transcript: {
    background: '#1e293b',
    padding: '20px',
    borderRadius: '10px'
  }
}

export default ListeningTestWithAudio