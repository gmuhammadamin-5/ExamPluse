import React, { useState, useEffect, useRef } from 'react'
import { useTests } from './TestContext'
import { motion } from 'framer-motion'

const ProfessionalSpeakingTest = () => {
  // State Management
  const [currentPart, setCurrentPart] = useState(0)
  const [answers, setAnswers] = useState({})
  const [timeRemaining, setTimeRemaining] = useState(15 * 60) // 15 minutes
  const [isRecording, setIsRecording] = useState(false)
  const [recordingTime, setRecordingTime] = useState(0)
  const [audioURL, setAudioURL] = useState('')
  const [preparationTime, setPreparationTime] = useState(null)
  const [showSampleAnswer, setShowSampleAnswer] = useState(false)
  const [showResult, setShowResult] = useState(false)
  const [resultData, setResultData] = useState(null)
  const [speechAnalysis, setSpeechAnalysis] = useState(null)
  const [recordingHistory, setRecordingHistory] = useState([])
  const [showTips, setShowTips] = useState(true)

  // Refs
  const timerRef = useRef(null)
  const recordingTimerRef = useRef(null)
  const mediaRecorderRef = useRef(null)
  const audioChunksRef = useRef([])
  const speechRecognitionRef = useRef(null)

  // Real IELTS Speaking Test Database
  const speakingTestDatabase = {
    parts: [
      {
        id: 0,
        title: "Part 1: Introduction & Interview",
        duration: "4-5 minutes",
        description: "Answer questions about yourself and familiar topics",
        instructions: "The examiner will ask you about yourself, your home, work, studies, and other familiar topics.",
        questions: [
          "Let's talk about your home. Where do you live?",
          "What do you like about your neighborhood?",
          "Do you prefer living in a house or an apartment? Why?",
          "What kind of accommodation would you like to live in the future?"
        ],
        sampleAnswer: `I currently live in a flat in the city center. What I appreciate most about my neighborhood is the convenience - everything is within walking distance. I prefer apartments because they're easier to maintain and usually more secure. In the future, I'd like to live in a house with a garden, as I enjoy gardening and having outdoor space.`,
        tips: [
          "Answer directly and clearly",
          "Add 1-2 additional sentences to each answer",
          "Use appropriate tense for each question",
          "Maintain eye contact (even in practice)",
          "Speak at a natural pace"
        ],
        evaluationCriteria: {
          fluency: "Natural pace, few hesitations",
          pronunciation: "Clear articulation, correct word stress",
          vocabulary: "Appropriate word choice, topic-specific terms",
          grammar: "Correct tense usage, variety of structures"
        }
      },
      {
        id: 1,
        title: "Part 2: Long Turn",
        duration: "3-4 minutes",
        description: "Speak for 1-2 minutes on a given topic",
        instructions: "You will be given a topic and 1 minute to prepare. You must speak for 1-2 minutes.",
        cueCard: {
          topic: "Describe a time you received good news",
          points: [
            "What the news was",
            "How you received the news",
            "Who gave you the news",
            "And explain why this was good news for you"
          ]
        },
        followUpQuestions: [
          "How do people usually share good news in your country?",
          "Why do some people prefer to keep good news to themselves?",
          "Do you think sharing good news on social media is a good idea?"
        ],
        sampleAnswer: `I'd like to talk about when I received my university acceptance letter. I remember it was a sunny afternoon in June. I was checking my email when I saw the notification from the university admissions office. My hands were shaking as I opened it. The news came directly from the university via email, and I was alone at home when I received it.

This was particularly good news for me because I had worked very hard for two years to improve my grades and prepare for the entrance exams. Getting into this university meant I could pursue my dream career in computer science. The feeling of accomplishment was overwhelming, and I immediately called my parents to share the excitement.

The reason this news was so significant is that it represented not just academic success, but also personal growth and perseverance. It taught me that consistent effort truly pays off.`,
        tips: [
          "Use the 1 minute preparation wisely - make notes",
          "Cover all points on the cue card",
          "Structure your talk with clear beginning, middle, and end",
          "Use descriptive language",
          "Practice timing - aim for 1.5-2 minutes"
        ],
        evaluationCriteria: {
          coherence: "Logical structure, clear progression",
          vocabulary: "Descriptive language, varied expressions",
          grammar: "Complex sentences, correct tense usage",
          pronunciation: "Clear delivery, appropriate intonation"
        }
      },
      {
        id: 2,
        title: "Part 3: Discussion",
        duration: "4-5 minutes",
        description: "Discuss abstract ideas related to Part 2 topic",
        instructions: "The examiner will ask more abstract questions related to the Part 2 topic.",
        questions: [
          "Why do you think receiving good news is important for people's wellbeing?",
          "How has technology changed the way people share news?",
          "Do you think bad news has more impact than good news? Why?",
          "How can people maintain a positive outlook despite receiving bad news?"
        ],
        sampleAnswer: `Good news plays a crucial role in mental wellbeing as it triggers positive emotional responses and reinforces hope. Technology has revolutionized news sharing through instant communication platforms, though this immediacy sometimes reduces the personal touch. Interestingly, while bad news often has more immediate impact due to survival instincts, good news tends to have more lasting positive effects on overall happiness. To maintain positivity, individuals can practice gratitude and focus on long-term perspectives rather than temporary setbacks.`,
        tips: [
          "Think before speaking - it's okay to pause briefly",
          "Use examples to support your points",
          "Express opinions clearly",
          "Use linking words to connect ideas",
          "Show ability to discuss abstract concepts"
        ],
        evaluationCriteria: {
          fluency: "Ability to discuss complex ideas smoothly",
          vocabulary: "Academic vocabulary, precise expression",
          grammar: "Sophisticated structures, correct usage",
          coherence: "Logical argument development"
        }
      }
    ],
    scoring: {
      bands: {
        9: "Expert User - Fluent with complete understanding",
        8: "Very Good User - Fully operational command",
        7: "Good User - Operational command with occasional inaccuracies",
        6: "Competent User - Effective command despite some errors",
        5: "Modest User - Partial command, coping with overall meaning"
      },
      criteria: {
        fluency: "Speak at length, connect ideas, use fillers appropriately",
        pronunciation: "Clear speech, correct stress and intonation",
        vocabulary: "Range and accuracy of word choice",
        grammar: "Range and accuracy of grammatical structures"
      }
    }
  }

  // Current part data
  const currentPartData = speakingTestDatabase.parts[currentPart]

  // Timer Management
  useEffect(() => {
    if (timeRemaining > 0 && !isRecording && preparationTime === null) {
      timerRef.current = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            handleSubmit()
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }

    return () => {
      clearInterval(timerRef.current)
      clearInterval(recordingTimerRef.current)
      if (speechRecognitionRef.current) {
        speechRecognitionRef.current.stop()
      }
    }
  }, [timeRemaining, isRecording, preparationTime])

  // Start preparation for Part 2
  const startPreparation = () => {
    if (currentPart !== 1) return
    
    setPreparationTime(60) // 1 minute preparation
    const prepTimer = setInterval(() => {
      setPreparationTime(prev => {
        if (prev <= 1) {
          clearInterval(prepTimer)
          setTimeout(() => startRecording(), 500)
          return null
        }
        return prev - 1
      })
    }, 1000)
  }

  // Initialize Speech Recognition for analysis
  const initSpeechRecognition = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
      speechRecognitionRef.current = new SpeechRecognition()
      speechRecognitionRef.current.continuous = true
      speechRecognitionRef.current.interimResults = true
      speechRecognitionRef.current.lang = 'en-US'

      speechRecognitionRef.current.onresult = (event) => {
        let finalTranscript = ''
        let interimTranscript = ''
        
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript
          if (event.results[i].isFinal) {
            finalTranscript += transcript
          } else {
            interimTranscript += transcript
          }
        }
        
        // Analyze speech in real-time
        analyzeSpeech(finalTranscript || interimTranscript)
      }
    }
  }

  // Analyze speech text
  const analyzeSpeech = (text) => {
    if (!text.trim()) return
    
    const words = text.toLowerCase().split(/\s+/)
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0)
    
    // Calculate metrics
    const metrics = {
      wordCount: words.length,
      sentenceCount: sentences.length,
      avgSentenceLength: words.length / Math.max(sentences.length, 1),
      fillerWords: countFillerWords(text),
      academicWords: countAcademicVocabulary(text),
      repetition: checkRepetition(words)
    }
    
    setSpeechAnalysis(metrics)
  }

  const countFillerWords = (text) => {
    const fillerPatterns = ['um', 'uh', 'like', 'you know', 'actually', 'basically']
    return fillerPatterns.reduce((count, filler) => {
      const regex = new RegExp(`\\b${filler}\\b`, 'gi')
      return count + (text.match(regex)?.length || 0)
    }, 0)
  }

  const countAcademicVocabulary = (text) => {
    const academicWords = [
      'significant', 'demonstrate', 'illustrate', 'consequently', 'nevertheless',
      'furthermore', 'moreover', 'therefore', 'however', 'additionally'
    ]
    return academicWords.reduce((count, word) => {
      const regex = new RegExp(`\\b${word}\\b`, 'gi')
      return count + (text.match(regex)?.length || 0)
    }, 0)
  }

  const checkRepetition = (words) => {
    const wordFrequency = {}
    words.forEach(word => {
      if (word.length > 3) {
        wordFrequency[word] = (wordFrequency[word] || 0) + 1
      }
    })
    
    return Object.values(wordFrequency).filter(count => count > 2).length
  }

  // Start recording
  const startRecording = async () => {
    try {
      // Initialize speech recognition
      initSpeechRecognition()
      
      // Get microphone access
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          sampleRate: 44100
        }
      })

      // Setup MediaRecorder
      mediaRecorderRef.current = new MediaRecorder(stream, {
        mimeType: 'audio/webm;codecs=opus'
      })
      
      audioChunksRef.current = []

      mediaRecorderRef.current.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data)
        }
      }

      mediaRecorderRef.current.onstop = () => {
        if (audioChunksRef.current.length > 0) {
          const audioBlob = new Blob(audioChunksRef.current, {
            type: 'audio/webm'
          })
          const url = URL.createObjectURL(audioBlob)
          setAudioURL(url)

          // Save recording
          const newRecording = {
            part: currentPart,
            audioUrl: url,
            duration: recordingTime,
            timestamp: new Date().toISOString(),
            analysis: speechAnalysis
          }

          setRecordingHistory(prev => [...prev, newRecording])
          
          setAnswers(prev => ({
            ...prev,
            [currentPart]: newRecording
          }))
        }

        // Stop all tracks
        stream.getTracks().forEach(track => track.stop())
      }

      // Start recording and speech recognition
      mediaRecorderRef.current.start()
      setIsRecording(true)
      setRecordingTime(0)

      if (speechRecognitionRef.current) {
        speechRecognitionRef.current.start()
      }

      // Start timer
      recordingTimerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1)
      }, 1000)

      // Auto-stop based on part limits
      const maxTimes = [120, 180, 120] // Part 1: 2min, Part 2: 3min, Part 3: 2min
      setTimeout(() => {
        if (isRecording) {
          stopRecording()
        }
      }, maxTimes[currentPart] * 1000)

    } catch (error) {
      console.error('Recording error:', error)
      alert('Please allow microphone access to record your speaking')
    }
  }

  // Stop recording
  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop()
      setIsRecording(false)
      clearInterval(recordingTimerRef.current)
      
      if (speechRecognitionRef.current) {
        speechRecognitionRef.current.stop()
      }
    }
  }

  // Evaluate recording
  const evaluateRecording = (recording) => {
    if (!recording) return null

    // AI-based evaluation simulation
    const baseScore = 6.0
    
    // Score adjustments based on analysis
    let fluency = baseScore
    let pronunciation = baseScore
    let vocabulary = baseScore
    let grammar = baseScore
    let coherence = baseScore

    if (recording.analysis) {
      const { fillerWords, academicWords, repetition, avgSentenceLength } = recording.analysis
      
      // Fluency scoring
      if (fillerWords < 3) fluency += 1.0
      else if (fillerWords < 5) fluency += 0.5
      else fluency -= 0.5

      // Vocabulary scoring
      if (academicWords >= 3) vocabulary += 1.0
      else if (academicWords >= 1) vocabulary += 0.5

      // Grammar scoring
      if (avgSentenceLength > 10 && avgSentenceLength < 20) grammar += 0.5

      // Pronunciation (simulated)
      pronunciation += Math.random() > 0.5 ? 0.5 : 0

      // Coherence scoring
      if (repetition < 2) coherence += 0.5
    }

    // Ensure scores are within bounds
    const scores = {
      fluency: Math.min(Math.max(fluency, 4.0), 9.0),
      pronunciation: Math.min(Math.max(pronunciation, 4.0), 9.0),
      vocabulary: Math.min(Math.max(vocabulary, 4.0), 9.0),
      grammar: Math.min(Math.max(grammar, 4.0), 9.0),
      coherence: Math.min(Math.max(coherence, 4.0), 9.0)
    }

    // Calculate overall score
    const overall = Object.values(scores).reduce((a, b) => a + b, 0) / Object.keys(scores).length
    scores.overall = parseFloat(overall.toFixed(1))

    return scores
  }

  // Format time
  const formatTime = (seconds) => {
    if (seconds === null || seconds === undefined) return '0:00'
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`
  }

  // Submit test
  const handleSubmit = () => {
    clearInterval(timerRef.current)
    
    // Evaluate all recordings
    const evaluations = {}
    let totalScore = 0
    let partCount = 0

    Object.entries(answers).forEach(([part, recording]) => {
      const evaluation = evaluateRecording(recording)
      if (evaluation) {
        evaluations[part] = evaluation
        totalScore += evaluation.overall
        partCount++
      }
    })

    const averageScore = partCount > 0 ? totalScore / partCount : 5.0
    const timeSpent = (15 * 60) - timeRemaining

    const result = {
      score: parseFloat(averageScore.toFixed(1)),
      evaluations,
      recordingHistory,
      timeSpent,
      submittedAt: new Date().toISOString(),
      bandDescriptor: getBandDescriptor(averageScore)
    }

    setResultData(result)
    setShowResult(true)
  }

  const getBandDescriptor = (score) => {
    if (score >= 8.0) return "Very Good User - Fluent with few errors"
    if (score >= 7.0) return "Good User - Handles complex language well"
    if (score >= 6.0) return "Competent User - Effective communication"
    if (score >= 5.0) return "Modest User - Partial command of language"
    return "Limited User - Basic communication only"
  }

  // Render Start Screen
  if (!timeRemaining || timeRemaining === 15 * 60) {
    return (
      <div style={styles.container}>
        <div style={styles.startScreen}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={styles.startContent}
          >
            <h1 style={styles.startTitle}>🎤 IELTS Speaking Test</h1>
            <p style={styles.startSubtitle}>Complete all 3 parts in 15 minutes</p>
            
            <div style={styles.testOverview}>
              <div style={styles.partCard}>
                <div style={styles.partHeader}>
                  <div style={styles.partNumber}>Part 1</div>
                  <div style={styles.partDuration}>4-5 minutes</div>
                </div>
                <h4>Introduction & Interview</h4>
                <p>Questions about yourself and familiar topics</p>
                <ul style={styles.partFeatures}>
                  <li>✅ Answer 10-12 questions</li>
                  <li>✅ Speak naturally and confidently</li>
                  <li>✅ Show range of vocabulary</li>
                </ul>
              </div>

              <div style={styles.partCard}>
                <div style={styles.partHeader}>
                  <div style={styles.partNumber}>Part 2</div>
                  <div style={styles.partDuration}>3-4 minutes</div>
                </div>
                <h4>Long Turn</h4>
                <p>Speak for 1-2 minutes on a given topic</p>
                <ul style={styles.partFeatures}>
                  <li>✅ 1 minute preparation</li>
                  <li>✅ Cover all cue card points</li>
                  <li>✅ Structure your talk</li>
                </ul>
              </div>

              <div style={styles.partCard}>
                <div style={styles.partHeader}>
                  <div style={styles.partNumber}>Part 3</div>
                  <div style={styles.partDuration}>4-5 minutes</div>
                </div>
                <h4>Discussion</h4>
                <p>Discuss abstract ideas related to Part 2</p>
                <ul style={styles.partFeatures}>
                  <li>✅ Express opinions clearly</li>
                  <li>✅ Support ideas with examples</li>
                  <li>✅ Use linking words</li>
                </ul>
              </div>
            </div>

            <div style={styles.instructions}>
              <h3>📋 Test Instructions:</h3>
              <ul style={styles.instructionList}>
                <li>🎤 Use headphones with microphone for best experience</li>
                <li>⏱️ Each part has time limits - manage your time wisely</li>
                <li>🎯 Record your answers for AI evaluation</li>
                <li>💡 Use the preparation time for Part 2</li>
                <li>📊 Receive detailed feedback after submission</li>
              </ul>
            </div>

            <button 
              onClick={() => setTimeRemaining(14 * 60 + 59)} // Start with 14:59
              style={styles.startButton}
            >
              Start Speaking Test
            </button>
          </motion.div>
        </div>
      </div>
    )
  }

  // Main Test Interface
  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <div style={styles.headerLeft}>
          <h2 style={styles.testTitle}>🎤 IELTS Speaking Test</h2>
          <div style={styles.testInfo}>
            <span style={styles.testPart}>{currentPartData.title}</span>
            <span style={styles.testTimer}>⏱️ {formatTime(timeRemaining)}</span>
          </div>
        </div>
        
        <button 
          onClick={() => setShowTips(!showTips)}
          style={styles.tipsButton}
        >
          {showTips ? 'Hide Tips' : 'Show Tips'}
        </button>
      </div>

      {/* Progress Bar */}
      <div style={styles.progressSection}>
        <div style={styles.progressBar}>
          <div 
            style={{
              width: `${((15 * 60) - timeRemaining) / (15 * 60) * 100}%`,
              ...styles.progressFill
            }}
          />
        </div>
        <div style={styles.progressLabels}>
          <span>Time Elapsed: {formatTime((15 * 60) - timeRemaining)}</span>
          <span>Time Remaining: {formatTime(timeRemaining)}</span>
        </div>
      </div>

      <div style={styles.mainContent}>
        {/* Left Column - Question & Instructions */}
        <div style={styles.leftColumn}>
          <div style={styles.questionSection}>
            <div style={styles.questionHeader}>
              <div style={styles.questionNumber}>
                Part {currentPart + 1}
                <span style={styles.questionDuration}>{currentPartData.duration}</span>
              </div>
              <div style={styles.questionStatus}>
                {answers[currentPart] ? '✅ Recorded' : '🔴 Not Recorded'}
              </div>
            </div>

            <h3 style={styles.questionTitle}>
              {currentPart === 1 && currentPartData.cueCard
                ? currentPartData.cueCard.topic
                : currentPart === 0
                ? "Introduction & Interview"
                : "Discussion Questions"}
            </h3>

            <p style={styles.instructionsText}>{currentPartData.instructions}</p>

            {/* Part 1 Questions */}
            {currentPart === 0 && (
              <div style={styles.questionsList}>
                {currentPartData.questions.map((question, idx) => (
                  <div key={idx} style={styles.questionItem}>
                    <div style={styles.questionBullet}>Q{idx + 1}</div>
                    <div style={styles.questionText}>{question}</div>
                  </div>
                ))}
              </div>
            )}

            {/* Part 2 Cue Card */}
            {currentPart === 1 && currentPartData.cueCard && (
              <div style={styles.cueCard}>
                <h4>You should say:</h4>
                <ul style={styles.cuePoints}>
                  {currentPartData.cueCard.points.map((point, idx) => (
                    <li key={idx} style={styles.cuePoint}>
                      <span style={styles.cueNumber}>{idx + 1}.</span>
                      {point}
                    </li>
                  ))}
                </ul>
                <div style={styles.cueNote}>
                  <strong>Note:</strong> You have 1 minute to prepare and should speak for 1-2 minutes
                </div>
              </div>
            )}

            {/* Part 3 Questions */}
            {currentPart === 2 && (
              <div style={styles.questionsList}>
                {currentPartData.questions.map((question, idx) => (
                  <div key={idx} style={styles.questionItem}>
                    <div style={styles.questionBullet}>Q{idx + 1}</div>
                    <div style={styles.questionText}>{question}</div>
                  </div>
                ))}
              </div>
            )}

            {/* Sample Answer */}
            <button
              onClick={() => setShowSampleAnswer(!showSampleAnswer)}
              style={styles.sampleButton}
            >
              {showSampleAnswer ? 'Hide' : 'Show'} Sample Answer
            </button>

            {showSampleAnswer && (
              <div style={styles.sampleAnswer}>
                <h4>📝 Sample Band 8+ Answer:</h4>
                <div style={styles.sampleContent}>
                  {currentPartData.sampleAnswer.split('\n\n').map((para, idx) => (
                    <p key={idx} style={styles.sampleParagraph}>{para}</p>
                  ))}
                </div>
                <div style={styles.analysis}>
                  <strong>✅ Why this answer scores well:</strong>
                  <ul style={styles.analysisList}>
                    {Object.entries(currentPartData.evaluationCriteria).map(([key, value]) => (
                      <li key={key}>
                        <strong>{key}:</strong> {value}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column - Recording & Analysis */}
        <div style={styles.rightColumn}>
          {/* Recording Controls */}
          <div style={styles.recordingSection}>
            <div style={styles.recordingHeader}>
              <h3>🎤 Record Your Answer</h3>
              <div style={styles.recordingStatus}>
                {isRecording ? (
                  <div style={styles.recordingLive}>
                    <div style={styles.recordingDot} />
                    LIVE • {formatTime(recordingTime)}
                  </div>
                ) : preparationTime !== null ? (
                  <div style={styles.preparationTime}>
                    ⏳ Preparation: {formatTime(preparationTime)}
                  </div>
                ) : answers[currentPart] ? (
                  <div style={styles.recordedStatus}>
                    ✅ Recorded • {formatTime(answers[currentPart].duration)}
                  </div>
                ) : null}
              </div>
            </div>

            {/* Recording Visualizer */}
            <div style={styles.visualizer}>
              {Array.from({ length: 30 }).map((_, i) => (
                <motion.div
                  key={i}
                  animate={{
                    height: isRecording
                      ? `${10 + Math.sin(Date.now() * 0.01 + i * 0.3) * 30}px`
                      : '10px'
                  }}
                  transition={{ type: 'spring', stiffness: 100 }}
                  style={styles.visualizerBar}
                />
              ))}
            </div>

            {/* Recording Controls */}
            <div style={styles.controls}>
              {!isRecording && preparationTime === null && !answers[currentPart] && (
                <button
                  onClick={currentPart === 1 ? startPreparation : startRecording}
                  style={styles.recordButton}
                >
                  {currentPart === 1 ? 'Start 1 Minute Preparation' : 'Start Recording'}
                </button>
              )}

              {isRecording && (
                <button onClick={stopRecording} style={styles.stopButton}>
                  Stop Recording
                </button>
              )}

              {answers[currentPart] && !isRecording && (
                <div style={styles.recordedControls}>
                  <button
                    onClick={() => {
                      setAudioURL(answers[currentPart].audioUrl)
                    }}
                    style={styles.playButton}
                  >
                    🔊 Playback
                  </button>
                  <button
                    onClick={currentPart === 1 ? startPreparation : startRecording}
                    style={styles.rerecordButton}
                  >
                    ↻ Re-record
                  </button>
                </div>
              )}
            </div>

            {/* Audio Playback */}
            {audioURL && (
              <div style={styles.playback}>
                <audio controls src={audioURL} style={styles.audioPlayer} />
              </div>
            )}
          </div>

          {/* Real-time Analysis */}
          <div style={styles.analysisSection}>
            <h3>📊 Real-time Analysis</h3>
            {speechAnalysis && (
              <div style={styles.analysisMetrics}>
                <div style={styles.metric}>
                  <div style={styles.metricLabel}>Words</div>
                  <div style={styles.metricValue}>{speechAnalysis.wordCount}</div>
                </div>
                <div style={styles.metric}>
                  <div style={styles.metricLabel}>Sentences</div>
                  <div style={styles.metricValue}>{speechAnalysis.sentenceCount}</div>
                </div>
                <div style={styles.metric}>
                  <div style={styles.metricLabel}>Filler Words</div>
                  <div style={styles.metricValue}>{speechAnalysis.fillerWords}</div>
                </div>
                <div style={styles.metric}>
                  <div style={styles.metricLabel}>Academic Words</div>
                  <div style={styles.metricValue}>{speechAnalysis.academicWords}</div>
                </div>
              </div>
            )}

            {/* Skill Assessment */}
            <div style={styles.skillsAssessment}>
              <h4>🎯 Skill Assessment</h4>
              <div style={styles.skillsGrid}>
                {['Fluency', 'Pronunciation', 'Vocabulary', 'Grammar', 'Coherence'].map((skill, idx) => {
                  const recording = answers[currentPart]
                  const score = recording ? evaluateRecording(recording)[skill.toLowerCase()] : 5.0
                  return (
                    <div key={skill} style={styles.skillCard}>
                      <div style={styles.skillHeader}>
                        <span style={styles.skillName}>{skill}</span>
                        <span style={styles.skillScore}>{score?.toFixed(1) || 'N/A'}/9</span>
                      </div>
                      <div style={styles.skillBar}>
                        <div 
                          style={{
                            width: `${((score || 5) / 9) * 100}%`,
                            ...styles.skillFill
                          }}
                        />
                      </div>
                      <div style={styles.skillFeedback}>
                        {getSkillFeedback(skill, score)}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Tips Panel */}
            {showTips && (
              <div style={styles.tipsPanel}>
                <h4>💡 Tips for Part {currentPart + 1}</h4>
                <ul style={styles.tipsList}>
                  {currentPartData.tips.map((tip, idx) => (
                    <li key={idx} style={styles.tipItem}>{tip}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div style={styles.navigation}>
        <button
          onClick={() => setCurrentPart(prev => Math.max(0, prev - 1))}
          disabled={currentPart === 0}
          style={styles.navButton}
        >
          ← Previous Part
        </button>

        <div style={styles.partIndicators}>
          {speakingTestDatabase.parts.map((part, idx) => (
            <button
              key={part.id}
              onClick={() => setCurrentPart(idx)}
              style={{
                ...styles.partIndicator,
                ...(currentPart === idx && styles.activePartIndicator),
                ...(answers[idx] && styles.completedPartIndicator)
              }}
            >
              Part {idx + 1}
              {answers[idx] && ' ✓'}
            </button>
          ))}
        </div>

        {currentPart < 2 ? (
          <button
            onClick={() => setCurrentPart(prev => prev + 1)}
            disabled={!answers[currentPart]}
            style={styles.navButton}
          >
            Next Part →
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            style={styles.submitButton}
            disabled={Object.keys(answers).length < 3}
          >
            Submit Test
          </button>
        )}
      </div>

      {/* Result Modal */}
      {showResult && resultData && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalContent}>
            <div style={styles.modalHeader}>
              <h2>🎤 Speaking Test Results</h2>
              <button onClick={() => setShowResult(false)} style={styles.closeButton}>
                ✕
              </button>
            </div>

            <div style={styles.resultContent}>
              <div style={styles.scoreSummary}>
                <div style={styles.overallScore}>
                  <div style={styles.scoreNumber}>{resultData.score}</div>
                  <div style={styles.scoreLabel}>Band Score</div>
                  <div style={styles.scoreDescriptor}>
                    {resultData.bandDescriptor}
                  </div>
                </div>

                <div style={styles.detailedScores}>
                  <h4>Detailed Scores by Part:</h4>
                  {Object.entries(resultData.evaluations).map(([part, scores]) => (
                    <div key={part} style={styles.partScore}>
                      <div style={styles.partScoreHeader}>
                        <strong>Part {parseInt(part) + 1}:</strong>
                        <span style={styles.partOverall}>{scores.overall}/9</span>
                      </div>
                      <div style={styles.partSkills}>
                        {Object.entries(scores).map(([skill, score]) => {
                          if (skill === 'overall') return null
                          return (
                            <div key={skill} style={styles.skillScore}>
                              <span>{skill}:</span>
                              <span style={styles.skillValue}>{score.toFixed(1)}/9</span>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div style={styles.recommendations}>
                <h4>📝 Recommendations for Improvement:</h4>
                <div style={styles.recommendationGrid}>
                  {resultData.score < 6 && (
                    <>
                      <div style={styles.recCard}>
                        <h5>Fluency</h5>
                        <p>Practice speaking daily on various topics</p>
                        <small>Record yourself and listen back</small>
                      </div>
                      <div style={styles.recCard}>
                        <h5>Vocabulary</h5>
                        <p>Learn 5 new academic words daily</p>
                        <small>Use them in sentences immediately</small>
                      </div>
                      <div style={styles.recCard}>
                        <h5>Grammar</h5>
                        <p>Focus on verb tenses and articles</p>
                        <small>Practice with grammar exercises</small>
                      </div>
                    </>
                  )}
                  {resultData.score >= 6 && resultData.score < 7 && (
                    <>
                      <div style={styles.recCard}>
                        <h5>Coherence</h5>
                        <p>Use more linking words (however, therefore)</p>
                        <small>Practice structuring longer answers</small>
                      </div>
                      <div style={styles.recCard}>
                        <h5>Pronunciation</h5>
                        <p>Work on word stress and intonation</p>
                        <small>Shadow native speakers</small>
                      </div>
                      <div style={styles.recCard}>
                        <h5>Vocabulary Range</h5>
                        <p>Use synonyms for common words</p>
                        <small>Build topic-specific vocabulary</small>
                      </div>
                    </>
                  )}
                  {resultData.score >= 7 && (
                    <>
                      <div style={styles.recCard}>
                        <h5>Advanced Skills</h5>
                        <p>Use more idiomatic expressions</p>
                        <small>Practice with complex topics</small>
                      </div>
                      <div style={styles.recCard}>
                        <h5>Natural Flow</h5>
                        <p>Reduce filler words further</p>
                        <small>Focus on smooth transitions</small>
                      </div>
                      <div style={styles.recCard}>
                        <h5>Accent Reduction</h5>
                        <p>Fine-tune specific sounds</p>
                        <small>Work with pronunciation coach</small>
                      </div>
                    </>
                  )}
                </div>
              </div>

              <div style={styles.modalActions}>
                <button onClick={() => setShowResult(false)} style={styles.continueButton}>
                  Continue Practice
                </button>
                <button onClick={() => {
                  setShowResult(false)
                  setCurrentPart(0)
                  setAnswers({})
                  setTimeRemaining(15 * 60)
                }} style={styles.restartButton}>
                  Take Test Again
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

const getSkillFeedback = (skill, score) => {
  if (!score) return "Record to receive feedback"
  
  if (skill === 'Fluency') {
    if (score >= 8) return "Excellent flow, very few hesitations"
    if (score >= 7) return "Good pace, occasional hesitations"
    if (score >= 6) return "Adequate flow, some hesitation"
    return "Needs more practice for smooth delivery"
  }
  
  if (skill === 'Pronunciation') {
    if (score >= 8) return "Clear, natural pronunciation"
    if (score >= 7) return "Generally clear, minor issues"
    if (score >= 6) return "Understandable, work on stress"
    return "Focus on clarity and stress patterns"
  }
  
  if (skill === 'Vocabulary') {
    if (score >= 8) return "Wide range, precise usage"
    if (score >= 7) return "Good range, appropriate word choice"
    if (score >= 6) return"Adequate vocabulary for topic"
    return "Expand vocabulary range"
  }
  
  return "Keep practicing!"
}

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
    color: 'white',
    padding: '20px'
  },
  startScreen: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh'
  },
  startContent: {
    maxWidth: '1200px',
    width: '100%',
    textAlign: 'center'
  },
  startTitle: {
    fontSize: '3.5rem',
    background: 'linear-gradient(90deg, #60a5fa, #8b5cf6)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    marginBottom: '10px'
  },
  startSubtitle: {
    fontSize: '1.3rem',
    color: '#94a3b8',
    marginBottom: '50px'
  },
  testOverview: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '25px',
    marginBottom: '40px'
  },
  partCard: {
    background: 'rgba(30, 41, 59, 0.8)',
    padding: '30px',
    borderRadius: '20px',
    border: '1px solid rgba(59, 130, 246, 0.3)',
    textAlign: 'left',
    transition: 'transform 0.3s'
  },
  partHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '15px'
  },
  partNumber: {
    background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
    padding: '8px 20px',
    borderRadius: '20px',
    fontSize: '18px',
    fontWeight: 'bold'
  },
  partDuration: {
    color: '#94a3b8',
    fontSize: '14px'
  },
  partFeatures: {
    marginTop: '20px',
    paddingLeft: '20px',
    color: '#cbd5e1'
  },
  instructions: {
    background: 'rgba(30, 41, 59, 0.8)',
    padding: '30px',
    borderRadius: '15px',
    marginBottom: '40px',
    textAlign: 'left'
  },
  instructionList: {
    marginTop: '20px',
    paddingLeft: '20px'
  },
  instructionListli: {
    padding: '8px 0',
    color: '#cbd5e1',
    display: 'flex',
    alignItems: 'center',
    gap: '10px'
  },
  startButton: {
    padding: '18px 60px',
    background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
    border: 'none',
    borderRadius: '12px',
    color: 'white',
    fontSize: '20px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s'
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '25px',
    background: 'rgba(30, 41, 59, 0.8)',
    borderRadius: '15px',
    marginBottom: '25px'
  },
  headerLeft: {
    flex: 1
  },
  testTitle: {
    fontSize: '2rem',
    marginBottom: '8px'
  },
  testInfo: {
    display: 'flex',
    gap: '20px'
  },
  testPart: {
    background: 'rgba(59, 130, 246, 0.2)',
    padding: '8px 20px',
    borderRadius: '20px',
    fontSize: '14px'
  },
  testTimer: {
    background: 'rgba(239, 68, 68, 0.2)',
    padding: '8px 20px',
    borderRadius: '20px',
    fontSize: '14px'
  },
  tipsButton: {
    padding: '10px 20px',
    background: 'rgba(16, 185, 129, 0.2)',
    border: '1px solid rgba(16, 185, 129, 0.4)',
    borderRadius: '8px',
    color: 'white',
    cursor: 'pointer'
  },
  progressSection: {
    marginBottom: '30px'
  },
  progressBar: {
    height: '10px',
    background: '#374151',
    borderRadius: '5px',
    overflow: 'hidden'
  },
  progressFill: {
    height: '100%',
    background: 'linear-gradient(90deg, #8b5cf6, #3b82f6)',
    transition: 'width 1s linear'
  },
  progressLabels: {
    display: 'flex',
    justifyContent: 'space-between',
    marginTop: '12px',
    color: '#94a3b8',
    fontSize: '14px'
  },
  mainContent: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '30px',
    marginBottom: '30px'
  },
  leftColumn: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
  },
  rightColumn: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
  },
  questionSection: {
    background: 'rgba(30, 41, 59, 0.8)',
    padding: '30px',
    borderRadius: '15px',
    border: '1px solid rgba(59, 130, 246, 0.3)'
  },
  questionHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px'
  },
  questionNumber: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
    fontSize: '1.2rem',
    fontWeight: 'bold'
  },
  questionDuration: {
    background: 'rgba(255, 255, 255, 0.1)',
    padding: '4px 12px',
    borderRadius: '12px',
    fontSize: '14px'
  },
  questionStatus: {
    background: 'rgba(255, 255, 255, 0.1)',
    padding: '6px 15px',
    borderRadius: '15px',
    fontSize: '14px'
  },
  questionTitle: {
    fontSize: '1.4rem',
    marginBottom: '15px',
    color: '#e2e8f0'
  },
  instructionsText: {
    color: '#cbd5e1',
    marginBottom: '25px',
    lineHeight: '1.6'
  },
  questionsList: {
    marginTop: '20px'
  },
  questionItem: {
    display: 'flex',
    gap: '15px',
    marginBottom: '15px',
    padding: '15px',
    background: 'rgba(255, 255, 255, 0.05)',
    borderRadius: '10px'
  },
  questionBullet: {
    width: '35px',
    height: '35px',
    background: 'rgba(59, 130, 246, 0.2)',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold',
    flexShrink: 0
  },
  questionText: {
    flex: 1,
    lineHeight: '1.6'
  },
  cueCard: {
    background: 'rgba(139, 92, 246, 0.1)',
    padding: '25px',
    borderRadius: '12px',
    marginTop: '20px',
    border: '1px solid rgba(139, 92, 246, 0.3)'
  },
  cuePoints: {
    margin: '20px 0'
  },
  cuePoint: {
    display: 'flex',
    gap: '10px',
    marginBottom: '12px',
    padding: '12px',
    background: 'rgba(0, 0, 0, 0.2)',
    borderRadius: '8px'
  },
  cueNumber: {
    fontWeight: 'bold',
    color: '#8b5cf6'
  },
  cueNote: {
    color: '#a78bfa',
    fontStyle: 'italic',
    marginTop: '15px'
  },
  sampleButton: {
    width: '100%',
    padding: '15px',
    background: 'rgba(245, 158, 11, 0.1)',
    border: '1px solid rgba(245, 158, 11, 0.3)',
    color: 'white',
    borderRadius: '10px',
    cursor: 'pointer',
    marginTop: '25px',
    fontSize: '16px'
  },
  sampleAnswer: {
    marginTop: '20px',
    padding: '25px',
    background: 'rgba(0, 0, 0, 0.2)',
    borderRadius: '12px'
  },
  sampleContent: {
    lineHeight: '1.8',
    color: '#cbd5e1',
    marginBottom: '20px'
  },
  sampleParagraph: {
    marginBottom: '15px'
  },
  analysis: {
    background: 'rgba(16, 185, 129, 0.1)',
    padding: '20px',
    borderRadius: '10px',
    border: '1px solid rgba(16, 185, 129, 0.3)'
  },
  analysisList: {
    marginTop: '10px',
    paddingLeft: '20px'
  },
  recordingSection: {
    background: 'rgba(30, 41, 59, 0.8)',
    padding: '30px',
    borderRadius: '15px',
    border: '1px solid rgba(59, 130, 246, 0.3)'
  },
  recordingHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px'
  },
  recordingStatus: {
    minHeight: '40px'
  },
  recordingLive: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    background: 'rgba(239, 68, 68, 0.2)',
    padding: '10px 20px',
    borderRadius: '20px',
    fontSize: '14px'
  },
  recordingDot: {
    width: '12px',
    height: '12px',
    background: '#ef4444',
    borderRadius: '50%',
    animation: 'blink 1s infinite'
  },
  preparationTime: {
    background: 'rgba(245, 158, 11, 0.2)',
    padding: '10px 20px',
    borderRadius: '20px',
    fontSize: '14px'
  },
  recordedStatus: {
    background: 'rgba(16, 185, 129, 0.2)',
    padding: '10px 20px',
    borderRadius: '20px',
    fontSize: '14px'
  },
  visualizer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'flex-end',
    height: '120px',
    gap: '4px',
    margin: '30px 0',
    padding: '20px',
    background: 'rgba(0, 0, 0, 0.2)',
    borderRadius: '10px'
  },
  visualizerBar: {
    width: '8px',
    background: 'linear-gradient(to top, #3b82f6, #60a5fa)',
    borderRadius: '4px'
  },
  controls: {
    marginTop: '20px'
  },
  recordButton: {
    width: '100%',
    padding: '18px',
    background: 'linear-gradient(135deg, #10b981, #059669)',
    border: 'none',
    borderRadius: '10px',
    color: 'white',
    fontSize: '18px',
    fontWeight: '600',
    cursor: 'pointer'
  },
  stopButton: {
    width: '100%',
    padding: '18px',
    background: 'linear-gradient(135deg, #ef4444, #dc2626)',
    border: 'none',
    borderRadius: '10px',
    color: 'white',
    fontSize: '18px',
    fontWeight: '600',
    cursor: 'pointer'
  },
  recordedControls: {
    display: 'flex',
    gap: '15px'
  },
  playButton: {
    flex: 1,
    padding: '15px',
    background: 'rgba(59, 130, 246, 0.2)',
    border: '1px solid rgba(59, 130, 246, 0.4)',
    borderRadius: '8px',
    color: 'white',
    cursor: 'pointer',
    fontSize: '16px'
  },
  rerecordButton: {
    flex: 1,
    padding: '15px',
    background: 'rgba(255, 255, 255, 0.1)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    borderRadius: '8px',
    color: 'white',
    cursor: 'pointer',
    fontSize: '16px'
  },
  playback: {
    marginTop: '20px'
  },
  audioPlayer: {
    width: '100%',
    height: '40px'
  },
  analysisSection: {
    background: 'rgba(30, 41, 59, 0.8)',
    padding: '30px',
    borderRadius: '15px',
    border: '1px solid rgba(59, 130, 246, 0.3)'
  },
  analysisMetrics: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '15px',
    margin: '20px 0'
  },
  metric: {
    textAlign: 'center',
    padding: '15px',
    background: 'rgba(0, 0, 0, 0.2)',
    borderRadius: '10px'
  },
  metricLabel: {
    fontSize: '12px',
    color: '#94a3b8',
    marginBottom: '8px'
  },
  metricValue: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#60a5fa'
  },
  skillsAssessment: {
    marginTop: '30px'
  },
  skillsGrid: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
    marginTop: '20px'
  },
  skillCard: {
    background: 'rgba(255, 255, 255, 0.05)',
    padding: '20px',
    borderRadius: '10px',
    border: '1px solid rgba(255, 255, 255, 0.1)'
  },
  skillHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '15px'
  },
  skillName: {
    fontSize: '16px',
    fontWeight: '600'
  },
  skillScore: {
    background: 'rgba(59, 130, 246, 0.2)',
    padding: '5px 15px',
    borderRadius: '15px',
    fontSize: '14px',
    fontWeight: 'bold'
  },
  skillBar: {
    height: '8px',
    background: 'rgba(255, 255, 255, 0.1)',
    borderRadius: '4px',
    overflow: 'hidden',
    marginBottom: '10px'
  },
  skillFill: {
    height: '100%',
    background: 'linear-gradient(90deg, #3b82f6, #60a5fa)',
    borderRadius: '4px'
  },
  skillFeedback: {
    fontSize: '14px',
    color: '#94a3b8',
    marginTop: '8px'
  },
  tipsPanel: {
    marginTop: '30px',
    padding: '20px',
    background: 'rgba(16, 185, 129, 0.1)',
    borderRadius: '10px',
    border: '1px solid rgba(16, 185, 129, 0.3)'
  },
  tipsList: {
    marginTop: '15px'
  },
  tipItem: {
    marginBottom: '10px',
    paddingLeft: '10px',
    color: '#cbd5e1'
  },
  navigation: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '25px',
    background: 'rgba(30, 41, 59, 0.8)',
    borderRadius: '15px',
    marginTop: '20px'
  },
  navButton: {
    padding: '12px 25px',
    background: 'rgba(255, 255, 255, 0.1)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    color: 'white',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '15px',
    minWidth: '150px'
  },
  partIndicators: {
    display: 'flex',
    gap: '10px'
  },
  partIndicator: {
    width: '120px',
    padding: '12px',
    background: 'rgba(255, 255, 255, 0.1)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    color: 'white',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '15px'
  },
  activePartIndicator: {
    background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
    borderColor: '#60a5fa'
  },
  completedPartIndicator: {
    background: 'linear-gradient(135deg, #10b981, #059669)',
    borderColor: '#34d399'
  },
  submitButton: {
    padding: '15px 35px',
    background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
    border: 'none',
    borderRadius: '10px',
    color: 'white',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    minWidth: '180px'
  },
  // Modal styles
  modalOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'rgba(0, 0, 0, 0.85)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
    padding: '20px'
  },
  modalContent: {
    background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
    borderRadius: '20px',
    padding: '40px',
    maxWidth: '900px',
    width: '100%',
    maxHeight: '90vh',
    overflowY: 'auto',
    border: '1px solid rgba(59, 130, 246, 0.3)'
  },
  modalHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '30px'
  },
  closeButton: {
    background: 'rgba(255, 255, 255, 0.1)',
    border: 'none',
    color: 'white',
    width: '45px',
    height: '45px',
    borderRadius: '50%',
    cursor: 'pointer',
    fontSize: '1.3rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  resultContent: {
    color: 'white'
  },
  scoreSummary: {
    display: 'flex',
    gap: '40px',
    marginBottom: '40px'
  },
  overallScore: {
    width: '200px',
    height: '200px',
    background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
    borderRadius: '50%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0
  },
  scoreNumber: {
    fontSize: '4rem',
    fontWeight: 'bold'
  },
  scoreLabel: {
    fontSize: '1rem',
    opacity: 0.9,
    marginBottom: '5px'
  },
  scoreDescriptor: {
    fontSize: '0.9rem',
    textAlign: 'center',
    padding: '0 20px',
    color: '#cbd5e1'
  },
  detailedScores: {
    flex: 1
  },
  partScore: {
    background: 'rgba(255, 255, 255, 0.05)',
    padding: '20px',
    borderRadius: '12px',
    marginBottom: '15px'
  },
  partScoreHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '15px'
  },
  partOverall: {
    background: 'rgba(59, 130, 246, 0.2)',
    padding: '5px 15px',
    borderRadius: '15px',
    fontWeight: 'bold'
  },
  partSkills: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '10px'
  },
  skillScore: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '8px',
    background: 'rgba(0, 0, 0, 0.2)',
    borderRadius: '6px',
    fontSize: '14px'
  },
  skillValue: {
    color: '#60a5fa',
    fontWeight: 'bold'
  },
  recommendations: {
    marginBottom: '40px'
  },
  recommendationGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '20px',
    marginTop: '20px'
  },
  recCard: {
    background: 'rgba(255, 255, 255, 0.05)',
    padding: '20px',
    borderRadius: '12px',
    border: '1px solid rgba(255, 255, 255, 0.1)'
  },
  recCardh5: {
    color: '#60a5fa',
    marginBottom: '10px',
  },
  recCardp: {
    color: '#cbd5e1',
    marginBottom: '8px',
  },
  recCardsmall: {
    color: '#94a3b8',
    fontSize: '12px',
  },
  modalActions: {
    display: 'flex',
    gap: '20px'
  },
  continueButton: {
    flex: 1,
    padding: '18px',
    background: 'rgba(59, 130, 246, 0.2)',
    border: '1px solid rgba(59, 130, 246, 0.4)',
    borderRadius: '10px',
    color: 'white',
    fontSize: '16px',
    cursor: 'pointer'
  },
  restartButton: {
    flex: 1,
    padding: '18px',
    background: 'linear-gradient(135deg, #10b981, #059669)',
    border: 'none',
    borderRadius: '10px',
    color: 'white',
    fontSize: '16px',
    cursor: 'pointer'
  }
}

// Add CSS animation
const styleSheet = document.styleSheets[0]
styleSheet.insertRule(`
  @keyframes blink {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.3; }
  }
`, styleSheet.cssRules.length)

export default ProfessionalSpeakingTest