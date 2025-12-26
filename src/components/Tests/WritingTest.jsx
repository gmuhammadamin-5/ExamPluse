// WritingTest.jsx - To'liq mock test ma'lumotlari bilan
import React, { useState, useEffect, useRef } from 'react'
import { useTests } from './TestContext'
import { motion } from 'framer-motion'

const EnhancedWritingTest = ({ test }) => {
  const { submitTest } = useTests()
  const [currentTask, setCurrentTask] = useState(0)
  const [answers, setAnswers] = useState({ 0: '', 1: '' })
  const [timeRemaining, setTimeRemaining] = useState(60 * 60)
  const [wordCounts, setWordCounts] = useState({ 0: 0, 1: 0 })
  const [spellCheck, setSpellCheck] = useState(true)
  const [showBandDescriptors, setShowBandDescriptors] = useState(false)
  const [aiFeedback, setAiFeedback] = useState({})
  const [testStarted, setTestStarted] = useState(false)
  const [testResult, setTestResult] = useState(null)
  const [showSampleAnswers, setShowSampleAnswers] = useState({ 0: false, 1: false })
  
  const timerRef = useRef(null)
  const textareaRef = useRef(null)
  
  // Mock Writing Tasks Data
  const mockWritingTasks = [
    {
      task: 1,
      type: 'line-graph',
      title: 'Electricity Production by Source in Europe (1990-2020)',
      description: `The line graph below shows electricity production by source in a European country from 1990 to 2020.
Summarize the information by selecting and reporting the main features, and make comparisons where relevant.
Write at least 150 words.`,
      data: {
        labels: ['1990', '1995', '2000', '2005', '2010', '2015', '2020'],
        datasets: [
          { source: 'Coal', data: [40, 45, 35, 25, 20, 15, 10], unit: '%' },
          { source: 'Natural Gas', data: [20, 25, 30, 35, 40, 35, 30], unit: '%' },
          { source: 'Nuclear', data: [25, 25, 25, 20, 15, 15, 15], unit: '%' },
          { source: 'Renewables', data: [15, 15, 20, 25, 30, 40, 50], unit: '%' }
        ]
      },
      wordLimit: 150,
      time: 20,
      sampleAnswer: `The line graph illustrates the changes in electricity production by different sources in a European country from 1990 to 2020.

Overall, there was a significant shift from traditional fossil fuels to renewable energy sources over the 30-year period. Coal, which was the dominant source in 1990, showed a consistent decline throughout the period. Starting at 40% in 1990, it peaked at 45% in 1995 before falling steadily to just 10% by 2020.

In contrast, renewable energy sources experienced remarkable growth. Beginning at 15% in 1990, renewables gradually increased to 20% by 2000, then accelerated their growth to reach 50% by 2020, making them the largest source of electricity production by the end of the period.

Natural gas showed an interesting pattern, rising from 20% to 40% between 1990 and 2010, but then decreasing slightly to 30% by 2020. Nuclear power remained relatively stable, fluctuating between 15% and 25%, ending the period at 15%.

In conclusion, the most notable trends are the dramatic decline in coal usage and the substantial growth in renewable energy, reflecting the country's transition towards cleaner energy sources.`,
      bandScore: 8.0,
      assessment: 'This answer effectively summarizes the main trends, includes specific data, and provides a clear overview.'
    },
    {
      task: 2,
      type: 'opinion-essay',
      title: 'Technology and Modern Life',
      question: `Some people believe that technology has made life more stressful, while others argue it has made life easier.
Discuss both views and give your own opinion.
Write at least 250 words.`,
      wordLimit: 250,
      time: 40,
      sampleAnswer: `The impact of technology on modern life is a subject of considerable debate. While some argue that technological advancements have increased stress levels, others contend that they have simplified daily existence. This essay will examine both perspectives before presenting a balanced conclusion.

On one hand, technology undoubtedly contributes to increased stress in several ways. The constant connectivity through smartphones and social media creates an "always-on" culture, blurring the boundaries between work and personal life. Many employees feel pressured to respond to work emails outside office hours, leading to burnout and decreased family time. Additionally, information overload from multiple digital platforms can cause anxiety and decision fatigue. The rapid pace of technological change also creates pressure to continuously upgrade skills and devices, adding financial and psychological stress.

Conversely, technology has significantly simplified many aspects of life. Communication has become instantaneous and cost-effective, allowing people to maintain relationships across great distances. Online banking, shopping, and service delivery save considerable time and effort. Medical technology has improved healthcare outcomes through better diagnostics and telemedicine. Educational technology provides access to learning resources that were previously unavailable to many people. These conveniences undoubtedly enhance quality of life and efficiency.

In my opinion, whether technology causes stress or convenience depends largely on how individuals use it and maintain boundaries. Mindful consumption, digital detox periods, and proper work-life balance practices can mitigate technological stress. Furthermore, governments and employers should establish clear guidelines about after-hours communication expectations.

In conclusion, while technology presents valid stressors related to constant connectivity and rapid change, its benefits in terms of convenience, communication, and access to services are substantial. A balanced approach that harnesses technological advantages while maintaining healthy boundaries offers the best path forward in our increasingly digital world.`,
      bandScore: 8.5,
      assessment: 'This essay presents a balanced discussion with clear arguments, relevant examples, and a coherent structure.'
    }
  ]

  const tasks = mockWritingTasks

  useEffect(() => {
    if (testStarted && timeRemaining > 0) {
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
    
    return () => clearInterval(timerRef.current)
  }, [testStarted, timeRemaining])

  const startTest = () => {
    setTestStarted(true)
  }

  const handleAnswerChange = (e) => {
    const value = e.target.value
    const words = value.trim().split(/\s+/).filter(word => word.length > 0)
    const count = words.length
    
    setAnswers(prev => ({
      ...prev,
      [currentTask]: value
    }))
    
    setWordCounts(prev => ({
      ...prev,
      [currentTask]: count
    }))
    
    // Real-time AI feedback
    if (count > 50) {
      provideRealTimeFeedback(value, currentTask)
    }
  }

  const provideRealTimeFeedback = (text, task) => {
    const feedback = {
      task: task + 1,
      strengths: [],
      weaknesses: [],
      suggestions: []
    }
    
    const requiredMin = tasks[task].wordLimit
    const currentCount = wordCounts[task]
    
    // Word count check
    if (currentCount >= requiredMin) {
      feedback.strengths.push(`Good word count (${currentCount}/${requiredMin})`)
    } else {
      feedback.weaknesses.push(`Below minimum word count (${currentCount}/${requiredMin})`)
    }
    
    // Paragraph structure
    const paragraphs = text.split('\n\n').filter(p => p.trim().length > 0)
    const requiredParagraphs = task === 0 ? 4 : 5
    if (paragraphs.length >= requiredParagraphs) {
      feedback.strengths.push('Good paragraph structure')
    } else {
      feedback.suggestions.push(`Add more paragraphs (currently ${paragraphs.length}, aim for ${requiredParagraphs})`)
    }
    
    // Coherence words check
    const coherenceWords = ['however', 'therefore', 'moreover', 'furthermore', 'consequently', 'in addition', 'on the other hand', 'nevertheless']
    const foundCoherence = coherenceWords.filter(word => text.toLowerCase().includes(word))
    if (foundCoherence.length > 2) {
      feedback.strengths.push('Good use of linking words')
    } else {
      feedback.suggestions.push('Use more linking words for better coherence')
    }
    
    // Academic vocabulary check
    const academicWords = ['demonstrate', 'illustrate', 'significant', 'consequently', 'nevertheless', 'subsequently', 'moreover', 'furthermore']
    const foundAcademic = academicWords.filter(word => text.toLowerCase().includes(word))
    if (foundAcademic.length > 1) {
      feedback.strengths.push('Good academic vocabulary')
    }
    
    // Grammar check (simple)
    const hasComplexSentences = text.includes(', although') || text.includes('; however') || text.includes('. Furthermore') || text.includes('while')
    if (hasComplexSentences) {
      feedback.strengths.push('Good use of complex sentences')
    }
    
    setAiFeedback(prev => ({ ...prev, [task]: feedback }))
  }

  const calculateWritingScore = () => {
    const task1Score = evaluateTask1(answers[0] || '')
    const task2Score = evaluateTask2(answers[1] || '')
    
    // Task 2 counts twice as much as Task 1
    const overallScore = (task1Score + (task2Score * 2)) / 3
    
    return {
      task1: parseFloat(task1Score.toFixed(1)),
      task2: parseFloat(task2Score.toFixed(1)),
      overall: parseFloat(overallScore.toFixed(1))
    }
  }

  const evaluateTask1 = (text) => {
    if (!text || text.trim().length === 0) return 4.0
    
    const words = text.trim().split(/\s+/).length
    
    // Base score based on word count
    let score = 4.0
    if (words >= 150) score = 5.0
    if (words >= 170) score = 5.5
    if (words >= 190) score = 6.0
    if (words >= 210) score = 6.5
    if (words >= 230) score = 7.0
    if (words >= 250) score = 7.5
    if (words >= 270) score = 8.0
    
    // Content quality assessment
    const hasOverview = text.toLowerCase().includes('overall') || text.toLowerCase().includes('in summary')
    const hasData = /\d+%/.test(text) || text.includes('percent') || text.includes('percentage')
    const hasComparisons = text.includes('compared to') || text.includes('in contrast') || text.includes('while')
    const hasTrends = text.includes('increase') || text.includes('decrease') || text.includes('remain stable')
    
    if (hasOverview) score += 0.5
    if (hasData) score += 0.5
    if (hasComparisons) score += 0.5
    if (hasTrends) score += 0.5
    
    // Grammar and vocabulary
    const hasAcademicWords = text.match(/\b(significantly|gradually|steadily|remarkably)\b/i)
    const hasComplexGrammar = text.includes(', while') || text.includes('; however') || text.includes('which')
    
    if (hasAcademicWords) score += 0.5
    if (hasComplexGrammar) score += 0.5
    
    return Math.min(Math.max(score, 4.0), 9.0)
  }

  const evaluateTask2 = (text) => {
    if (!text || text.trim().length === 0) return 4.0
    
    const words = text.trim().split(/\s+/).length
    
    // Base score based on word count
    let score = 4.0
    if (words >= 250) score = 5.0
    if (words >= 280) score = 5.5
    if (words >= 300) score = 6.0
    if (words >= 320) score = 6.5
    if (words >= 340) score = 7.0
    if (words >= 360) score = 7.5
    if (words >= 380) score = 8.0
    
    // Structure assessment
    const paragraphs = text.split('\n\n').filter(p => p.trim().length > 0)
    if (paragraphs.length >= 4) score += 0.5
    if (paragraphs.length >= 5) score += 0.5
    
    // Content assessment
    const hasThesis = text.toLowerCase().includes('this essay') || text.includes('In my opinion')
    const hasArguments = text.includes('on one hand') || text.includes('on the other hand') || text.includes('however')
    const hasExamples = text.includes('for example') || text.includes('for instance') || text.includes('such as')
    const hasConclusion = text.toLowerCase().includes('in conclusion') || text.toLowerCase().includes('to conclude')
    
    if (hasThesis) score += 0.5
    if (hasArguments) score += 0.5
    if (hasExamples) score += 0.5
    if (hasConclusion) score += 0.5
    
    // Academic language
    const academicWordsCount = (text.match(/\b(consequently|nevertheless|furthermore|moreover|subsequently)\b/gi) || []).length
    if (academicWordsCount >= 2) score += 0.5
    
    // Grammar complexity
    const complexSentences = (text.match(/[,;]\s+(although|however|while|whereas)/gi) || []).length
    if (complexSentences >= 2) score += 0.5
    
    return Math.min(Math.max(score, 4.0), 9.0)
  }

  const handleSubmit = () => {
    clearInterval(timerRef.current)
    const timeSpent = 3600 - timeRemaining
    
    const scores = calculateWritingScore()
    const result = {
      scores,
      wordCounts,
      timeSpent,
      answers,
      submittedAt: new Date().toISOString()
    }
    
    setTestResult(result)
    
    // Submit to context if needed
    if (test?.id) {
      submitTest(test.id, 'writing', answers, timeSpent)
    }
    
    showResultModal(result)
  }

  const showResultModal = (result) => {
    setTestResult(result)
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`
  }

  const getTaskType = (task) => {
    return task === 0 ? 'Academic Writing Task 1' : 'Academic Writing Task 2'
  }

  const renderResultModal = () => {
    if (!testResult) return null
    
    const { scores, wordCounts, timeSpent } = testResult
    
    return (
      <div style={styles.resultModal}>
        <div style={styles.resultContent}>
          <h2>✍️ Writing Test Results</h2>
          
          <div style={styles.scoreSummary}>
            <div style={styles.overallScore}>
              <div style={styles.overallNumber}>{scores.overall}</div>
              <div style={styles.overallLabel}>Overall Band Score</div>
            </div>
            
            <div style={styles.taskScores}>
              <div style={styles.taskScore}>
                <div style={styles.taskName}>Task 1</div>
                <div style={styles.taskNumber}>{scores.task1}</div>
                <div style={styles.taskWords}>{wordCounts[0]} words</div>
              </div>
              <div style={styles.taskScore}>
                <div style={styles.taskName}>Task 2</div>
                <div style={styles.taskNumber}>{scores.task2}</div>
                <div style={styles.taskWords}>{wordCounts[1]} words</div>
              </div>
            </div>
          </div>
          
          <div style={styles.timeSection}>
            <div style={styles.timeStat}>
              <div style={styles.timeLabel}>Time Spent</div>
              <div style={styles.timeValue}>{formatTime(timeSpent)}</div>
            </div>
          </div>
          
          <div style={styles.bandDescriptors}>
            <h4>📊 Band Descriptors:</h4>
            <div style={styles.descriptorGrid}>
              <div style={styles.descriptorItem}>
                <strong>Task Achievement/Response</strong>
                <p>{scores.overall >= 7 ? '✓ Fully addresses all parts' : scores.overall >= 6 ? '↗️ Addresses most parts' : '⚠️ Partially addresses task'}</p>
              </div>
              <div style={styles.descriptorItem}>
                <strong>Coherence & Cohesion</strong>
                <p>{scores.overall >= 7 ? '✓ Logically organizes information' : scores.overall >= 6 ? '↗️ Generally organizes well' : '⚠️ Some organization issues'}</p>
              </div>
              <div style={styles.descriptorItem}>
                <strong>Lexical Resource</strong>
                <p>{scores.overall >= 7 ? '✓ Wide vocabulary range' : scores.overall >= 6 ? '↗️ Adequate vocabulary' : '⚠️ Limited vocabulary'}</p>
              </div>
              <div style={styles.descriptorItem}>
                <strong>Grammatical Range</strong>
                <p>{scores.overall >= 7 ? '✓ Complex structures used' : scores.overall >= 6 ? '↗️ Mix of structures' : '⚠️ Basic structures only'}</p>
              </div>
            </div>
          </div>
          
          <div style={styles.recommendations}>
            <h4>📝 Recommendations:</h4>
            {scores.overall >= 7.0 ? (
              <ul style={styles.recList}>
                <li>Excellent work! Maintain your writing practice</li>
                <li>Focus on refining complex sentence structures</li>
                <li>Continue expanding academic vocabulary</li>
              </ul>
            ) : scores.overall >= 6.0 ? (
              <ul style={styles.recList}>
                <li>Good effort! Work on task response structure</li>
                <li>Practice using more linking words</li>
                <li>Expand your academic vocabulary</li>
                <li>Work on time management during tests</li>
              </ul>
            ) : (
              <ul style={styles.recList}>
                <li>Practice writing essays within time limits</li>
                <li>Study model answers for different question types</li>
                <li>Work on basic grammar and sentence structure</li>
                <li>Build academic vocabulary lists</li>
              </ul>
            )}
          </div>
          
          <div style={styles.buttonsRow}>
            <button 
              onClick={() => setTestResult(null)}
              style={styles.continueButton}
            >
              Continue Test
            </button>
            <button 
              onClick={() => {
                setTestResult(null)
                setCurrentTask(prev => prev === 0 ? 1 : 0)
              }}
              style={styles.switchTaskButton}
            >
              Switch Task
            </button>
          </div>
        </div>
      </div>
    )
  }

  const renderGraphData = () => {
    if (currentTask !== 0) return null
    
    const data = tasks[0].data
    
    return (
      <div style={styles.graphContainer}>
        <h4>📈 Graph Data:</h4>
        <div style={styles.graph}>
          <div style={styles.graphHeader}>
            <div style={styles.graphTitle}>Electricity Production by Source (%)</div>
            <div style={styles.graphYears}>
              {data.labels.map(year => (
                <div key={year} style={styles.yearLabel}>{year}</div>
              ))}
            </div>
          </div>
          
          <div style={styles.graphBars}>
            {data.datasets.map((source, idx) => (
              <div key={source.source} style={styles.barRow}>
                <div style={styles.sourceLabel}>{source.source}</div>
                <div style={styles.barContainer}>
                  {source.data.map((value, i) => (
                    <div key={i} style={styles.barWrapper}>
                      <div 
                        style={{
                          ...styles.bar,
                          height: `${value * 2}px`,
                          background: ['#ef4444', '#3b82f6', '#8b5cf6', '#10b981'][idx]
                        }}
                        title={`${value}%`}
                      />
                      <div style={styles.barValue}>{value}%</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          
          <div style={styles.graphLegend}>
            {data.datasets.map((source, idx) => (
              <div key={source.source} style={styles.legendItem}>
                <div style={{
                  ...styles.legendColor,
                  background: ['#ef4444', '#3b82f6', '#8b5cf6', '#10b981'][idx]
                }} />
                <span>{source.source}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  const toggleSampleAnswer = (task) => {
    setShowSampleAnswers(prev => ({
      ...prev,
      [task]: !prev[task]
    }))
  }

  if (!testStarted) {
    return (
      <div style={styles.container}>
        <div style={styles.startScreen}>
          <h1>✍️ IELTS Writing Test</h1>
          <p style={styles.startSubtitle}>Complete both writing tasks in 60 minutes</p>
          
          <div style={styles.tasksOverview}>
            <div style={styles.taskCard}>
              <div style={styles.taskHeader}>
                <h3>Task 1</h3>
                <div style={styles.taskTime}>20 minutes</div>
              </div>
              <p>Describe visual information (graph, chart, diagram)</p>
              <div style={styles.taskRequirements}>
                <div>📝 Minimum 150 words</div>
                <div>📊 Describe, compare, summarize</div>
              </div>
            </div>
            
            <div style={styles.taskCard}>
              <div style={styles.taskHeader}>
                <h3>Task 2</h3>
                <div style={styles.taskTime}>40 minutes</div>
              </div>
              <p>Write an essay responding to a point of view or argument</p>
              <div style={styles.taskRequirements}>
                <div>📝 Minimum 250 words</div>
                <div>💭 Present clear position with arguments</div>
              </div>
            </div>
          </div>
          
          <div style={styles.instructions}>
            <h4>📋 Instructions:</h4>
            <ul style={styles.instructionList}>
              <li>You have 60 minutes to complete both tasks</li>
              <li>Task 2 carries more weight than Task 1</li>
              <li>Write your answers in the text areas provided</li>
              <li>Word counts are tracked automatically</li>
              <li>Use formal, academic English</li>
            </ul>
          </div>
          
          <button onClick={startTest} style={styles.startTestButton}>
            Start Writing Test
          </button>
        </div>
      </div>
    )
  }

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <div style={styles.headerLeft}>
          <h1>✍️ IELTS Writing Test</h1>
          <p style={styles.subtitle}>
            {getTaskType(currentTask)} • {currentTask === 0 ? '20 minutes' : '40 minutes'} recommended
          </p>
        </div>
        
        <div style={styles.headerRight}>
          <div style={styles.timer}>
            <span style={styles.timerIcon}>⏱️</span>
            <span style={styles.timerText}>{formatTime(timeRemaining)}</span>
          </div>
          
          <div style={styles.wordCountDisplay}>
            <span style={styles.wordCountLabel}>Words:</span>
            <span style={{
              ...styles.wordCountValue,
              color: wordCounts[currentTask] >= tasks[currentTask].wordLimit ? '#10b981' : '#ef4444'
            }}>
              {wordCounts[currentTask]} / {tasks[currentTask].wordLimit}+
            </span>
          </div>
          
          <button onClick={handleSubmit} style={styles.submitButton}>
            Submit All Tasks
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div style={styles.content}>
        {/* Left Column - Instructions */}
        <div style={styles.instructionsColumn}>
          {/* Task Navigation */}
          <div style={styles.taskNavigation}>
            {tasks.map((task, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentTask(idx)}
                style={{
                  ...styles.taskTab,
                  ...(currentTask === idx && styles.activeTaskTab),
                  ...(answers[idx]?.trim().length > 0 && styles.completedTaskTab)
                }}
              >
                Task {idx + 1}
                {answers[idx]?.trim().length > 0 && ' ✓'}
              </button>
            ))}
          </div>

          {/* Task Instructions */}
          <div style={styles.taskInstructions}>
            <h3 style={styles.taskTitle}>
              Task {currentTask + 1}: {currentTask === 0 ? 'Describe Visual Information' : 'Essay Writing'}
            </h3>
            
            <div style={styles.instructionCard}>
              <div style={styles.instructionHeader}>
                <span>📋 Instructions</span>
                <span style={styles.timeRecommendation}>
                  {currentTask === 0 ? '20 minutes' : '40 minutes'}
                </span>
              </div>
              
              <div style={styles.instructionContent}>
                <p>{currentTask === 0 ? tasks[0].description : tasks[1].question}</p>
              </div>
            </div>

            {/* Graph for Task 1 */}
            {currentTask === 0 && renderGraphData()}

            {/* Requirements */}
            <div style={styles.requirementsCard}>
              <h4>✅ Requirements:</h4>
              <ul style={styles.requirementsList}>
                <li>Minimum {tasks[currentTask].wordLimit} words</li>
                <li>{currentTask === 0 ? 'Describe, compare, and summarize data' : 'Present clear position with arguments'}</li>
                <li>Use formal academic language</li>
                <li>Organize ideas logically with paragraphs</li>
                {currentTask === 0 && <li>Write overview of main trends</li>}
                {currentTask === 1 && <li>Include relevant examples</li>}
              </ul>
            </div>

            {/* Sample Answer */}
            <button
              onClick={() => toggleSampleAnswer(currentTask)}
              style={styles.sampleButton}
            >
              {showSampleAnswers[currentTask] ? 'Hide' : 'Show'} Sample Answer (Band {tasks[currentTask].bandScore})
            </button>

            {showSampleAnswers[currentTask] && (
              <div style={styles.sampleAnswer}>
                <div style={styles.sampleHeader}>
                  <h4>Sample Band {tasks[currentTask].bandScore} Answer:</h4>
                  <div style={styles.sampleWordCount}>
                    {tasks[currentTask].sampleAnswer.split(/\s+/).length} words
                  </div>
                </div>
                <div style={styles.sampleContent}>
                  {tasks[currentTask].sampleAnswer.split('\n\n').map((para, idx) => (
                    <p key={idx} style={styles.sampleParagraph}>{para}</p>
                  ))}
                </div>
                <div style={styles.sampleAssessment}>
                  <strong>Assessment:</strong> {tasks[currentTask].assessment}
                </div>
              </div>
            )}

            {/* Useful Phrases */}
            <div style={styles.phrasesCard}>
              <h4>📝 Useful Phrases:</h4>
              <div style={styles.phrasesGrid}>
                {currentTask === 0 ? (
                  <>
                    <div style={styles.phraseItem}>The graph shows...</div>
                    <div style={styles.phraseItem}>It is clear that...</div>
                    <div style={styles.phraseItem}>Overall, the most significant...</div>
                    <div style={styles.phraseItem}>In comparison...</div>
                    <div style={styles.phraseItem}>There was a dramatic increase in...</div>
                    <div style={styles.phraseItem}>The figures remained stable...</div>
                  </>
                ) : (
                  <>
                    <div style={styles.phraseItem}>It is often argued that...</div>
                    <div style={styles.phraseItem}>There are strong arguments on both sides...</div>
                    <div style={styles.phraseItem}>On the one hand...</div>
                    <div style={styles.phraseItem}>On the other hand...</div>
                    <div style={styles.phraseItem}>In conclusion, I believe that...</div>
                    <div style={styles.phraseItem}>To illustrate this point...</div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Middle Column - Writing Editor */}
        <div style={styles.editorColumn}>
          <div style={styles.editorHeader}>
            <div style={styles.editorStats}>
              <div style={styles.statItem}>
                <span>Words:</span>
                <strong>{wordCounts[currentTask]}</strong>
              </div>
              <div style={styles.statItem}>
                <span>Characters:</span>
                <strong>{answers[currentTask]?.length || 0}</strong>
              </div>
              <div style={styles.statItem}>
                <span>Paragraphs:</span>
                <strong>{answers[currentTask]?.split('\n\n').filter(p => p.trim().length > 0).length || 0}</strong>
              </div>
            </div>
          </div>

          {/* Text Editor */}
          <div style={styles.editorContainer}>
            <textarea
              ref={textareaRef}
              value={answers[currentTask] || ''}
              onChange={handleAnswerChange}
              style={styles.textEditor}
              placeholder={`Start writing your ${currentTask === 0 ? 'report' : 'essay'} here...\n\n• Use formal academic language\n• Organize ideas into paragraphs\n• Check spelling and grammar\n• Aim for ${tasks[currentTask].wordLimit}+ words`}
              rows={25}
              spellCheck={spellCheck}
            />
          </div>

          {/* Word Count Progress */}
          <div style={styles.progressSection}>
            <div style={styles.progressBar}>
              <div 
                style={{
                  width: `${Math.min((wordCounts[currentTask] / tasks[currentTask].wordLimit) * 100, 100)}%`,
                  ...styles.progressFill
                }}
              />
            </div>
            <div style={styles.progressText}>
              {wordCounts[currentTask] >= tasks[currentTask].wordLimit ? (
                <span style={styles.successText}>
                  ✓ Minimum word count achieved
                </span>
              ) : (
                <span style={styles.warningText}>
                  {tasks[currentTask].wordLimit - wordCounts[currentTask]} more words needed
                </span>
              )}
            </div>
          </div>

          {/* AI Feedback */}
          <div style={styles.feedbackSection}>
            <h4>🤖 AI Feedback:</h4>
            {aiFeedback[currentTask] ? (
              <div>
                {aiFeedback[currentTask].strengths.length > 0 && (
                  <div style={styles.feedbackCategory}>
                    <h5 style={styles.feedbackTitleSuccess}>✅ Strengths:</h5>
                    <ul style={styles.feedbackList}>
                      {aiFeedback[currentTask].strengths.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
                
                {aiFeedback[currentTask].suggestions.length > 0 && (
                  <div style={styles.feedbackCategory}>
                    <h5 style={styles.feedbackTitleInfo}>💡 Suggestions:</h5>
                    <ul style={styles.feedbackList}>
                      {aiFeedback[currentTask].suggestions.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ) : wordCounts[currentTask] > 30 ? (
              <p style={styles.feedbackLoading}>Analyzing your writing...</p>
            ) : (
              <p style={styles.noFeedbackText}>Write at least 30 words to receive feedback</p>
            )}
          </div>
        </div>

        {/* Right Column - Structure Guide */}
        <div style={styles.structureColumn}>
          {/* Structure Guide */}
          <div style={styles.structureGuide}>
            <h4>🏗️ Structure Guide</h4>
            {currentTask === 0 ? (
              <div style={styles.structureSteps}>
                <div style={styles.step}>
                  <div style={styles.stepNumber}>1</div>
                  <div style={styles.stepContent}>
                    <strong>Introduction</strong>
                    <p>Paraphrase the question</p>
                    <small>Example: "The line graph illustrates..."</small>
                  </div>
                </div>
                <div style={styles.step}>
                  <div style={styles.stepNumber}>2</div>
                  <div style={styles.stepContent}>
                    <strong>Overview</strong>
                    <p>Main trends without details</p>
                    <small>Example: "Overall, there was a shift from..."</small>
                  </div>
                </div>
                <div style={styles.step}>
                  <div style={styles.stepNumber}>3</div>
                  <div style={styles.stepContent}>
                    <strong>Details 1</strong>
                    <p>Specific data and comparisons</p>
                    <small>Example: "Coal production fell from..."</small>
                  </div>
                </div>
                <div style={styles.step}>
                  <div style={styles.stepNumber}>4</div>
                  <div style={styles.stepContent}>
                    <strong>Details 2</strong>
                    <p>More specific data</p>
                    <small>Example: "In contrast, renewables..."</small>
                  </div>
                </div>
              </div>
            ) : (
              <div style={styles.structureSteps}>
                <div style={styles.step}>
                  <div style={styles.stepNumber}>1</div>
                  <div style={styles.stepContent}>
                    <strong>Introduction</strong>
                    <p>Background + Thesis statement</p>
                    <small>Present both sides + your opinion</small>
                  </div>
                </div>
                <div style={styles.step}>
                  <div style={styles.stepNumber}>2</div>
                  <div style={styles.stepContent}>
                    <strong>Body 1</strong>
                    <p>First viewpoint + Example</p>
                    <small>Support with reasons and evidence</small>
                  </div>
                </div>
                <div style={styles.step}>
                  <div style={styles.stepNumber}>3</div>
                  <div style={styles.stepContent}>
                    <strong>Body 2</strong>
                    <p>Second viewpoint + Example</p>
                    <small>Show balanced perspective</small>
                  </div>
                </div>
                <div style={styles.step}>
                  <div style={styles.stepNumber}>4</div>
                  <div style={styles.stepContent}>
                    <strong>Body 3</strong>
                    <p>Your opinion + Reasons</p>
                    <small>Justify your position clearly</small>
                  </div>
                </div>
                <div style={styles.step}>
                  <div style={styles.stepNumber}>5</div>
                  <div style={styles.stepContent}>
                    <strong>Conclusion</strong>
                    <p>Restate thesis + Summary</p>
                    <small>End with strong concluding statement</small>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Common Mistakes */}
          <div style={styles.commonMistakes}>
            <h4>❌ Common Mistakes</h4>
            <ul style={styles.mistakesList}>
              {currentTask === 0 ? (
                <>
                  <li>No overview paragraph</li>
                  <li>Listing all data without grouping</li>
                  <li>Incorrect data interpretation</li>
                  <li>Using informal language</li>
                  <li>No comparisons between data</li>
                </>
              ) : (
                <>
                  <li>No clear position</li>
                  <li>Unbalanced arguments</li>
                  <li>No examples to support points</li>
                  <li>Weak conclusion</li>
                  <li>Informal vocabulary</li>
                </>
              )}
            </ul>
          </div>

          {/* Assessment Criteria */}
          <div style={styles.criteriaCard}>
            <h4>🎯 Assessment Criteria:</h4>
            <div style={styles.criteriaList}>
              <div style={styles.criterion}>
                <strong>Task Achievement/Response</strong>
                <p>{currentTask === 0 ? 'How well you describe the data' : 'How well you answer the question'}</p>
              </div>
              <div style={styles.criterion}>
                <strong>Coherence & Cohesion</strong>
                <p>Organization and linking of ideas</p>
              </div>
              <div style={styles.criterion}>
                <strong>Lexical Resource</strong>
                <p>Range and accuracy of vocabulary</p>
              </div>
              <div style={styles.criterion}>
                <strong>Grammatical Range</strong>
                <p>Variety and accuracy of grammar</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Results Modal */}
      {testResult && renderResultModal()}
    </div>
  )
}

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
    color: 'white',
    padding: '20px'
  },
  startScreen: {
    maxWidth: '1000px',
    margin: '0 auto',
    textAlign: 'center',
    padding: '40px 20px'
  },
  startSubtitle: {
    color: '#94a3b8',
    fontSize: '18px',
    marginBottom: '40px'
  },
  tasksOverview: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '30px',
    marginBottom: '40px'
  },
  taskCard: {
    background: 'rgba(30, 41, 59, 0.8)',
    padding: '30px',
    borderRadius: '15px',
    border: '1px solid rgba(59, 130, 246, 0.3)',
    textAlign: 'left'
  },
  taskHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '15px'
  },
  taskTime: {
    background: 'rgba(59, 130, 246, 0.2)',
    padding: '5px 15px',
    borderRadius: '20px',
    fontSize: '14px'
  },
  taskRequirements: {
    marginTop: '15px',
    color: '#94a3b8'
  },
  instructions: {
    background: 'rgba(30, 41, 59, 0.8)',
    padding: '25px',
    borderRadius: '15px',
    marginBottom: '40px',
    textAlign: 'left'
  },
  instructionList: {
    margin: '15px 0 0 20px',
    color: '#cbd5e1'
  },
  startTestButton: {
    padding: '15px 50px',
    background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    border: 'none',
    borderRadius: '10px',
    color: 'white',
    fontSize: '18px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s'
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '20px',
    background: 'rgba(30, 41, 59, 0.8)',
    borderRadius: '15px',
    marginBottom: '30px',
    backdropFilter: 'blur(10px)'
  },
  headerLeft: {
    flex: 1
  },
  headerRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px'
  },
  timer: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    background: 'rgba(255, 255, 255, 0.1)',
    padding: '10px 20px',
    borderRadius: '10px'
  },
  timerIcon: {
    fontSize: '1.2rem'
  },
  timerText: {
    fontSize: '1.2rem',
    fontWeight: 'bold'
  },
  wordCountDisplay: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    background: 'rgba(255, 255, 255, 0.1)',
    padding: '10px 15px',
    borderRadius: '10px'
  },
  wordCountLabel: {
    fontSize: '0.9rem',
    opacity: 0.8
  },
  wordCountValue: {
    fontSize: '1.2rem',
    fontWeight: 'bold'
  },
  submitButton: {
    background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
    color: 'white',
    border: 'none',
    padding: '12px 30px',
    borderRadius: '10px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer'
  },
  content: {
    display: 'grid',
    gridTemplateColumns: '1fr 1.5fr 1fr',
    gap: '25px',
    height: 'calc(100vh - 180px)'
  },
  instructionsColumn: {
    background: 'rgba(30, 41, 59, 0.7)',
    borderRadius: '15px',
    padding: '25px',
    overflowY: 'auto',
    border: '1px solid rgba(59, 130, 246, 0.3)'
  },
  taskNavigation: {
    display: 'flex',
    gap: '10px',
    marginBottom: '20px'
  },
  taskTab: {
    flex: 1,
    padding: '12px',
    background: 'rgba(255, 255, 255, 0.1)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    color: 'white',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '14px',
    transition: 'all 0.3s'
  },
  activeTaskTab: {
    background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
    borderColor: '#60a5fa'
  },
  completedTaskTab: {
    background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
  },
  taskTitle: {
    color: '#93c5fd',
    marginBottom: '15px'
  },
  instructionCard: {
    background: 'rgba(0, 0, 0, 0.2)',
    padding: '20px',
    borderRadius: '10px',
    marginBottom: '20px'
  },
  instructionHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '15px'
  },
  timeRecommendation: {
    background: 'rgba(59, 130, 246, 0.2)',
    padding: '5px 10px',
    borderRadius: '20px',
    fontSize: '14px'
  },
  graphContainer: {
    margin: '20px 0'
  },
  graph: {
    background: 'rgba(0, 0, 0, 0.2)',
    padding: '20px',
    borderRadius: '10px',
    marginTop: '10px'
  },
  graphHeader: {
    marginBottom: '20px'
  },
  graphTitle: {
    textAlign: 'center',
    marginBottom: '15px',
    color: '#93c5fd'
  },
  graphYears: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '0 20px'
  },
  yearLabel: {
    fontSize: '12px',
    color: '#94a3b8'
  },
  graphBars: {
    marginBottom: '20px'
  },
  barRow: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: '15px'
  },
  sourceLabel: {
    width: '100px',
    fontSize: '12px',
    color: '#cbd5e1'
  },
  barContainer: {
    flex: 1,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: '100px',
    padding: '0 10px'
  },
  barWrapper: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center'
  },
  bar: {
    width: '20px',
    borderRadius: '3px 3px 0 0',
    transition: 'height 0.3s'
  },
  barValue: {
    fontSize: '10px',
    marginTop: '5px',
    color: '#94a3b8'
  },
  graphLegend: {
    display: 'flex',
    justifyContent: 'center',
    gap: '20px',
    flexWrap: 'wrap'
  },
  legendItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '12px'
  },
  legendColor: {
    width: '12px',
    height: '12px',
    borderRadius: '3px'
  },
  requirementsCard: {
    background: 'rgba(16, 185, 129, 0.1)',
    padding: '20px',
    borderRadius: '10px',
    marginBottom: '20px',
    border: '1px solid rgba(16, 185, 129, 0.3)'
  },
  requirementsList: {
    margin: '10px 0 0 0',
    paddingLeft: '20px'
  },
  sampleButton: {
    width: '100%',
    padding: '12px',
    background: 'rgba(245, 158, 11, 0.1)',
    border: '1px solid rgba(245, 158, 11, 0.3)',
    color: 'white',
    borderRadius: '8px',
    cursor: 'pointer',
    marginBottom: '20px',
    fontSize: '14px'
  },
  sampleAnswer: {
    background: 'rgba(0, 0, 0, 0.2)',
    padding: '20px',
    borderRadius: '10px',
    marginBottom: '20px'
  },
  sampleHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '15px'
  },
  sampleWordCount: {
    background: 'rgba(255, 255, 255, 0.1)',
    padding: '5px 10px',
    borderRadius: '20px',
    fontSize: '12px'
  },
  sampleContent: {
    lineHeight: '1.6',
    color: '#cbd5e1'
  },
  sampleParagraph: {
    marginBottom: '15px'
  },
  sampleAssessment: {
    marginTop: '15px',
    padding: '15px',
    background: 'rgba(16, 185, 129, 0.1)',
    borderRadius: '8px',
    fontSize: '14px'
  },
  phrasesCard: {
    background: 'rgba(139, 92, 246, 0.1)',
    padding: '20px',
    borderRadius: '10px',
    border: '1px solid rgba(139, 92, 246, 0.3)'
  },
  phrasesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '10px',
    marginTop: '15px'
  },
  phraseItem: {
    background: 'rgba(255, 255, 255, 0.05)',
    padding: '10px',
    borderRadius: '6px',
    fontSize: '13px',
    textAlign: 'center'
  },
  editorColumn: {
    background: 'rgba(30, 41, 59, 0.7)',
    borderRadius: '15px',
    padding: '25px',
    display: 'flex',
    flexDirection: 'column',
    border: '1px solid rgba(59, 130, 246, 0.3)'
  },
  editorHeader: {
    marginBottom: '15px'
  },
  editorStats: {
    display: 'flex',
    justifyContent: 'space-around',
    background: 'rgba(0, 0, 0, 0.2)',
    padding: '10px',
    borderRadius: '8px'
  },
  statItem: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '5px'
  },
  editorContainer: {
    flex: 1,
    marginBottom: '20px'
  },
  textEditor: {
    width: '100%',
    height: '100%',
    minHeight: '400px',
    background: 'white',
    color: '#1f2937',
    border: '1px solid #4b5563',
    borderRadius: '8px',
    padding: '20px',
    fontSize: '16px',
    lineHeight: '1.6',
    resize: 'vertical',
    fontFamily: 'monospace'
  },
  progressSection: {
    marginTop: '20px'
  },
  progressBar: {
    height: '10px',
    background: 'rgba(255, 255, 255, 0.1)',
    borderRadius: '5px',
    overflow: 'hidden',
    marginBottom: '10px'
  },
  progressFill: {
    height: '100%',
    background: 'linear-gradient(90deg, #10b981, #059669)',
    transition: 'width 0.3s'
  },
  progressText: {
    textAlign: 'center',
    fontSize: '14px'
  },
  successText: {
    color: '#10b981'
  },
  warningText: {
    color: '#f59e0b'
  },
  feedbackSection: {
    marginTop: '20px',
    padding: '20px',
    background: 'rgba(59, 130, 246, 0.1)',
    borderRadius: '10px',
    border: '1px solid rgba(59, 130, 246, 0.3)'
  },
  feedbackCategory: {
    marginTop: '15px'
  },
  feedbackTitleSuccess: {
    color: '#10b981',
    marginBottom: '8px'
  },
  feedbackTitleInfo: {
    color: '#60a5fa',
    marginBottom: '8px'
  },
  feedbackList: {
    margin: '0',
    paddingLeft: '20px'
  },
  feedbackLoading: {
    color: '#60a5fa',
    textAlign: 'center',
    fontStyle: 'italic'
  },
  noFeedbackText: {
    color: '#94a3b8',
    textAlign: 'center',
    fontStyle: 'italic'
  },
  structureColumn: {
    background: 'rgba(30, 41, 59, 0.7)',
    borderRadius: '15px',
    padding: '25px',
    overflowY: 'auto',
    border: '1px solid rgba(59, 130, 246, 0.3)'
  },
  structureGuide: {
    marginBottom: '20px'
  },
  structureSteps: {
    marginTop: '15px'
  },
  step: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
    marginBottom: '15px',
    padding: '10px',
    background: 'rgba(255, 255, 255, 0.05)',
    borderRadius: '8px'
  },
  stepNumber: {
    width: '30px',
    height: '30px',
    background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold'
  },
  stepContent: {
    flex: 1
  },
  commonMistakes: {
    background: 'rgba(239, 68, 68, 0.1)',
    padding: '20px',
    borderRadius: '10px',
    marginBottom: '20px',
    border: '1px solid rgba(239, 68, 68, 0.3)'
  },
  mistakesList: {
    margin: '10px 0 0 0',
    paddingLeft: '20px'
  },
  criteriaCard: {
    background: 'rgba(16, 185, 129, 0.1)',
    padding: '20px',
    borderRadius: '10px',
    border: '1px solid rgba(16, 185, 129, 0.3)'
  },
  criteriaList: {
    marginTop: '15px'
  },
  criterion: {
    marginBottom: '15px',
    padding: '10px',
    background: 'rgba(255, 255, 255, 0.05)',
    borderRadius: '8px'
  },
  // Results Modal
  resultModal: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'rgba(0, 0, 0, 0.8)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2000,
    padding: '20px'
  },
  resultContent: {
    background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
    borderRadius: '20px',
    padding: '30px',
    maxWidth: '800px',
    width: '100%',
    maxHeight: '90vh',
    overflowY: 'auto',
    border: '1px solid rgba(59, 130, 246, 0.3)'
  },
  scoreSummary: {
    display: 'flex',
    alignItems: 'center',
    gap: '40px',
    marginBottom: '30px'
  },
  overallScore: {
    width: '150px',
    height: '150px',
    background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
    borderRadius: '50%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center'
  },
  overallNumber: {
    fontSize: '3.5rem',
    fontWeight: 'bold'
  },
  overallLabel: {
    fontSize: '0.9rem',
    opacity: 0.9
  },
  taskScores: {
    flex: 1,
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '20px'
  },
  taskScore: {
    background: 'rgba(255, 255, 255, 0.05)',
    padding: '20px',
    borderRadius: '10px',
    textAlign: 'center'
  },
  taskName: {
    fontSize: '14px',
    color: '#94a3b8',
    marginBottom: '5px'
  },
  taskNumber: {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    color: '#60a5fa'
  },
  taskWords: {
    fontSize: '12px',
    color: '#94a3b8',
    marginTop: '5px'
  },
  timeSection: {
    marginBottom: '30px'
  },
  timeStat: {
    textAlign: 'center',
    background: 'rgba(255, 255, 255, 0.05)',
    padding: '20px',
    borderRadius: '10px'
  },
  timeLabel: {
    fontSize: '14px',
    color: '#94a3b8',
    marginBottom: '10px'
  },
  timeValue: {
    fontSize: '2rem',
    fontWeight: 'bold',
    color: '#60a5fa'
  },
  bandDescriptors: {
    background: 'rgba(59, 130, 246, 0.1)',
    padding: '20px',
    borderRadius: '10px',
    marginBottom: '30px',
    border: '1px solid rgba(59, 130, 246, 0.3)'
  },
  descriptorGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '15px',
    marginTop: '15px'
  },
  descriptorItem: {
    background: 'rgba(255, 255, 255, 0.05)',
    padding: '15px',
    borderRadius: '8px'
  },
  recommendations: {
    background: 'rgba(16, 185, 129, 0.1)',
    padding: '20px',
    borderRadius: '10px',
    marginBottom: '30px',
    border: '1px solid rgba(16, 185, 129, 0.3)'
  },
  recList: {
    margin: '15px 0 0 20px'
  },
  buttonsRow: {
    display: 'flex',
    gap: '20px'
  },
  continueButton: {
    flex: 1,
    padding: '15px',
    background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
    border: 'none',
    borderRadius: '10px',
    color: 'white',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer'
  },
  switchTaskButton: {
    flex: 1,
    padding: '15px',
    background: 'rgba(255, 255, 255, 0.1)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    borderRadius: '10px',
    color: 'white',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer'
  }
}

export default EnhancedWritingTest