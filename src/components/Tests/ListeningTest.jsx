// src/components/Tests/ListeningTest.jsx
import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react'
import { useTests } from './TestContext'
import { motion, AnimatePresence } from 'framer-motion'

const CompleteListeningTest = ({ test }) => {
  const { submitTest } = useTests()
  
  // State Management
  const [currentSection, setCurrentSection] = useState(0)
  const [answers, setAnswers] = useState({})
  const [isPlaying, setIsPlaying] = useState(false)
  const [audioProgress, setAudioProgress] = useState(0)
  const [audioDuration, setAudioDuration] = useState(0)
  const [currentTime, setCurrentTime] = useState(0)
  const [volume, setVolume] = useState(80) // 0-100%
  const [isMuted, setIsMuted] = useState(false)
  const [showTranscript, setShowTranscript] = useState(false)
  const [testStarted, setTestStarted] = useState(false)
  const [timeRemaining, setTimeRemaining] = useState(40 * 60) // 40 minutes total
  const [playbackSpeed, setPlaybackSpeed] = useState(1.0)
  const [audioLoaded, setAudioLoaded] = useState(false)
  const [loadingError, setLoadingError] = useState(false)
  
  // Refs
  const audioRef = useRef(null)
  const timerRef = useRef(null)
  const progressIntervalRef = useRef(null)

  // ✅ REAL LOCAL AUDIO FILES - Public papkasida
  const audioFiles = useMemo(() => [
    // Section 1 - Conversation
    {
      url: '/audio/ielts_section1.mp3',
      duration: '7:30',
      title: 'Section 1: Conversation',
      accent: 'British',
      type: 'Form Completion',
      size: '3.2 MB'
    },
    // Section 2 - Monologue  
    {
      url: '/audio/ielts_section2.mp3',
      duration: '7:30', 
      title: 'Section 2: Monologue',
      accent: 'Australian',
      type: 'Multiple Choice',
      size: '3.5 MB'
    },
    // Section 3 - Conversation
    {
      url: '/audio/ielts_section3.mp3',
      duration: '7:30',
      title: 'Section 3: Conversation',
      accent: 'American',
      type: 'Matching',
      size: '3.8 MB'
    },
    // Section 4 - Lecture
    {
      url: '/audio/ielts_section4.mp3',
      duration: '7:30',
      title: 'Section 4: Lecture',
      accent: 'British',
      type: 'Summary Completion',
      size: '4.1 MB'
    }
  ], [])

  // ✅ To'liq IELTS Questions Database - 40 ta savol
  const questionsDatabase = useMemo(() => [
    // SECTION 1 - 10 questions
    [
      {
        id: 1,
        type: 'form',
        instruction: 'Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.',
        question: 'Complete the registration form below.',
        fields: [
          { label: 'Full Name:', placeholder: 'e.g., John Smith' },
          { label: 'Date of Birth:', placeholder: 'DD/MM/YYYY' },
          { label: 'Email Address:', placeholder: '' },
          { label: 'Phone Number:', placeholder: '' },
          { label: 'Preferred Time:', placeholder: 'e.g., Morning' }
        ],
        correctAnswers: ['John Smith', '15/05/1990', 'john@email.com', '07123456789', 'Morning']
      },
      {
        id: 2,
        type: 'multiple-choice',
        question: 'What type of accommodation is the man looking for?',
        options: ['Studio apartment', 'Shared flat', 'Family house', 'Student dormitory'],
        correctAnswer: 0
      },
      {
        id: 3,
        type: 'note',
        question: 'Complete the notes below.',
        text: 'Rent includes: ________, water, and ________',
        correctAnswer: 'electricity internet'
      },
      {
        id: 4,
        type: 'multiple-choice',
        question: 'How long does the man want to rent for?',
        options: ['3 months', '6 months', '9 months', '1 year'],
        correctAnswer: 1
      },
      {
        id: 5,
        type: 'form',
        question: 'Complete the booking details.',
        fields: [
          { label: 'Check-in Date:', placeholder: '' },
          { label: 'Check-out Date:', placeholder: '' },
          { label: 'Room Type:', placeholder: '' }
        ],
        correctAnswers: ['15th June', '30th June', 'Double room']
      },
      {
        id: 6,
        type: 'multiple-choice',
        question: 'Which payment method does the customer prefer?',
        options: ['Credit card', 'Bank transfer', 'Cash', 'PayPal'],
        correctAnswer: 2
      },
      {
        id: 7,
        type: 'note',
        question: 'Write ONE WORD ONLY for each answer.',
        text: 'The apartment has a ________ view and ________ parking',
        correctAnswer: 'sea free'
      },
      {
        id: 8,
        type: 'multiple-choice',
        question: 'What is included in the rental price?',
        options: ['Cleaning service', 'Gym membership', 'WiFi only', 'All utilities'],
        correctAnswer: 3
      },
      {
        id: 9,
        type: 'form',
        question: 'Complete the personal details.',
        fields: [
          { label: 'Occupation:', placeholder: '' },
          { label: 'Nationality:', placeholder: '' }
        ],
        correctAnswers: ['Teacher', 'Australian']
      },
      {
        id: 10,
        type: 'note',
        question: 'Complete the sentence.',
        text: 'The deposit required is ________ pounds',
        correctAnswer: '500'
      }
    ],
    // SECTION 2 - 10 questions
    [
      {
        id: 11,
        type: 'multiple-choice',
        question: 'What is the main purpose of the talk?',
        options: [
          'To introduce campus facilities',
          'To explain library rules',
          'To welcome new students',
          'To describe course options'
        ],
        correctAnswer: 0
      },
      {
        id: 12,
        type: 'map',
        question: 'Label the map below.',
        points: [
          { label: 'A', options: ['Main Library', 'Student Center', 'Cafeteria', 'Sports Hall'] },
          { label: 'B', options: ['Administration', 'Health Center', 'Bookstore', 'Parking'] },
          { label: 'C', options: ['Science Building', 'Arts Building', 'Law School', 'Dormitory'] }
        ],
        correctAnswers: [0, 1, 2]
      },
      {
        id: 13,
        type: 'multiple-choice',
        question: 'When is the library open on weekends?',
        options: ['9am-5pm', '10am-6pm', '11am-7pm', '12pm-8pm'],
        correctAnswer: 1
      },
      {
        id: 14,
        type: 'note',
        question: 'Complete the notes below.',
        text: 'Student ID cards can be collected from ________ building',
        correctAnswer: 'administration'
      },
      {
        id: 15,
        type: 'table',
        question: 'Complete the table below.',
        headers: ['Facility', 'Opening Hours', 'Location'],
        rows: [
          ['Library', '________', 'Building A'],
          ['Gym', '6am-10pm', '________'],
          ['Cafeteria', '8am-9pm', 'Building C']
        ],
        correctAnswers: ['9am-8pm', 'Building B']
      },
      {
        id: 16,
        type: 'multiple-choice',
        question: 'Which bus goes to the city center?',
        options: ['Bus 101', 'Bus 202', 'Bus 303', 'Bus 404'],
        correctAnswer: 0
      },
      {
        id: 17,
        type: 'note',
        question: 'Write ONE WORD ONLY.',
        text: 'Free ________ is available in all campus buildings',
        correctAnswer: 'WiFi'
      },
      {
        id: 18,
        type: 'multiple-choice',
        question: 'What should students do if they lose their ID?',
        options: [
          'Email the office',
          'Visit security',
          'Call helpline',
          'Go to admin building'
        ],
        correctAnswer: 3
      },
      {
        id: 19,
        type: 'form',
        question: 'Complete the emergency contact details.',
        fields: [
          { label: 'Emergency Number:', placeholder: '' },
          { label: 'Health Center Hours:', placeholder: '' }
        ],
        correctAnswers: ['555-0123', '24 hours']
      },
      {
        id: 20,
        type: 'note',
        question: 'Complete the sentence.',
        text: 'The student discount for transport is ________ percent',
        correctAnswer: '30'
      }
    ],
    // SECTION 3 - 10 questions
    [
      {
        id: 21,
        type: 'matching',
        question: 'Match the research topics with the students.',
        pairs: [
          { topic: 'Climate Change Effects', options: ['Sarah', 'James', 'Both'] },
          { topic: 'Renewable Energy', options: ['Sarah', 'James', 'Both'] },
          { topic: 'Waste Management', options: ['Sarah', 'James', 'Both'] }
        ],
        correctAnswers: [0, 1, 2]
      },
      {
        id: 22,
        type: 'multiple-choice',
        question: 'What is Sarah\'s research method?',
        options: ['Surveys', 'Experiments', 'Interviews', 'Case studies'],
        correctAnswer: 0
      },
      {
        id: 23,
        type: 'table',
        question: 'Complete the research schedule.',
        headers: ['Week', 'Task', 'Deadline'],
        rows: [
          ['1-2', 'Literature review', '________'],
          ['3-5', 'Data collection', 'October 15'],
          ['6-8', '________', 'November 30']
        ],
        correctAnswers: ['September 30', 'Analysis']
      },
      {
        id: 24,
        type: 'multiple-choice',
        question: 'How many participants does James need?',
        options: ['50', '100', '150', '200'],
        correctAnswer: 1
      },
      {
        id: 25,
        type: 'note',
        question: 'Complete the notes below.',
        text: 'The supervisor suggested using ________ software for data analysis',
        correctAnswer: 'SPSS'
      },
      {
        id: 26,
        type: 'form',
        question: 'Complete the budget details.',
        fields: [
          { label: 'Equipment Cost:', placeholder: '' },
          { label: 'Travel Expenses:', placeholder: '' },
          { label: 'Total Budget:', placeholder: '' }
        ],
        correctAnswers: ['£1200', '£800', '£2000']
      },
      {
        id: 27,
        type: 'multiple-choice',
        question: 'When is the final presentation?',
        options: ['December 10', 'December 15', 'December 20', 'December 25'],
        correctAnswer: 2
      },
      {
        id: 28,
        type: 'note',
        question: 'Write ONE WORD ONLY.',
        text: 'Students must submit their ________ one week before presentation',
        correctAnswer: 'report'
      },
      {
        id: 29,
        type: 'matching',
        question: 'Match the resources with their availability.',
        pairs: [
          { topic: 'Lab Equipment', options: ['Available now', 'Next week', 'Next month'] },
          { topic: 'Library Books', options: ['Available now', 'Next week', 'Next month'] }
        ],
        correctAnswers: [1, 0]
      },
      {
        id: 30,
        type: 'multiple-choice',
        question: 'What is the main challenge mentioned?',
        options: [
          'Time management',
          'Funding issues',
          'Technical problems',
          'Finding participants'
        ],
        correctAnswer: 3
      }
    ],
    // SECTION 4 - 10 questions
    [
      {
        id: 31,
        type: 'summary',
        question: 'Complete the summary below.',
        text: 'Biodiversity refers to the variety of ________ on Earth. It includes three levels: genetic diversity, ________ diversity, and ecosystem diversity.',
        correctAnswers: ['life', 'species']
      },
      {
        id: 32,
        type: 'multiple-choice',
        question: 'What percentage of species have been identified?',
        options: ['10%', '20%', '30%', '40%'],
        correctAnswer: 1
      },
      {
        id: 33,
        type: 'note',
        question: 'Complete the notes below.',
        text: 'The main threats to biodiversity: habitat loss, ________ change, and pollution',
        correctAnswer: 'climate'
      },
      {
        id: 34,
        type: 'multiple-choice',
        question: 'Which ecosystem has the highest biodiversity?',
        options: ['Deserts', 'Rainforests', 'Oceans', 'Grasslands'],
        correctAnswer: 1
      },
      {
        id: 35,
        type: 'form',
        question: 'Complete the conservation statistics.',
        fields: [
          { label: 'Protected areas worldwide:', placeholder: '' },
          { label: 'Species at risk:', placeholder: '' }
        ],
        correctAnswers: ['15%', '1 million']
      },
      {
        id: 36,
        type: 'multiple-choice',
        question: 'What is the economic value of biodiversity?',
        options: [
          '$10 trillion per year',
          '$33 trillion per year', 
          '$50 trillion per year',
          '$75 trillion per year'
        ],
        correctAnswer: 1
      },
      {
        id: 37,
        type: 'note',
        question: 'Write ONE WORD ONLY.',
        text: 'The ________ effect is causing rising temperatures',
        correctAnswer: 'greenhouse'
      },
      {
        id: 38,
        type: 'summary',
        question: 'Complete the summary below.',
        text: 'Sustainable development balances economic growth with ________ protection. It requires international ________ and individual action.',
        correctAnswers: ['environmental', 'cooperation']
      },
      {
        id: 39,
        type: 'multiple-choice',
        question: 'Which solution was NOT mentioned?',
        options: [
          'Protected areas',
          'Sustainable farming',
          'Genetic engineering',
          'Education programs'
        ],
        correctAnswer: 2
      },
      {
        id: 40,
        type: 'note',
        question: 'Complete the sentence.',
        text: 'The lecturer concludes that everyone has a ________ to protect biodiversity',
        correctAnswer: 'responsibility'
      }
    ]
  ], [])

  // ✅ To'liq Transcripts - Hamma 4 section uchun
  const transcripts = useMemo(() => [
    `SECTION 1 - CONVERSATION

You will hear a conversation between a customer and a rental agent.
First, you have some time to look at Questions 1 to 10.

[Now listen carefully and answer Questions 1 to 10.]

Agent: Good morning, City Accommodation Services. How can I help you?
Customer: Hello, I'm looking for a place to rent for about six months.
Agent: Certainly. What type of accommodation are you looking for?
Customer: I'd prefer a studio apartment, preferably with a sea view.
Agent: We have several options. Could I have your details first?
Customer: Yes, my name is John Smith.
Agent: And your date of birth?
Customer: 15th of May, 1990.
Agent: Email address?
Customer: john.smith at email dot com.
Agent: Phone number?
Customer: It's 07123 456789.
Agent: What's your occupation?
Customer: I'm a teacher from Australia.
Agent: Great. We have a studio available from 15th June to 30th June initially. The rent includes all utilities: electricity, water, and internet.
Customer: Perfect. How much is the deposit?
Agent: It's 500 pounds. Which payment method would you prefer?
Customer: I'll pay cash if that's okay.
Agent: That's fine. The apartment has free parking and beautiful sea views.
Customer: Excellent. I'll take it.`,

    `SECTION 2 - MONOLOGUE

You will hear a tour guide giving information about a university campus.
First, you have some time to look at Questions 11 to 20.

[Now listen carefully and answer Questions 11 to 20.]

Guide: Welcome to Greenfield University campus tour. My name is Lisa and I'll be showing you around today. Let's start with our location. We're standing at the main entrance. Directly ahead is the Main Library - that's building A. It's open from 9 AM to 8 PM weekdays and 10 AM to 6 PM on weekends.

To your right, that's building B - the Administration building. This is where you collect your student ID cards. Next to it is the Health Center, open 24 hours for emergencies.

On your left is building C - the Science Building. Behind it is the Sports Hall. The campus gym is in Building B and open from 6 AM to 10 PM daily.

The cafeteria is in Building C, serving food from 8 AM to 9 PM. Free WiFi is available in all buildings.

For transport, Bus 101 goes directly to the city center. Students get a 30% discount on all public transport.

If you lose your ID card, go immediately to the Administration building. The emergency contact number is 555-0123.

Any questions?`,

    `SECTION 3 - CONVERSATION

You will hear two students discussing their research projects with a professor.
First, you have some time to look at Questions 21 to 30.

[Now listen carefully and answer Questions 21 to 30.]

Professor: Good afternoon, Sarah and James. How are your research projects progressing?
Sarah: Good, thank you. I'm studying climate change effects using survey methods.
James: And I'm researching renewable energy through experiments.
Professor: Excellent. Sarah, your literature review should be completed by September 30th. James, you need about 100 participants for your study.
Sarah: Professor, what software should we use for data analysis?
Professor: I recommend SPSS. It's available from next week in the computer lab.
James: What about equipment costs?
Professor: Your budget includes £1200 for equipment and £800 for travel, making £2000 total.
Sarah: When is our final presentation?
Professor: December 20th. Remember to submit your reports one week before.
James: Are the lab resources available?
Professor: Lab equipment will be available next week, but library books are available now.
Sarah: Our main challenge is finding enough participants.
Professor: Yes, that's common. Start recruiting early.`,

    `SECTION 4 - LECTURE

You will hear a lecture on biodiversity and conservation.
First, you have some time to look at Questions 31 to 40.

[Now listen carefully and answer Questions 31 to 40.]

Lecturer: Today's lecture focuses on biodiversity - the variety of life on Earth. Scientists estimate only 20% of species have been identified.

Biodiversity operates at three levels: genetic diversity within species, species diversity between organisms, and ecosystem diversity across habitats.

The main threats include habitat loss, climate change due to the greenhouse effect, and various forms of pollution. Rainforests contain the highest biodiversity of any ecosystem.

Currently, 15% of Earth's surface is protected, yet about 1 million species remain at risk. The economic value of biodiversity is estimated at $33 trillion annually.

Sustainable development seeks to balance economic growth with environmental protection. This requires international cooperation and individual responsibility.

Solutions include expanding protected areas, promoting sustainable farming practices, and implementing education programs. Everyone has a responsibility to protect our planet's biodiversity for future generations.`
  ], [])

  // ✅ Audio initialization - TO'G'RI VERSIYA
  useEffect(() => {
    if (!audioRef.current || !audioFiles[currentSection]) return
    
    const audio = audioRef.current
    
    // Audio yoqish funksiyasi
    const loadAudio = () => {
      setAudioLoaded(false)
      setLoadingError(false)
      
      audio.src = audioFiles[currentSection].url
      audio.volume = volume / 100 // 0-1 ga convert
      audio.playbackRate = playbackSpeed
      
      // Event listener'lar
      audio.onloadeddata = () => {
        console.log('Audio loaded successfully')
        setAudioLoaded(true)
        setAudioDuration(audio.duration)
        setLoadingError(false)
      }
      
      audio.onerror = (e) => {
        console.error('Audio loading error:', e)
        setAudioLoaded(false)
        setLoadingError(true)
        
        // Fallback audio
        audio.src = getFallbackAudio(currentSection)
        audio.load()
      }
      
      audio.ontimeupdate = () => {
        setCurrentTime(audio.currentTime)
        if (audio.duration && !isNaN(audio.duration)) {
          setAudioProgress((audio.currentTime / audio.duration) * 100)
        }
      }
      
      audio.onended = () => {
        setIsPlaying(false)
        clearInterval(progressIntervalRef.current)
      }
      
      audio.onpause = () => {
        setIsPlaying(false)
        clearInterval(progressIntervalRef.current)
      }
      
      audio.onplay = () => {
        setIsPlaying(true)
      }
      
      // Audio yuklashni boshlash
      audio.load()
    }
    
    loadAudio()
    
    // Cleanup
    return () => {
      if (audio) {
        audio.pause()
        audio.onloadeddata = null
        audio.onerror = null
        audio.ontimeupdate = null
        audio.onended = null
      }
      clearInterval(progressIntervalRef.current)
    }
  }, [currentSection, audioFiles, volume, playbackSpeed])

  // ✅ Timer
  useEffect(() => {
    if (testStarted && timeRemaining > 0) {
      timerRef.current = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            handleAutoSubmit()
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }
    
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current)
      }
    }
  }, [testStarted, timeRemaining])

  const handleAutoSubmit = () => {
    handleSubmit()
  }

  // ✅ Audio controls - TO'G'RI VERSIYA
  const togglePlay = useCallback(() => {
    if (!audioRef.current) return
    
    const audio = audioRef.current
    
    if (isPlaying) {
      audio.pause()
      clearInterval(progressIntervalRef.current)
    } else {
      // Agar audio yuklanmagan bo'lsa, yuklab olish
      if (audio.readyState < 2) {
        audio.load()
      }
      
      audio.play().then(() => {
        setIsPlaying(true)
        
        // Progress yangilash
        progressIntervalRef.current = setInterval(() => {
          if (audioRef.current) {
            const current = audioRef.current.currentTime
            const duration = audioRef.current.duration
            setCurrentTime(current)
            if (duration && !isNaN(duration)) {
              setAudioProgress((current / duration) * 100)
            }
          }
        }, 100)
      }).catch(error => {
        console.error('Playback failed:', error)
        alert('Please click the play button again to start audio')
      })
    }
  }, [isPlaying])

  const getFallbackAudio = (section) => {
    // Agar local audio ishlamasa, test audio
    const fallbacks = [
      'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
      'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
      'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
      'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3'
    ]
    return fallbacks[section] || fallbacks[0]
  }

  const handleSeek = (e) => {
    if (!audioRef.current || !audioDuration) return
    
    const seekTime = (parseFloat(e.target.value) / 100) * audioDuration
    audioRef.current.currentTime = seekTime
    setAudioProgress(parseFloat(e.target.value))
  }

  // ✅ TO'G'RI Volume control
  const handleVolumeChange = (e) => {
    const volumePercentage = parseFloat(e.target.value)
    setVolume(volumePercentage)
    
    if (audioRef.current) {
      audioRef.current.volume = volumePercentage / 100 // 0-1 ga convert
    }
    
    setIsMuted(volumePercentage === 0)
  }

  const toggleMute = () => {
    const newMuted = !isMuted
    setIsMuted(newMuted)
    
    if (audioRef.current) {
      if (newMuted) {
        audioRef.current.volume = 0
      } else {
        audioRef.current.volume = volume / 100
      }
    }
  }

  const changePlaybackSpeed = () => {
    const speeds = [0.75, 1.0, 1.25, 1.5, 2.0]
    const currentIndex = speeds.indexOf(playbackSpeed)
    const nextIndex = (currentIndex + 1) % speeds.length
    const newSpeed = speeds[nextIndex]
    
    setPlaybackSpeed(newSpeed)
    if (audioRef.current) {
      audioRef.current.playbackRate = newSpeed
    }
  }

  // ✅ Answer handling
  const handleAnswerSelect = (questionId, answer) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }))
  }

  const handleTextAnswer = (questionId, value, fieldIndex = null) => {
    setAnswers(prev => {
      const current = prev[questionId] || {}
      if (fieldIndex !== null) {
        // For form fields
        const newFields = Array.isArray(current) ? [...current] : []
        newFields[fieldIndex] = value
        return { ...prev, [questionId]: newFields }
      } else {
        // For single text answers
        return { ...prev, [questionId]: value }
      }
    })
  }

  // ✅ Submit test
  const handleSubmit = () => {
    clearInterval(timerRef.current)
    clearInterval(progressIntervalRef.current)
    
    if (audioRef.current) {
      audioRef.current.pause()
    }
    
    const timeSpent = (40 * 60) - timeRemaining
    const score = calculateScore()
    
    const result = {
      score,
      answers,
      timeSpent,
      submittedAt: new Date().toISOString(),
      sectionScores: calculateSectionScores()
    }
    
    // Submit to context
    if (test?.id) {
      submitTest(test.id, 'listening', answers, timeSpent)
    }
    
    // Show results
    showResults(result)
  }

  const calculateScore = () => {
    let correct = 0
    let total = 0
    
    questionsDatabase.flat().forEach(q => {
      total++
      const userAnswer = answers[q.id]
      
      if (userAnswer !== undefined && userAnswer !== '' && !(Array.isArray(userAnswer) && userAnswer.every(a => !a))) {
        if (q.type === 'multiple-choice' || q.type === 'map') {
          if (userAnswer === q.correctAnswer) correct++
        } else if (q.type === 'form' || q.type === 'table') {
          if (Array.isArray(userAnswer)) {
            const correctCount = userAnswer.filter((ans, idx) => 
              ans && ans.toString().toLowerCase() === q.correctAnswers[idx]?.toLowerCase()
            ).length
            if (correctCount > 0) correct++
          }
        } else if (q.type === 'matching') {
          if (Array.isArray(userAnswer)) {
            const matches = userAnswer.filter((ans, idx) => ans === q.correctAnswers[idx])
            if (matches.length > 0) correct++
          }
        } else {
          // For text answers
          if (userAnswer && userAnswer.toString().toLowerCase() === q.correctAnswer?.toLowerCase()) {
            correct++
          }
        }
      }
    })
    
    // Convert to IELTS band score
    const percentage = (correct / total) * 100
    let bandScore = 4.0
    
    if (percentage >= 90) bandScore = 9.0
    else if (percentage >= 80) bandScore = 8.0
    else if (percentage >= 70) bandScore = 7.0
    else if (percentage >= 60) bandScore = 6.0
    else if (percentage >= 50) bandScore = 5.0
    
    return bandScore
  }

  const calculateSectionScores = () => {
    return questionsDatabase.map((section, idx) => {
      let correct = 0
      section.forEach(q => {
        const userAnswer = answers[q.id]
        if (userAnswer !== undefined && userAnswer !== '' && !(Array.isArray(userAnswer) && userAnswer.every(a => !a))) {
          correct++
        }
      })
      return {
        section: idx + 1,
        attempted: correct,
        total: section.length,
        percentage: Math.round((correct / section.length) * 100)
      }
    })
  }

  const showResults = (result) => {
    const message = `
🎉 Test Completed Successfully!

📊 Your Score: ${result.score}/9.0
⏱️ Time Spent: ${formatTime(result.timeSpent)}
📝 Questions Answered: ${Object.keys(answers).length}/40

Section Breakdown:
${result.sectionScores.map(s => `  Section ${s.section}: ${s.attempted}/${s.total} (${s.percentage}%)`).join('\n')}

Well done! Keep practicing to improve your score.
    `.trim()
    
    alert(message)
  }

  // ✅ Formatting functions
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`
  }

  const formatAudioTime = (seconds) => {
    if (!seconds || isNaN(seconds)) return '0:00'
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`
  }

  // ✅ Render question components
  const renderQuestion = (question) => {
    switch(question.type) {
      case 'multiple-choice':
        return (
          <div style={styles.questionCard}>
            <div style={styles.questionHeader}>
              <span style={styles.questionNumber}>Question {question.id}</span>
              <span style={styles.questionType}>Multiple Choice</span>
            </div>
            <p style={styles.questionText}>{question.question}</p>
            <div style={styles.options}>
              {question.options.map((option, idx) => (
                <div
                  key={idx}
                  onClick={() => handleAnswerSelect(question.id, idx)}
                  style={{
                    ...styles.option,
                    background: answers[question.id] === idx ? '#3b82f6' : 'rgba(255,255,255,0.05)',
                    border: answers[question.id] === idx ? '2px solid #60a5fa' : '1px solid #374151'
                  }}
                >
                  <span style={styles.optionLetter}>
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span style={styles.optionText}>{option}</span>
                </div>
              ))}
            </div>
          </div>
        )

      case 'form':
        return (
          <div style={styles.questionCard}>
            <div style={styles.questionHeader}>
              <span style={styles.questionNumber}>Question {question.id}</span>
              <span style={styles.questionType}>Form Completion</span>
            </div>
            <p style={styles.instruction}>{question.instruction}</p>
            <div style={styles.form}>
              {question.fields.map((field, idx) => (
                <div key={idx} style={styles.formField}>
                  <label style={styles.formLabel}>{field.label}</label>
                  <input
                    type="text"
                    value={answers[question.id]?.[idx] || ''}
                    onChange={(e) => handleTextAnswer(question.id, e.target.value, idx)}
                    style={styles.formInput}
                    placeholder={field.placeholder}
                    maxLength={50}
                  />
                </div>
              ))}
            </div>
          </div>
        )

      case 'map':
        return (
          <div style={styles.questionCard}>
            <div style={styles.questionHeader}>
              <span style={styles.questionNumber}>Question {question.id}</span>
              <span style={styles.questionType}>Map Labelling</span>
            </div>
            <p style={styles.questionText}>{question.question}</p>
            <div style={styles.mapContainer}>
              {question.points.map((point, idx) => (
                <div key={idx} style={styles.mapPoint}>
                  <div style={styles.mapMarker}>{point.label}</div>
                  <select
                    value={answers[question.id]?.[idx] || ''}
                    onChange={(e) => {
                      const newAnswers = [...(answers[question.id] || [])]
                      newAnswers[idx] = parseInt(e.target.value)
                      handleAnswerSelect(question.id, newAnswers)
                    }}
                    style={styles.mapSelect}
                  >
                    <option value="">Choose label</option>
                    {point.options.map((opt, optIdx) => (
                      <option key={optIdx} value={optIdx}>{opt}</option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
          </div>
        )

      case 'table':
        return (
          <div style={styles.questionCard}>
            <div style={styles.questionHeader}>
              <span style={styles.questionNumber}>Question {question.id}</span>
              <span style={styles.questionType}>Table Completion</span>
            </div>
            <p style={styles.questionText}>{question.question}</p>
            <div style={styles.table}>
              <div style={styles.tableRow}>
                {question.headers.map((header, idx) => (
                  <div key={idx} style={styles.tableHeader}>{header}</div>
                ))}
              </div>
              {question.rows.map((row, rowIdx) => (
                <div key={rowIdx} style={styles.tableRow}>
                  {row.map((cell, cellIdx) => (
                    <div key={cellIdx} style={styles.tableCell}>
                      {cell === '________' ? (
                        <input
                          type="text"
                          value={answers[question.id]?.[rowIdx * question.headers.length + cellIdx] || ''}
                          onChange={(e) => {
                            const fieldIndex = rowIdx * question.headers.length + cellIdx
                            handleTextAnswer(question.id, e.target.value, fieldIndex)
                          }}
                          style={styles.tableInput}
                          placeholder="Answer"
                        />
                      ) : (
                        cell
                      )}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        )

      case 'matching':
        return (
          <div style={styles.questionCard}>
            <div style={styles.questionHeader}>
              <span style={styles.questionNumber}>Question {question.id}</span>
              <span style={styles.questionType}>Matching</span>
            </div>
            <p style={styles.questionText}>{question.question}</p>
            <div style={styles.matchingContainer}>
              {question.pairs.map((pair, idx) => (
                <div key={idx} style={styles.matchingRow}>
                  <div style={styles.matchingTopic}>{pair.topic}</div>
                  <select
                    value={answers[question.id]?.[idx] || ''}
                    onChange={(e) => {
                      const newAnswers = [...(answers[question.id] || [])]
                      newAnswers[idx] = parseInt(e.target.value)
                      handleAnswerSelect(question.id, newAnswers)
                    }}
                    style={styles.matchingSelect}
                  >
                    <option value="">Select</option>
                    {pair.options.map((opt, optIdx) => (
                      <option key={optIdx} value={optIdx}>{opt}</option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
          </div>
        )

      case 'summary':
        return (
          <div style={styles.questionCard}>
            <div style={styles.questionHeader}>
              <span style={styles.questionNumber}>Question {question.id}</span>
              <span style={styles.questionType}>Summary Completion</span>
            </div>
            <p style={styles.questionText}>{question.question}</p>
            <div style={styles.summaryBox}>
              <p style={styles.summaryText}>{question.text}</p>
              <div style={styles.summaryInputs}>
                {question.text.split('________').map((part, idx, arr) => (
                  <React.Fragment key={idx}>
                    <span>{part}</span>
                    {idx < arr.length - 1 && (
                      <input
                        type="text"
                        value={answers[question.id]?.[idx] || ''}
                        onChange={(e) => {
                          const newAnswers = [...(answers[question.id] || [])]
                          newAnswers[idx] = e.target.value
                          handleAnswerSelect(question.id, newAnswers)
                        }}
                        style={styles.summaryInput}
                        placeholder="Your answer"
                        maxLength={30}
                      />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        )

      case 'note':
        return (
          <div style={styles.questionCard}>
            <div style={styles.questionHeader}>
              <span style={styles.questionNumber}>Question {question.id}</span>
              <span style={styles.questionType}>Note Completion</span>
            </div>
            <p style={styles.instruction}>Write NO MORE THAN TWO WORDS for each answer.</p>
            <p style={styles.questionText}>{question.question}</p>
            <div style={styles.noteBox}>
              <p style={styles.noteText}>{question.text}</p>
              {question.text.includes('________') ? (
                <div style={styles.noteInputs}>
                  {question.text.split('________').map((part, idx, arr) => (
                    <React.Fragment key={idx}>
                      <span>{part}</span>
                      {idx < arr.length - 1 && (
                        <input
                          type="text"
                          value={answers[question.id]?.[idx] || ''}
                          onChange={(e) => {
                            const newAnswers = [...(answers[question.id] || [])]
                            newAnswers[idx] = e.target.value
                            handleAnswerSelect(question.id, newAnswers)
                          }}
                          style={styles.noteInput}
                          placeholder="Answer"
                          maxLength={20}
                        />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              ) : (
                <input
                  type="text"
                  value={answers[question.id] || ''}
                  onChange={(e) => handleTextAnswer(question.id, e.target.value)}
                  style={styles.textInput}
                  placeholder="Write your answer here..."
                />
              )}
            </div>
          </div>
        )

      default:
        return (
          <div style={styles.questionCard}>
            <div style={styles.questionHeader}>
              <span style={styles.questionNumber}>Question {question.id}</span>
            </div>
            <p style={styles.questionText}>{question.question}</p>
            <input
              type="text"
              value={answers[question.id] || ''}
              onChange={(e) => handleTextAnswer(question.id, e.target.value)}
              style={styles.textInput}
              placeholder="Write your answer here..."
              maxLength={50}
            />
          </div>
        )
    }
  }

  // ✅ Start screen
  if (!testStarted) {
    return (
      <div style={styles.container}>
        <div style={styles.startScreen}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={styles.startContent}
          >
            <h1 style={styles.startTitle}>🎧 IELTS Listening Test</h1>
            <p style={styles.startSubtitle}>Academic Module - 40 Questions - 40 Minutes</p>
            
            <div style={styles.instructions}>
              <h3>📋 Test Instructions:</h3>
              <ul style={styles.instructionList}>
                <li>🎯 You will hear 4 sections (10 questions each)</li>
                <li>⏱️ Each recording is played ONCE only</li>
                <li>✏️ Write answers directly in the provided spaces</li>
                <li>🔊 Use headphones for optimal listening experience</li>
                <li>✅ Check spelling, grammar, and word limits</li>
                <li>⏰ Total time: 40 minutes (30 min listening + 10 min transfer)</li>
              </ul>
            </div>
            
            <div style={styles.testInfo}>
              <div style={styles.infoCard}>
                <h4>📝 Section 1</h4>
                <p>Conversation (10 questions)</p>
                <p>Topics: Accommodation, Registration</p>
                <p>Question types: Form, Multiple Choice</p>
              </div>
              <div style={styles.infoCard}>
                <h4>🗣️ Section 2</h4>
                <p>Monologue (10 questions)</p>
                <p>Topics: Campus Tour, Facilities</p>
                <p>Question types: Map, Table, Note</p>
              </div>
              <div style={styles.infoCard}>
                <h4>👥 Section 3</h4>
                <p>Conversation (10 questions)</p>
                <p>Topics: Student Research</p>
                <p>Question types: Matching, Multiple Choice</p>
              </div>
              <div style={styles.infoCard}>
                <h4>🎓 Section 4</h4>
                <p>Lecture (10 questions)</p>
                <p>Topics: Biodiversity</p>
                <p>Question types: Summary, Note, Form</p>
              </div>
            </div>
            
            <div style={styles.audioCheck}>
              <h4>🔊 Audio Check</h4>
              <p>Make sure your audio is working:</p>
              <audio controls src="/audio/ielts_section1.mp3" style={{ width: '100%', marginTop: '10px' }}>
                Your browser does not support the audio element.
              </audio>
              <p style={{ fontSize: '0.9rem', color: '#94a3b8', marginTop: '10px' }}>
                If you can hear this audio, you're ready to start!
              </p>
            </div>
            
            <button 
              onClick={() => {
                setTestStarted(true)
                // Start audio loading
                if (audioRef.current) {
                  audioRef.current.load()
                }
              }}
              style={styles.startButton}
            >
              🚀 Start Listening Test
            </button>
            
            <p style={styles.disclaimer}>
              Note: This is a practice test. Audio files are for educational purposes only.
            </p>
          </motion.div>
        </div>
      </div>
    )
  }

  return (
    <div style={styles.container}>
      {/* Hidden audio element */}
      <audio 
        ref={audioRef} 
        preload="metadata" 
        onError={(e) => console.error('Audio error:', e)}
      />
      
      {/* Header */}
      <div style={styles.header}>
        <div style={styles.headerLeft}>
          <h2 style={styles.testTitle}>🎧 IELTS Listening Test</h2>
          <div style={styles.testInfoSmall}>
            <span style={styles.testSection}>Section {currentSection + 1}: {audioFiles[currentSection]?.title}</span>
            <span style={styles.testAccent}>🎤 {audioFiles[currentSection]?.accent} Accent</span>
            <span style={styles.testType}>📝 {audioFiles[currentSection]?.type}</span>
          </div>
        </div>
        
        <div style={styles.headerRight}>
          <div style={styles.timer}>
            ⏱️ {formatTime(timeRemaining)}
          </div>
          <button 
            onClick={() => {
              if (window.confirm('Are you sure you want to submit your test?')) {
                handleSubmit()
              }
            }}
            style={styles.submitButton}
          >
            ✅ Submit Test
          </button>
        </div>
      </div>
      
      {/* Progress bar */}
      <div style={styles.progressSection}>
        <div style={styles.progressBar}>
          <div 
            style={{
              width: `${((40 * 60) - timeRemaining) / (40 * 60) * 100}%`,
              ...styles.progressFill
            }}
          />
        </div>
        <div style={styles.progressLabels}>
          <span>🕒 Elapsed: {formatTime((40 * 60) - timeRemaining)}</span>
          <span>⏳ Remaining: {formatTime(timeRemaining)}</span>
          <span>📊 Progress: {Math.round(((40 * 60) - timeRemaining) / (40 * 60) * 100)}%</span>
        </div>
      </div>
      
      <div style={styles.mainContent}>
        {/* Left panel - Audio player */}
        <div style={styles.leftPanel}>
          <div style={styles.audioPlayer}>
            <h3 style={styles.playerTitle}>🎵 Audio Player</h3>
            
            <div style={styles.audioControls}>
              {/* Play/Pause button */}
              <button 
                onClick={togglePlay}
                style={{
                  ...styles.playButton,
                  opacity: audioLoaded ? 1 : 0.6,
                  cursor: audioLoaded ? 'pointer' : 'not-allowed'
                }}
                disabled={!audioLoaded && !loadingError}
              >
                {isPlaying ? '⏸️ Pause' : '▶️ Play'}
              </button>
              
              {/* Progress bar */}
              <div style={styles.progressContainer}>
                <div style={styles.timeDisplay}>
                  {formatAudioTime(currentTime)} / {formatAudioTime(audioDuration)}
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="0.1"
                  value={audioProgress}
                  onChange={handleSeek}
                  style={styles.progressSlider}
                  disabled={!audioLoaded}
                />
              </div>
              
              {/* Volume controls */}
              <div style={styles.volumeContainer}>
                <button onClick={toggleMute} style={styles.volumeButton}>
                  {isMuted ? '🔇' : volume > 50 ? '🔊' : volume > 0 ? '🔈' : '🔇'}
                </button>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={volume}
                  onChange={handleVolumeChange}
                  style={styles.volumeSlider}
                />
                <span style={styles.volumeText}>{Math.round(volume)}%</span>
              </div>
              
              {/* Speed control */}
              <button onClick={changePlaybackSpeed} style={styles.speedButton}>
                {playbackSpeed}x
              </button>
            </div>
            
            {/* Audio status */}
            <div style={styles.audioInfo}>
              <p><strong>📊 Status:</strong> 
                {loadingError ? ' ❌ Error loading audio' : 
                 !audioLoaded ? ' 📥 Loading audio...' : 
                 isPlaying ? ' ▶️ Playing' : ' ⏸️ Ready'}
              </p>
              <p><strong>⏱️ Duration:</strong> {formatAudioTime(audioDuration)}</p>
              <p><strong>🗣️ Accent:</strong> {audioFiles[currentSection]?.accent}</p>
              <p><strong>📁 File:</strong> {audioFiles[currentSection]?.size}</p>
              
              {loadingError && (
                <button 
                  onClick={() => {
                    if (audioRef.current) {
                      audioRef.current.src = audioFiles[currentSection].url
                      audioRef.current.load()
                    }
                  }}
                  style={styles.retryButton}
                >
                  🔄 Retry Loading Audio
                </button>
              )}
            </div>
            
            {/* Transcript button */}
            <button 
              onClick={() => setShowTranscript(!showTranscript)}
              style={styles.transcriptButton}
            >
              {showTranscript ? '📜 Hide Transcript' : '📜 Show Transcript'}
            </button>
            
            {/* Transcript */}
            <AnimatePresence>
              {showTranscript && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  style={styles.transcript}
                >
                  <h4>📝 Transcript - Section {currentSection + 1}</h4>
                  <div style={styles.transcriptContent}>
                    <p style={styles.transcriptText}>{transcripts[currentSection]}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          {/* Section navigation */}
          <div style={styles.sectionNavigation}>
            <h4 style={styles.navTitle}>📑 Sections</h4>
            <div style={styles.navButtons}>
              {[1, 2, 3, 4].map(num => (
                <button
                  key={num}
                  onClick={() => {
                    if (audioRef.current) {
                      audioRef.current.pause()
                      setIsPlaying(false)
                    }
                    setCurrentSection(num - 1)
                    setAudioProgress(0)
                    setCurrentTime(0)
                    setShowTranscript(false)
                  }}
                  style={{
                    ...styles.sectionButton,
                    background: currentSection === num - 1 ? '#3b82f6' : 'rgba(255,255,255,0.1)',
                    border: currentSection === num - 1 ? '2px solid #60a5fa' : '1px solid #374151'
                  }}
                >
                  <div style={styles.sectionButtonContent}>
                    <div style={styles.sectionNumber}>Section {num}</div>
                    <div style={styles.sectionInfo}>
                      {questionsDatabase[num-1]?.length} questions
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
          
          {/* Answer statistics */}
          <div style={styles.statsCard}>
            <h4>📊 Your Progress</h4>
            <div style={styles.statsGrid}>
              {questionsDatabase.map((section, idx) => {
                const answered = section.filter(q => 
                  answers[q.id] !== undefined && 
                  answers[q.id] !== '' && 
                  !(Array.isArray(answers[q.id]) && answers[q.id].every(a => !a))
                ).length
                return (
                  <div key={idx} style={styles.statItem}>
                    <div style={styles.statLabel}>Sec {idx + 1}</div>
                    <div style={styles.statBar}>
                      <div 
                        style={{
                          width: `${(answered / section.length) * 100}%`,
                          ...styles.statFill
                        }}
                      />
                    </div>
                    <div style={styles.statCount}>{answered}/{section.length}</div>
                  </div>
                )
              })}
            </div>
            <div style={styles.totalStats}>
              <span>Total: {Object.keys(answers).filter(key => 
                questionsDatabase.flat().some(q => q.id.toString() === key) &&
                answers[key] !== '' &&
                !(Array.isArray(answers[key]) && answers[key].every(a => !a))
              ).length}/40</span>
              <span>{Math.round((Object.keys(answers).filter(key => 
                questionsDatabase.flat().some(q => q.id.toString() === key) &&
                answers[key] !== '' &&
                !(Array.isArray(answers[key]) && answers[key].every(a => !a))
              ).length / 40) * 100)}%</span>
            </div>
          </div>
        </div>
        
        {/* Right panel - Questions */}
        <div style={styles.rightPanel}>
          <div style={styles.questionsHeader}>
            <h3 style={styles.questionsTitle}>
              📝 Questions - Section {currentSection + 1}
              <span style={styles.questionCount}>
                ({questionsDatabase[currentSection]?.length || 0} questions)
              </span>
            </h3>
            <div style={styles.questionStats}>
              <span style={styles.answeredCount}>
                ✏️ Answered: {
                  questionsDatabase[currentSection]?.filter(q => 
                    answers[q.id] !== undefined && 
                    answers[q.id] !== '' && 
                    !(Array.isArray(answers[q.id]) && answers[q.id].every(a => !a))
                  ).length || 0
                }/{questionsDatabase[currentSection]?.length || 0}
              </span>
            </div>
          </div>
          
          <div style={styles.questionsContainer}>
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSection}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                style={styles.questions}
              >
                {questionsDatabase[currentSection]?.map(question => (
                  <div key={question.id}>
                    {renderQuestion(question)}
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
          
          <div style={styles.navigationButtons}>
            <button
              onClick={() => {
                if (currentSection > 0) {
                  setCurrentSection(currentSection - 1)
                }
              }}
              style={{
                ...styles.navButton,
                opacity: currentSection === 0 ? 0.5 : 1,
                cursor: currentSection === 0 ? 'not-allowed' : 'pointer'
              }}
              disabled={currentSection === 0}
            >
              ◀️ Previous Section
            </button>
            
            <button
              onClick={() => {
                if (currentSection < 3) {
                  setCurrentSection(currentSection + 1)
                }
              }}
              style={{
                ...styles.navButton,
                opacity: currentSection === 3 ? 0.5 : 1,
                cursor: currentSection === 3 ? 'not-allowed' : 'pointer'
              }}
              disabled={currentSection === 3}
            >
              Next Section ▶️
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

// ✅ To'liq Style lar
const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
    color: 'white',
    padding: '20px',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
  },
  startScreen: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    padding: '20px'
  },
  startContent: {
    maxWidth: '900px',
    width: '100%',
    textAlign: 'center'
  },
  startTitle: {
    fontSize: '3.5rem',
    background: 'linear-gradient(90deg, #60a5fa, #3b82f6, #8b5cf6)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    marginBottom: '10px',
    fontWeight: '800'
  },
  startSubtitle: {
    fontSize: '1.3rem',
    color: '#94a3b8',
    marginBottom: '40px',
    fontWeight: '500'
  },
  instructions: {
    background: 'rgba(30, 41, 59, 0.8)',
    padding: '30px',
    borderRadius: '15px',
    marginBottom: '30px',
    textAlign: 'left',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255,255,255,0.1)'
  },
  instructionList: {
    listStyle: 'none',
    padding: '0',
    margin: '20px 0 0 0'
  },
  instructionList: {
    padding: '12px 0',
    borderBottom: '1px solid rgba(255,255,255,0.1)',
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
    fontSize: '1.1rem'
  },
  testInfo: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '20px',
    marginBottom: '40px'
  },
  infoCard: {
    background: 'rgba(30, 41, 59, 0.8)',
    padding: '25px',
    borderRadius: '12px',
    textAlign: 'center',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255,255,255,0.1)',
    transition: 'transform 0.3s ease',
    cursor: 'pointer',
    '&:hover': {
      transform: 'translateY(-5px)'
    }
  },
  audioCheck: {
    background: 'rgba(30, 41, 59, 0.8)',
    padding: '25px',
    borderRadius: '12px',
    marginBottom: '30px',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255,255,255,0.1)'
  },
  startButton: {
    padding: '18px 60px',
    background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
    border: 'none',
    borderRadius: '12px',
    color: 'white',
    fontSize: '1.2rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    marginBottom: '20px',
    boxShadow: '0 10px 25px rgba(59, 130, 246, 0.3)',
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 15px 30px rgba(59, 130, 246, 0.4)'
    },
    '&:active': {
      transform: 'translateY(0)'
    }
  },
  disclaimer: {
    color: '#94a3b8',
    fontSize: '0.9rem',
    marginTop: '20px',
    fontStyle: 'italic'
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '25px',
    background: 'rgba(30, 41, 59, 0.8)',
    borderRadius: '15px',
    marginBottom: '25px',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255,255,255,0.1)'
  },
  headerLeft: {
    flex: 1
  },
  testTitle: {
    fontSize: '2rem',
    marginBottom: '10px',
    background: 'linear-gradient(90deg, #60a5fa, #3b82f6)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    fontWeight: '700'
  },
  testInfoSmall: {
    display: 'flex',
    gap: '15px',
    flexWrap: 'wrap'
  },
  testSection: {
    background: 'rgba(59, 130, 246, 0.2)',
    padding: '8px 18px',
    borderRadius: '20px',
    fontSize: '0.9rem'
  },
  testAccent: {
    background: 'rgba(139, 92, 246, 0.2)',
    padding: '8px 18px',
    borderRadius: '20px',
    fontSize: '0.9rem'
  },
  testType: {
    background: 'rgba(16, 185, 129, 0.2)',
    padding: '8px 18px',
    borderRadius: '20px',
    fontSize: '0.9rem'
  },
  headerRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '25px'
  },
  timer: {
    background: 'linear-gradient(135deg, rgba(239, 68, 68, 0.2), rgba(239, 68, 68, 0.3))',
    padding: '12px 25px',
    borderRadius: '12px',
    fontSize: '1.3rem',
    fontWeight: '600',
    border: '1px solid rgba(239, 68, 68, 0.3)'
  },
  submitButton: {
    padding: '12px 35px',
    background: 'linear-gradient(135deg, #10b981, #059669)',
    border: 'none',
    borderRadius: '10px',
    color: 'white',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: '600',
    transition: 'all 0.3s ease',
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 5px 15px rgba(16, 185, 129, 0.3)'
    }
  },
  progressSection: {
    marginBottom: '30px'
  },
  progressBar: {
    height: '12px',
    background: '#374151',
    borderRadius: '6px',
    overflow: 'hidden'
  },
  progressFill: {
    height: '100%',
    background: 'linear-gradient(90deg, #10b981, #3b82f6, #8b5cf6)',
    transition: 'width 1s linear',
    borderRadius: '6px'
  },
  progressLabels: {
    display: 'flex',
    justifyContent: 'space-between',
    marginTop: '12px',
    color: '#94a3b8',
    fontSize: '0.9rem'
  },
  mainContent: {
    display: 'grid',
    gridTemplateColumns: '1fr 1.5fr',
    gap: '30px',
    '@media (max-width: 1200px)': {
      gridTemplateColumns: '1fr'
    }
  },
  leftPanel: {
    display: 'flex',
    flexDirection: 'column',
    gap: '25px'
  },
  rightPanel: {
    display: 'flex',
    flexDirection: 'column',
    gap: '25px'
  },
  audioPlayer: {
    background: 'rgba(30, 41, 59, 0.8)',
    padding: '30px',
    borderRadius: '15px',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255,255,255,0.1)'
  },
  playerTitle: {
    fontSize: '1.5rem',
    marginBottom: '20px',
    display: 'flex',
    alignItems: 'center',
    gap: '10px'
  },
  audioControls: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
    marginBottom: '25px',
    flexWrap: 'wrap'
  },
  playButton: {
    padding: '14px 30px',
    background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
    border: 'none',
    borderRadius: '10px',
    color: 'white',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: '600',
    transition: 'all 0.3s ease',
    minWidth: '120px',
    '&:hover:not(:disabled)': {
      transform: 'translateY(-2px)',
      boxShadow: '0 5px 15px rgba(59, 130, 246, 0.3)'
    },
    '&:disabled': {
      opacity: '0.6',
      cursor: 'not-allowed'
    }
  },
  progressContainer: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    minWidth: '200px'
  },
  timeDisplay: {
    fontSize: '0.9rem',
    color: '#94a3b8',
    display: 'flex',
    justifyContent: 'space-between'
  },
  progressSlider: {
    width: '100%',
    height: '8px',
    borderRadius: '4px',
    background: '#374151',
    outline: 'none',
    cursor: 'pointer',
    '&::-webkit-slider-thumb': {
      appearance: 'none',
      width: '20px',
      height: '20px',
      borderRadius: '50%',
      background: '#3b82f6',
      cursor: 'pointer'
    }
  },
  volumeContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    background: 'rgba(0, 0, 0, 0.2)',
    padding: '10px 15px',
    borderRadius: '10px'
  },
  volumeButton: {
    background: 'none',
    border: 'none',
    fontSize: '24px',
    cursor: 'pointer',
    color: 'white',
    padding: '5px',
    transition: 'transform 0.2s',
    '&:hover': {
      transform: 'scale(1.1)'
    }
  },
  volumeSlider: {
    width: '100px',
    height: '6px',
    background: '#374151',
    borderRadius: '3px',
    outline: 'none',
    cursor: 'pointer',
    '&::-webkit-slider-thumb': {
      appearance: 'none',
      width: '16px',
      height: '16px',
      borderRadius: '50%',
      background: '#3b82f6',
      cursor: 'pointer'
    }
  },
  volumeText: {
    minWidth: '40px',
    textAlign: 'center',
    fontSize: '0.9rem',
    color: '#94a3b8'
  },
  speedButton: {
    padding: '10px 20px',
    background: 'rgba(139, 92, 246, 0.2)',
    border: '1px solid rgba(139, 92, 246, 0.4)',
    borderRadius: '8px',
    color: 'white',
    cursor: 'pointer',
    fontSize: '1rem',
    transition: 'all 0.3s ease',
    '&:hover': {
      background: 'rgba(139, 92, 246, 0.3)',
      transform: 'translateY(-2px)'
    }
  },
  audioInfo: {
    marginTop: '15px',
    padding: '20px',
    background: 'rgba(0, 0, 0, 0.2)',
    borderRadius: '10px',
    fontSize: '0.95rem'
  },
  retryButton: {
    marginTop: '15px',
    padding: '10px 20px',
    background: 'rgba(239, 68, 68, 0.2)',
    border: '1px solid rgba(239, 68, 68, 0.4)',
    borderRadius: '8px',
    color: 'white',
    cursor: 'pointer',
    fontSize: '0.9rem',
    transition: 'all 0.3s ease',
    '&:hover': {
      background: 'rgba(239, 68, 68, 0.3)'
    }
  },
  transcriptButton: {
    width: '100%',
    padding: '15px',
    marginTop: '15px',
    background: 'rgba(16, 185, 129, 0.2)',
    border: '1px solid rgba(16, 185, 129, 0.4)',
    borderRadius: '10px',
    color: 'white',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: '500',
    transition: 'all 0.3s ease',
    '&:hover': {
      background: 'rgba(16, 185, 129, 0.3)',
      transform: 'translateY(-2px)'
    }
  },
  transcript: {
    marginTop: '15px',
    overflow: 'hidden'
  },
  transcriptContent: {
    padding: '20px',
    background: 'rgba(0, 0, 0, 0.2)',
    borderRadius: '10px',
    maxHeight: '300px',
    overflowY: 'auto'
  },
  transcriptText: {
    lineHeight: '1.8',
    color: '#cbd5e1',
    whiteSpace: 'pre-line',
    fontSize: '0.95rem'
  },
  sectionNavigation: {
    background: 'rgba(30, 41, 59, 0.8)',
    padding: '25px',
    borderRadius: '15px',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255,255,255,0.1)'
  },
  navTitle: {
    fontSize: '1.2rem',
    marginBottom: '15px',
    display: 'flex',
    alignItems: 'center',
    gap: '10px'
  },
  navButtons: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '15px'
  },
  sectionButton: {
    padding: '20px',
    border: 'none',
    borderRadius: '10px',
    color: 'white',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    '&:hover': {
      transform: 'translateY(-3px)',
      boxShadow: '0 5px 15px rgba(59, 130, 246, 0.2)'
    }
  },
  sectionButtonContent: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '5px'
  },
  sectionNumber: {
    fontSize: '1.1rem',
    fontWeight: '600'
  },
  sectionInfo: {
    fontSize: '0.85rem',
    color: 'rgba(255,255,255,0.7)'
  },
  statsCard: {
    background: 'rgba(30, 41, 59, 0.8)',
    padding: '25px',
    borderRadius: '15px',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255,255,255,0.1)'
  },
  statsGrid: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
    margin: '20px 0'
  },
  statItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px'
  },
  statLabel: {
    minWidth: '50px',
    fontSize: '1rem',
    fontWeight: '600'
  },
  statBar: {
    flex: 1,
    height: '10px',
    background: '#374151',
    borderRadius: '5px',
    overflow: 'hidden'
  },
  statFill: {
    height: '100%',
    background: 'linear-gradient(90deg, #3b82f6, #8b5cf6)',
    borderRadius: '5px',
    transition: 'width 0.5s ease'
  },
  statCount: {
    minWidth: '50px',
    textAlign: 'right',
    fontSize: '0.9rem',
    color: '#94a3b8'
  },
  totalStats: {
    display: 'flex',
    justifyContent: 'space-between',
    paddingTop: '15px',
    borderTop: '1px solid rgba(255,255,255,0.1)',
    fontSize: '1.1rem',
    fontWeight: '600'
  },
  questionsHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px'
  },
  questionsTitle: {
    fontSize: '1.8rem',
    display: 'flex',
    alignItems: 'center',
    gap: '10px'
  },
  questionCount: {
    fontSize: '1rem',
    color: '#94a3b8',
    fontWeight: 'normal'
  },
  questionStats: {
    display: 'flex',
    gap: '20px'
  },
  answeredCount: {
    background: 'rgba(59, 130, 246, 0.2)',
    padding: '10px 20px',
    borderRadius: '20px',
    fontSize: '0.95rem'
  },
  questionsContainer: {
    flex: 1,
    minHeight: '600px',
    overflowY: 'auto',
    paddingRight: '10px'
  },
  questions: {
    display: 'flex',
    flexDirection: 'column',
    gap: '30px'
  },
  questionCard: {
    background: 'rgba(30, 41, 59, 0.8)',
    padding: '30px',
    borderRadius: '15px',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255,255,255,0.1)',
    transition: 'transform 0.3s ease',
    '&:hover': {
      transform: 'translateY(-3px)',
      boxShadow: '0 10px 20px rgba(0, 0, 0, 0.2)'
    }
  },
  questionHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
    paddingBottom: '15px',
    borderBottom: '1px solid rgba(255,255,255,0.1)'
  },
  questionNumber: {
    background: 'rgba(59, 130, 246, 0.2)',
    padding: '8px 20px',
    borderRadius: '20px',
    fontSize: '0.9rem',
    fontWeight: '600'
  },
  questionType: {
    color: '#94a3b8',
    fontSize: '0.9rem',
    fontWeight: '500'
  },
  instruction: {
    color: '#fbbf24',
    fontStyle: 'italic',
    marginBottom: '25px',
    fontSize: '0.95rem',
    padding: '10px',
    background: 'rgba(251, 191, 36, 0.1)',
    borderRadius: '8px'
  },
  questionText: {
    fontSize: '1.1rem',
    lineHeight: '1.6',
    marginBottom: '25px',
    fontWeight: '500'
  },
  options: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px'
  },
  option: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
    padding: '18px',
    borderRadius: '10px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    '&:hover': {
      background: 'rgba(59, 130, 246, 0.1)',
      borderColor: '#3b82f6'
    }
  },
  optionLetter: {
    width: '35px',
    height: '35px',
    background: 'rgba(0, 0, 0, 0.3)',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: '700',
    fontSize: '1rem'
  },
  optionText: {
    flex: 1,
    fontSize: '1rem'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
  },
  formField: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
    '@media (max-width: 768px)': {
      flexDirection: 'column',
      alignItems: 'flex-start',
      gap: '10px'
    }
  },
  formLabel: {
    minWidth: '250px',
    fontSize: '1rem',
    fontWeight: '500',
    '@media (max-width: 768px)': {
      minWidth: 'auto'
    }
  },
  formInput: {
    flex: 1,
    padding: '12px 18px',
    background: 'rgba(0, 0, 0, 0.3)',
    border: '1px solid #4b5563',
    borderRadius: '8px',
    color: 'white',
    fontSize: '1rem',
    width: '100%',
    '&:focus': {
      outline: 'none',
      borderColor: '#3b82f6',
      boxShadow: '0 0 0 3px rgba(59, 130, 246, 0.1)'
    }
  },
  mapContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
  },
  mapPoint: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px'
  },
  mapMarker: {
    width: '45px',
    height: '45px',
    background: 'rgba(59, 130, 246, 0.2)',
    border: '2px solid #3b82f6',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold',
    fontSize: '1.1rem'
  },
  mapSelect: {
    flex: 1,
    padding: '12px 18px',
    background: 'rgba(0, 0, 0, 0.3)',
    border: '1px solid #4b5563',
    borderRadius: '8px',
    color: 'white',
    fontSize: '1rem',
    '&:focus': {
      outline: 'none',
      borderColor: '#3b82f6'
    }
  },
  table: {
    display: 'flex',
    flexDirection: 'column',
    border: '1px solid #4b5563',
    borderRadius: '8px',
    overflow: 'hidden'
  },
  tableRow: {
    display: 'flex',
    '&:not(:last-child)': {
      borderBottom: '1px solid #4b5563'
    }
  },
  tableHeader: {
    flex: 1,
    padding: '15px',
    background: 'rgba(0, 0, 0, 0.4)',
    fontWeight: '600',
    textAlign: 'center',
    '&:not(:last-child)': {
      borderRight: '1px solid #4b5563'
    }
  },
  tableCell: {
    flex: 1,
    padding: '15px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    '&:not(:last-child)': {
      borderRight: '1px solid #4b5563'
    }
  },
  tableInput: {
    width: '100%',
    padding: '8px 12px',
    background: 'rgba(0, 0, 0, 0.3)',
    border: '1px solid #4b5563',
    borderRadius: '6px',
    color: 'white',
    textAlign: 'center',
    '&:focus': {
      outline: 'none',
      borderColor: '#3b82f6'
    }
  },
  matchingContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px'
  },
  matchingRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px'
  },
  matchingTopic: {
    flex: 1,
    padding: '15px',
    background: 'rgba(0, 0, 0, 0.3)',
    borderRadius: '8px',
    fontSize: '1rem'
  },
  matchingSelect: {
    minWidth: '200px',
    padding: '12px 18px',
    background: 'rgba(0, 0, 0, 0.3)',
    border: '1px solid #4b5563',
    borderRadius: '8px',
    color: 'white',
    fontSize: '1rem',
    '&:focus': {
      outline: 'none',
      borderColor: '#3b82f6'
    }
  },
  summaryBox: {
    padding: '20px',
    background: 'rgba(0, 0, 0, 0.2)',
    borderRadius: '10px'
  },
  summaryText: {
    lineHeight: '1.6',
    marginBottom: '20px',
    fontSize: '1.05rem'
  },
  summaryInputs: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: '5px'
  },
  summaryInput: {
    padding: '10px 15px',
    background: 'rgba(0, 0, 0, 0.3)',
    border: '1px solid #4b5563',
    borderRadius: '6px',
    color: 'white',
    fontSize: '1rem',
    minWidth: '150px',
    '&:focus': {
      outline: 'none',
      borderColor: '#3b82f6'
    }
  },
  noteBox: {
    padding: '20px',
    background: 'rgba(0, 0, 0, 0.2)',
    borderRadius: '10px'
  },
  noteText: {
    lineHeight: '1.6',
    marginBottom: '20px',
    fontSize: '1.05rem'
  },
  noteInputs: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: '5px'
  },
  noteInput: {
    padding: '10px 15px',
    background: 'rgba(0, 0, 0, 0.3)',
    border: '1px solid #4b5563',
    borderRadius: '6px',
    color: 'white',
    fontSize: '1rem',
    minWidth: '120px',
    '&:focus': {
      outline: 'none',
      borderColor: '#3b82f6'
    }
  },
  textInput: {
    width: '100%',
    padding: '15px',
    background: 'rgba(0, 0, 0, 0.3)',
    border: '1px solid #4b5563',
    borderRadius: '8px',
    color: 'white',
    fontSize: '1rem',
    '&:focus': {
      outline: 'none',
      borderColor: '#3b82f6',
      boxShadow: '0 0 0 3px rgba(59, 130, 246, 0.1)'
    }
  },
  navigationButtons: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: '20px',
    marginTop: '20px'
  },
  navButton: {
    padding: '15px 30px',
    background: 'rgba(59, 130, 246, 0.2)',
    border: '1px solid rgba(59, 130, 246, 0.4)',
    borderRadius: '10px',
    color: 'white',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: '500',
    transition: 'all 0.3s ease',
    '&:hover:not(:disabled)': {
      background: 'rgba(59, 130, 246, 0.3)',
      transform: 'translateY(-2px)'
    },
    '&:disabled': {
      opacity: '0.5',
      cursor: 'not-allowed'
    }
  }
}

export default CompleteListeningTest