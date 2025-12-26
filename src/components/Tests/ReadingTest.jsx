// ReadingTest.jsx - To'liq versiya (Mock test ma'lumotlari bilan)
import React, { useState, useEffect, useRef } from 'react'
import { useTests } from './TestContext'
import { motion } from 'framer-motion'

const EnhancedReadingTest = ({ test }) => {
  const { submitTest } = useTests()
  const [currentPassage, setCurrentPassage] = useState(0)
  const [answers, setAnswers] = useState({})
  const [timeRemaining, setTimeRemaining] = useState(60 * 60)
  const [testStarted, setTestStarted] = useState(false)
  const [highlightedText, setHighlightedText] = useState('')
  const [showAnswerKey, setShowAnswerKey] = useState(false)
  const [testResult, setTestResult] = useState(null)
  
  const timerRef = useRef(null)
  
  // Mock reading passages and questions
  const mockPassages = [
    {
      id: 1,
      title: 'The History of Chocolate',
      content: `Chocolate has a rich history dating back to ancient Mesoamerican civilizations. The Olmecs, one of the earliest civilizations in Latin America, were the first to turn the cacao plant into chocolate. They drank their chocolate during rituals and used it as medicine.

Centuries later, the Mayans praised chocolate as the drink of the gods. Mayan chocolate was a revered beverage made of roasted and ground cacao seeds mixed with chilies, water, and cornmeal. The Mayans poured this mixture from one pot to another, creating a thick foamy beverage called "xocolatl," meaning "bitter water."

When the Aztecs took over, they too began cultivating cacao beans. They believed chocolate was a gift from the god Quetzalcoatl, and they valued cacao beans so highly that they used them as currency. Unlike the Mayans, the Aztecs liked their chocolate cold and added various flavorings like honey, vanilla, and even chili peppers.

The Spanish conquest of the Aztecs brought chocolate to Europe in the 16th century. Initially, it was a drink reserved for Spanish nobility. The Spanish added sugar and honey to counteract the natural bitterness, removing chili peppers and other spices favored by Mesoamericans. Chocolate slowly spread throughout Europe, becoming a popular drink among aristocrats.

The Industrial Revolution brought major changes to chocolate production. In 1828, Coenraad van Houten invented the cocoa press, which could separate cocoa butter from roasted cacao beans. This innovation made it possible to create powdered chocolate, which was cheaper to produce and easier to mix with water. In 1847, Joseph Fry discovered how to make chocolate moldable by adding back melted cacao butter. This led to the creation of the first modern chocolate bar.

The late 19th and early 20th centuries saw the rise of famous chocolate companies like Cadbury, Nestlé, and Hershey. Milton S. Hershey invented mass-production techniques that made chocolate affordable for the general public. Today, chocolate is a global industry worth billions, with Switzerland leading in per capita consumption.`,
      wordCount: 350,
      difficulty: 'Medium'
    },
    {
      id: 2,
      title: 'Renewable Energy Technologies',
      content: `The global shift toward renewable energy represents one of the most significant transitions in modern history. Renewable energy, derived from natural processes that are constantly replenished, includes sunlight, wind, rain, tides, waves, and geothermal heat.

Solar energy has experienced remarkable growth in recent decades. Photovoltaic (PV) technology converts sunlight directly into electricity using semiconducting materials. The efficiency of solar panels has increased from about 15% in the 1990s to over 22% today, while costs have plummeted by more than 80% since 2010. Large-scale solar farms now compete with traditional power plants in many regions, and rooftop solar installations have empowered homeowners to become energy producers.

Wind power has emerged as another leading renewable source. Modern wind turbines can generate enough electricity to power hundreds of homes. Offshore wind farms, situated in oceans and seas, benefit from stronger and more consistent winds than land-based installations. The United Kingdom leads in offshore wind capacity, followed by Germany and China. Advances in turbine design, including larger blades and taller towers, have significantly increased energy capture.

Hydropower remains the largest source of renewable electricity globally. While large dams face environmental criticism for disrupting ecosystems and displacing communities, new approaches like run-of-the-river hydro and small-scale installations offer more sustainable alternatives. Pumped-storage hydropower acts as a giant battery, storing energy by pumping water uphill during low demand and releasing it through turbines during peak hours.

The transition to renewables faces challenges including intermittency, storage limitations, and grid integration. However, innovations in battery technology, smart grids, and hydrogen production are addressing these issues. The International Energy Agency projects that renewables will account for 90% of new power capacity through 2025, signaling an irreversible shift toward clean energy.`,
      wordCount: 320,
      difficulty: 'Hard'
    },
    {
      id: 3,
      title: 'The Psychology of Decision Making',
      content: `Human decision-making represents a complex interplay between cognitive processes, emotional responses, and environmental factors. Understanding how individuals make choices has profound implications for economics, marketing, public policy, and personal development.

Traditional economic theory, rooted in the concept of Homo economicus, assumes rational decision-making where individuals maximize utility with perfect information. However, behavioral economics, pioneered by psychologists Daniel Kahneman and Amos Tversky, reveals systematic deviations from rationality. Their prospect theory demonstrates that people value gains and losses differently, exhibiting loss aversion—the tendency to prefer avoiding losses over acquiring equivalent gains.

Cognitive biases significantly influence decisions. The confirmation bias leads individuals to seek, interpret, and remember information that confirms preexisting beliefs. The anchoring effect occurs when people rely too heavily on the first piece of information encountered (the "anchor") when making decisions. Availability heuristic makes people overestimate the likelihood of events that are easily recalled, often influenced by recent or dramatic examples.

Emotions play a crucial yet often underestimated role in decision-making. Antonio Damasio's research on patients with prefrontal cortex damage revealed that emotions are essential for rational decisions. Without emotional signals, these patients struggled with simple choices despite intact cognitive abilities. The somatic marker hypothesis suggests that bodily reactions ("gut feelings") guide decision-making, particularly in complex situations with incomplete information.

The dual-process theory distinguishes between two cognitive systems: System 1 (fast, automatic, emotional) and System 2 (slow, deliberate, logical). Most daily decisions rely on System 1, conserving mental energy. However, this can lead to errors in judgment. Effective decision-making involves recognizing when to engage System 2 for important choices.

Nudging, a concept developed by Richard Thaler and Cass Sunstein, leverages behavioral insights to guide choices without restricting freedom. Small changes in how options are presented—such as making healthier foods more visible or simplifying forms—can significantly impact decisions. Governments worldwide have established nudge units to improve policy outcomes.

Understanding decision-making mechanisms enables better personal choices and more effective organizational strategies. By recognizing cognitive limitations and emotional influences, individuals can develop strategies to overcome biases and make more informed decisions.`,
      wordCount: 380,
      difficulty: 'Very Hard'
    }
  ]

  const mockQuestions = [
    // Passage 1 Questions (1-13)
    { id: 1, passageId: 1, type: 'multiple-choice', question: 'What was the original use of chocolate by the Olmecs?', options: ['As currency', 'As medicine and in rituals', 'As a dessert', 'As a cooking ingredient'], correctAnswer: 1, explanation: 'The passage states: "They drank their chocolate during rituals and used it as medicine."' },
    { id: 2, passageId: 1, type: 'multiple-choice', question: 'What does "xocolatl" mean?', options: ['Sweet water', 'Bitter water', 'Chocolate drink', 'Gods\' drink'], correctAnswer: 1, explanation: 'The passage explicitly says: "meaning \'bitter water\'"' },
    { id: 3, passageId: 1, type: 'true-false', statement: 'The Mayans used cacao beans as currency.', correctAnswer: 1, explanation: 'False - It was the Aztecs who used cacao beans as currency, not the Mayans.' },
    { id: 4, passageId: 1, type: 'true-false', statement: 'The Spanish added sugar to chocolate to make it sweeter.', correctAnswer: 0, explanation: 'True - The passage states: "The Spanish added sugar and honey to counteract the natural bitterness."' },
    { id: 5, passageId: 1, type: 'multiple-choice', question: 'Who invented the cocoa press?', options: ['Joseph Fry', 'Milton Hershey', 'Coenraad van Houten', 'Spanish nobility'], correctAnswer: 2, explanation: 'The passage says: "In 1828, Coenraad van Houten invented the cocoa press."' },
    { id: 6, passageId: 1, type: 'sentence-completion', sentence: 'Joseph Fry discovered how to make chocolate __________ by adding back melted cacao butter.', correctAnswer: 'moldable', explanation: 'The passage states: "Joseph Fry discovered how to make chocolate moldable by adding back melted cacao butter."' },
    { id: 7, passageId: 1, type: 'multiple-choice', question: 'Which country leads in per capita chocolate consumption?', options: ['United States', 'Switzerland', 'Germany', 'Belgium'], correctAnswer: 1, explanation: 'The passage says: "with Switzerland leading in per capita consumption."' },
    { id: 8, passageId: 1, type: 'true-false', statement: 'Chocolate was initially popular among all social classes in Europe.', correctAnswer: 1, explanation: 'False - It was initially reserved for Spanish nobility.' },
    { id: 9, passageId: 1, type: 'matching-headings', paragraph: 2, correctHeading: 'Mayan chocolate traditions', explanation: 'Paragraph 2 discusses Mayan chocolate practices.' },
    { id: 10, passageId: 1, type: 'matching-headings', paragraph: 3, correctHeading: 'Aztec innovations', explanation: 'Paragraph 3 covers Aztec contributions to chocolate.' },
    { id: 11, passageId: 1, type: 'matching-headings', paragraph: 4, correctHeading: 'European adaptation', explanation: 'Paragraph 4 describes how Europeans adapted chocolate.' },
    { id: 12, passageId: 1, type: 'matching-headings', paragraph: 5, correctHeading: 'Industrial revolution impact', explanation: 'Paragraph 5 discusses industrial changes in chocolate production.' },
    { id: 13, passageId: 1, type: 'summary-completion', summary: 'Chocolate originated in __________ civilizations and spread to Europe through __________.', wordBank: ['Mesoamerican', 'African', 'Spanish conquest', 'trade routes'], correctAnswers: ['Mesoamerican', 'Spanish conquest'], explanation: 'The passage discusses Mesoamerican origins and Spanish introduction to Europe.' },
    
    // Passage 2 Questions (14-26)
    { id: 14, passageId: 2, type: 'multiple-choice', question: 'What is the main advantage of offshore wind farms?', options: ['Lower cost', 'Stronger winds', 'Easier maintenance', 'Smaller size'], correctAnswer: 1, explanation: 'The passage states they "benefit from stronger and more consistent winds."' },
    { id: 15, passageId: 2, type: 'multiple-choice', question: 'By how much have solar panel costs decreased since 2010?', options: ['50%', '60%', '70%', '80%'], correctAnswer: 3, explanation: 'The passage says: "costs have plummeted by more than 80% since 2010."' },
    { id: 16, passageId: 2, type: 'true-false', statement: 'Hydropower is the smallest source of renewable energy.', correctAnswer: 1, explanation: 'False - It says hydropower "remains the largest source of renewable electricity."' },
    { id: 17, passageId: 2, type: 'true-false', statement: 'Pumped-storage hydropower acts as an energy storage system.', correctAnswer: 0, explanation: 'True - It "acts as a giant battery" according to the passage.' },
    { id: 18, passageId: 2, type: 'multiple-choice', question: 'What percentage of new power capacity will renewables account for by 2025?', options: ['70%', '80%', '90%', '95%'], correctAnswer: 2, explanation: 'The passage says: "renewables will account for 90% of new power capacity through 2025."' },
    { id: 19, passageId: 2, type: 'sentence-completion', sentence: 'Solar panels convert sunlight directly into __________ using photovoltaic technology.', correctAnswer: 'electricity', explanation: 'The passage states: "converts sunlight directly into electricity using photovoltaic technology."' },
    { id: 20, passageId: 2, type: 'multiple-choice', question: 'Which country leads in offshore wind capacity?', options: ['China', 'Germany', 'United Kingdom', 'United States'], correctAnswer: 2, explanation: 'The passage says: "The United Kingdom leads in offshore wind capacity."' },
    { id: 21, passageId: 2, type: 'true-false', statement: 'Run-of-the-river hydro is considered less sustainable than large dams.', correctAnswer: 1, explanation: 'False - The passage suggests it\'s "more sustainable."' },
    { id: 22, passageId: 2, type: 'matching-headings', paragraph: 2, correctHeading: 'Solar energy growth', explanation: 'Paragraph 2 discusses solar energy advancements.' },
    { id: 23, passageId: 2, type: 'matching-headings', paragraph: 3, correctHeading: 'Wind power development', explanation: 'Paragraph 3 covers wind energy technologies.' },
    { id: 24, passageId: 2, type: 'matching-headings', paragraph: 4, correctHeading: 'Hydropower innovations', explanation: 'Paragraph 4 discusses different hydropower approaches.' },
    { id: 25, passageId: 2, type: 'matching-headings', paragraph: 5, correctHeading: 'Future challenges and solutions', explanation: 'Paragraph 5 addresses challenges and innovations.' },
    { id: 26, passageId: 2, type: 'summary-completion', summary: 'The transition to renewable energy faces challenges such as __________ and __________.', wordBank: ['intermittency', 'high costs', 'storage limitations', 'public resistance'], correctAnswers: ['intermittency', 'storage limitations'], explanation: 'The passage mentions these as key challenges.' },
    
    // Passage 3 Questions (27-40)
    { id: 27, passageId: 3, type: 'multiple-choice', question: 'What does Homo economicus assume about decision-making?', options: ['Emotional', 'Irrational', 'Rational', 'Random'], correctAnswer: 2, explanation: 'The passage states it "assumes rational decision-making."' },
    { id: 28, passageId: 3, type: 'multiple-choice', question: 'Who developed prospect theory?', options: ['Richard Thaler', 'Daniel Kahneman and Amos Tversky', 'Antonio Damasio', 'Cass Sunstein'], correctAnswer: 1, explanation: 'The passage mentions "psychologists Daniel Kahneman and Amos Tversky."' },
    { id: 29, passageId: 3, type: 'true-false', statement: 'Loss aversion means people prefer gains over avoiding losses.', correctAnswer: 1, explanation: 'False - It\'s the opposite: preferring to avoid losses over acquiring gains.' },
    { id: 30, passageId: 3, type: 'true-false', statement: 'The anchoring effect relies on the first piece of information.', correctAnswer: 0, explanation: 'True - The passage defines anchoring this way.' },
    { id: 31, passageId: 3, type: 'multiple-choice', question: 'What did Antonio Damasio\'s research reveal?', options: ['Emotions hinder decisions', 'Emotions are unnecessary', 'Emotions are essential', 'Emotions cause bias'], correctAnswer: 2, explanation: 'The passage says: "emotions are essential for rational decisions."' },
    { id: 32, passageId: 3, type: 'sentence-completion', sentence: 'System 1 thinking is described as fast, automatic, and __________.', correctAnswer: 'emotional', explanation: 'The passage describes System 1 as "fast, automatic, emotional."' },
    { id: 33, passageId: 3, type: 'multiple-choice', question: 'What is the purpose of nudging?', options: ['Force decisions', 'Guide choices', 'Eliminate options', 'Complicate choices'], correctAnswer: 1, explanation: 'The passage says nudging "leverages behavioral insights to guide choices."' },
    { id: 34, passageId: 3, type: 'true-false', statement: 'Most daily decisions rely on System 2 thinking.', correctAnswer: 1, explanation: 'False - The passage says most rely on System 1 to conserve mental energy.' },
    { id: 35, passageId: 3, type: 'matching-headings', paragraph: 2, correctHeading: 'Behavioral economics insights', explanation: 'Paragraph 2 introduces behavioral economics concepts.' },
    { id: 36, passageId: 3, type: 'matching-headings', paragraph: 3, correctHeading: 'Cognitive biases', explanation: 'Paragraph 3 discusses various cognitive biases.' },
    { id: 37, passageId: 3, type: 'matching-headings', paragraph: 4, correctHeading: 'Role of emotions', explanation: 'Paragraph 4 covers the emotional aspect of decision-making.' },
    { id: 38, passageId: 3, type: 'matching-headings', paragraph: 5, correctHeading: 'Dual-process theory', explanation: 'Paragraph 5 explains System 1 and System 2 thinking.' },
    { id: 39, passageId: 3, type: 'matching-headings', paragraph: 6, correctHeading: 'Nudging concept', explanation: 'Paragraph 6 describes the nudging approach.' },
    { id: 40, passageId: 3, type: 'summary-completion', summary: 'Effective decision-making requires recognizing cognitive __________ and engaging __________ thinking when needed.', wordBank: ['strengths', 'limitations', 'System 1', 'System 2'], correctAnswers: ['limitations', 'System 2'], explanation: 'The passage emphasizes recognizing limitations and using System 2 for important decisions.' }
  ]

  // Use mock data
  const passages = mockPassages
  const allQuestions = mockQuestions
  const currentPassageQuestions = allQuestions.filter(q => q.passageId === currentPassage + 1)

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

  const handleAnswerSelect = (questionId, answer) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }))
  }

  const calculateScore = () => {
    let correct = 0
    allQuestions.forEach(q => {
      const userAnswer = answers[q.id]
      if (userAnswer !== undefined) {
        if (Array.isArray(q.correctAnswer)) {
          if (q.correctAnswer.includes(userAnswer)) correct++
        } else if (q.correctAnswer === userAnswer) {
          correct++
        }
      }
    })
    
    // Calculate band score (IELTS scale)
    const percentage = (correct / 40) * 100
    let band = 0
    
    if (percentage >= 90) band = 9.0
    else if (percentage >= 85) band = 8.5
    else if (percentage >= 80) band = 8.0
    else if (percentage >= 75) band = 7.5
    else if (percentage >= 70) band = 7.0
    else if (percentage >= 65) band = 6.5
    else if (percentage >= 60) band = 6.0
    else if (percentage >= 55) band = 5.5
    else if (percentage >= 50) band = 5.0
    else if (percentage >= 45) band = 4.5
    else if (percentage >= 40) band = 4.0
    else band = 3.5
    
    return {
      correct,
      total: 40,
      percentage: parseFloat(percentage.toFixed(1)),
      band: parseFloat(band.toFixed(1))
    }
  }

  const handleSubmit = () => {
    clearInterval(timerRef.current)
    const timeSpent = 3600 - timeRemaining
    
    const score = calculateScore()
    const result = {
      score: score.band,
      correctAnswers: score.correct,
      totalQuestions: 40,
      timeSpent,
      answers,
      submittedAt: new Date().toISOString()
    }
    
    setTestResult(result)
    
    // Submit to context if needed
    if (test?.id) {
      submitTest(test.id, 'reading', answers, timeSpent)
    }
    
    showResultModal(result)
  }

  const showResultModal = (result) => {
    setTestResult(result)
    // Modal logic here
    console.log('Reading result:', result)
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`
  }

  const getQuestionTypeName = (type) => {
    const types = {
      'multiple-choice': 'Multiple Choice',
      'true-false': 'True/False/Not Given',
      'matching-headings': 'Matching Headings',
      'summary-completion': 'Summary Completion',
      'sentence-completion': 'Sentence Completion'
    }
    return types[type] || type
  }

  const renderAnswerKey = (question) => {
    if (question.type === 'multiple-choice') {
      return question.options[question.correctAnswer]
    } else if (question.type === 'true-false') {
      return question.correctAnswer === 0 ? 'True' : question.correctAnswer === 1 ? 'False' : 'Not Given'
    } else if (question.type === 'sentence-completion') {
      return question.correctAnswer
    } else if (question.type === 'summary-completion') {
      return question.correctAnswers.join(', ')
    } else if (question.type === 'matching-headings') {
      return question.correctHeading
    }
    return 'N/A'
  }

  const renderTestResult = () => {
    if (!testResult) return null
    
    const { correct, total, percentage, band } = calculateScore()
    
    return (
      <div style={styles.resultModal}>
        <div style={styles.resultContent}>
          <h2>📊 Reading Test Results</h2>
          
          <div style={styles.scoreSummary}>
            <div style={styles.bandScore}>
              <div style={styles.bandNumber}>{band}</div>
              <div style={styles.bandLabel}>IELTS Band Score</div>
            </div>
            
            <div style={styles.scoreDetails}>
              <div style={styles.detailItem}>
                <span>Correct Answers:</span>
                <strong>{correct}/{total}</strong>
              </div>
              <div style={styles.detailItem}>
                <span>Accuracy:</span>
                <strong>{percentage}%</strong>
              </div>
              <div style={styles.detailItem}>
                <span>Time Spent:</span>
                <strong>{formatTime(testResult.timeSpent)}</strong>
              </div>
            </div>
          </div>
          
          <div style={styles.recommendations}>
            <h4>📝 Recommendations:</h4>
            {band >= 7.0 ? (
              <p>Excellent performance! You have strong reading comprehension skills.</p>
            ) : band >= 6.0 ? (
              <p>Good work! Focus on improving your skimming and scanning techniques.</p>
            ) : (
              <p>Practice more with different text types and build your vocabulary.</p>
            )}
          </div>
          
          <div style={styles.mistakesSection}>
            <h4>❌ Mistakes Analysis:</h4>
            <div style={styles.mistakesList}>
              {allQuestions.filter(q => {
                const userAnswer = answers[q.id]
                if (userAnswer === undefined) return false
                if (Array.isArray(q.correctAnswer)) {
                  return !q.correctAnswer.includes(userAnswer)
                }
                return q.correctAnswer !== userAnswer
              }).map((q, idx) => (
                <div key={idx} style={styles.mistakeItem}>
                  <p><strong>Question {q.id}:</strong> {q.question || q.statement || q.sentence}</p>
                  <p>Your answer: {answers[q.id]}</p>
                  <p>Correct answer: {renderAnswerKey(q)}</p>
                  <p style={styles.explanationText}>{q.explanation}</p>
                </div>
              ))}
            </div>
          </div>
          
          <button 
            onClick={() => setTestResult(null)}
            style={styles.closeButton}
          >
            Close Results
          </button>
        </div>
      </div>
    )
  }

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <div style={styles.titleSection}>
          <h1>📖 IELTS Reading Test</h1>
          <p style={styles.subtitle}>
            Passage {currentPassage + 1} of {passages.length} • Academic Module
          </p>
        </div>
        
        <div style={styles.timerSection}>
          <div style={styles.timer}>
            <span style={styles.timerIcon}>⏱️</span>
            <span style={styles.timeText}>{formatTime(timeRemaining)}</span>
          </div>
          {!testStarted ? (
            <button onClick={startTest} style={styles.startButton}>
              Start Test
            </button>
          ) : (
            <button onClick={handleSubmit} style={styles.submitButton}>
              Submit
            </button>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div style={styles.content}>
        {/* Left Column - Passage */}
        <div style={styles.passageColumn}>
          <div style={styles.passageHeader}>
            <h3 style={styles.passageTitle}>
              Passage {currentPassage + 1}: {passages[currentPassage]?.title}
            </h3>
            <div style={styles.passageMeta}>
              <span>Words: {passages[currentPassage]?.wordCount}</span>
              <span>Difficulty: {passages[currentPassage]?.difficulty}</span>
            </div>
          </div>

          <div 
            style={styles.passageContent}
            onMouseUp={() => {
              const selection = window.getSelection()
              if (selection.toString().trim()) {
                setHighlightedText(selection.toString())
              }
            }}
          >
            {passages[currentPassage]?.content.split('\n\n').map((paragraph, idx) => (
              <p key={idx} style={styles.paragraph}>
                {paragraph}
              </p>
            ))}
          </div>

          {/* Passage Navigation */}
          <div style={styles.passageNavigation}>
            {passages.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentPassage(idx)}
                style={{
                  ...styles.passageNavButton,
                  ...(currentPassage === idx && styles.activePassageButton)
                }}
              >
                Passage {idx + 1}
              </button>
            ))}
          </div>
        </div>

        {/* Right Column - Questions */}
        <div style={styles.questionsColumn}>
          <div style={styles.questionsHeader}>
            <h3>Questions {currentPassageQuestions[0]?.id} - {
              currentPassageQuestions[currentPassageQuestions.length - 1]?.id
            }</h3>
            <button
              onClick={() => setShowAnswerKey(!showAnswerKey)}
              style={styles.answerKeyButton}
            >
              {showAnswerKey ? 'Hide' : 'Show'} Answer Key
            </button>
          </div>

          {/* Question Stats */}
          <div style={styles.questionStats}>
            {Object.entries(
              currentPassageQuestions.reduce((acc, q) => {
                acc[q.type] = (acc[q.type] || 0) + 1
                return acc
              }, {})
            ).map(([type, count]) => (
              <div key={type} style={styles.questionTypeBadge}>
                {getQuestionTypeName(type)}: {count}
              </div>
            ))}
          </div>

          {/* Questions List */}
          <div style={styles.questionsList}>
            {currentPassageQuestions.map((question, idx) => (
              <motion.div
                key={question.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                style={styles.questionCard}
              >
                <div style={styles.questionHeader}>
                  <div style={styles.questionNumber}>
                    Q{question.id}
                  </div>
                  <div style={styles.questionType}>
                    {getQuestionTypeName(question.type)}
                  </div>
                </div>

                <div style={styles.questionText}>
                  {question.question || question.statement || question.sentence}
                </div>

                {/* Render different question types */}
                {question.type === 'multiple-choice' && (
                  <div style={styles.multipleChoiceOptions}>
                    {question.options.map((option, optIdx) => (
                      <div
                        key={optIdx}
                        onClick={() => handleAnswerSelect(question.id, optIdx)}
                        style={{
                          ...styles.option,
                          ...(answers[question.id] === optIdx && styles.selectedOption),
                          ...(showAnswerKey && optIdx === question.correctAnswer && styles.correctOption)
                        }}
                      >
                        <div style={styles.optionMarker}>
                          {String.fromCharCode(65 + optIdx)}
                        </div>
                        <div style={styles.optionText}>
                          {option}
                          {showAnswerKey && optIdx === question.correctAnswer && (
                            <span style={styles.correctBadge}> ✓ Correct</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {question.type === 'true-false' && (
                  <div style={styles.trueFalseOptions}>
                    {['True', 'False', 'Not Given'].map((option, optIdx) => (
                      <button
                        key={optIdx}
                        onClick={() => handleAnswerSelect(question.id, optIdx)}
                        style={{
                          ...styles.tfButton,
                          ...(answers[question.id] === optIdx && styles.selectedTFButton),
                          ...(showAnswerKey && optIdx === question.correctAnswer && styles.correctTFButton)
                        }}
                      >
                        {option}
                        {showAnswerKey && optIdx === question.correctAnswer && ' ✓'}
                      </button>
                    ))}
                  </div>
                )}

                {question.type === 'sentence-completion' && (
                  <div style={styles.sentenceCompletion}>
                    <p>{question.sentence}</p>
                    <input
                      type="text"
                      value={answers[question.id] || ''}
                      onChange={(e) => handleAnswerSelect(question.id, e.target.value)}
                      style={styles.sentenceInput}
                      placeholder="Type your answer..."
                    />
                    {showAnswerKey && (
                      <div style={styles.correctAnswer}>
                        Correct answer: <strong>{question.correctAnswer}</strong>
                      </div>
                    )}
                  </div>
                )}

                {showAnswerKey && question.explanation && (
                  <div style={styles.explanation}>
                    <strong>Explanation:</strong> {question.explanation}
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Progress */}
          <div style={styles.progressSection}>
            <div style={styles.progressStats}>
              <div style={styles.statItem}>
                <div style={styles.statLabel}>Answered</div>
                <div style={styles.statValue}>
                  {Object.keys(answers).length} / 40
                </div>
              </div>
              <div style={styles.statItem}>
                <div style={styles.statLabel}>Remaining Time</div>
                <div style={styles.statValue}>
                  {formatTime(timeRemaining)}
                </div>
              </div>
            </div>
            
            <div style={styles.progressBar}>
              <div 
                style={{
                  width: `${(Object.keys(answers).length / 40) * 100}%`,
                  ...styles.progressFill
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Highlighted Text Panel */}
      {highlightedText && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          style={styles.highlightPanel}
        >
          <div style={styles.highlightHeader}>
            <span>📌 Highlighted Text</span>
            <button onClick={() => setHighlightedText('')}>✕</button>
          </div>
          <div style={styles.highlightContent}>
            "{highlightedText}"
          </div>
        </motion.div>
      )}

      {/* Test Results Modal */}
      {testResult && renderTestResult()}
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
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '30px',
    padding: '20px',
    background: 'rgba(30, 41, 59, 0.8)',
    borderRadius: '15px',
    backdropFilter: 'blur(10px)'
  },
  titleSection: {
    flex: 1
  },
  subtitle: {
    color: '#94a3b8',
    marginTop: '5px'
  },
  timerSection: {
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
  timeText: {
    fontSize: '1.2rem',
    fontWeight: 'bold'
  },
  startButton: {
    padding: '10px 30px',
    background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    border: 'none',
    borderRadius: '8px',
    color: 'white',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer'
  },
  submitButton: {
    padding: '10px 30px',
    background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
    border: 'none',
    borderRadius: '8px',
    color: 'white',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer'
  },
  content: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '30px',
    height: 'calc(100vh - 150px)'
  },
  passageColumn: {
    background: 'rgba(30, 41, 59, 0.7)',
    borderRadius: '15px',
    padding: '25px',
    overflowY: 'auto',
    border: '1px solid rgba(59, 130, 246, 0.3)'
  },
  passageHeader: {
    marginBottom: '20px'
  },
  passageTitle: {
    color: '#93c5fd',
    marginBottom: '10px'
  },
  passageMeta: {
    display: 'flex',
    gap: '20px',
    color: '#94a3b8',
    fontSize: '0.9rem'
  },
  passageContent: {
    lineHeight: '1.8',
    fontSize: '16px',
    color: '#e5e7eb',
    marginBottom: '20px',
    userSelect: 'text'
  },
  paragraph: {
    marginBottom: '20px',
    textAlign: 'justify'
  },
  passageNavigation: {
    display: 'flex',
    gap: '10px',
    marginTop: '20px'
  },
  passageNavButton: {
    flex: 1,
    padding: '10px',
    background: 'rgba(255, 255, 255, 0.1)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    color: 'white',
    borderRadius: '8px',
    cursor: 'pointer'
  },
  activePassageButton: {
    background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
    borderColor: '#60a5fa'
  },
  questionsColumn: {
    background: 'rgba(30, 41, 59, 0.7)',
    borderRadius: '15px',
    padding: '25px',
    overflowY: 'auto',
    border: '1px solid rgba(59, 130, 246, 0.3)'
  },
  questionsHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px'
  },
  answerKeyButton: {
    padding: '8px 16px',
    background: 'rgba(245, 158, 11, 0.2)',
    border: '1px solid rgba(245, 158, 11, 0.3)',
    color: 'white',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px'
  },
  questionStats: {
    display: 'flex',
    gap: '10px',
    flexWrap: 'wrap',
    marginBottom: '20px'
  },
  questionTypeBadge: {
    background: 'rgba(59, 130, 246, 0.2)',
    padding: '6px 12px',
    borderRadius: '20px',
    fontSize: '12px',
    color: '#93c5fd'
  },
  questionsList: {
    marginBottom: '20px'
  },
  questionCard: {
    background: 'rgba(15, 23, 42, 0.5)',
    padding: '20px',
    borderRadius: '10px',
    marginBottom: '15px',
    border: '1px solid rgba(255, 255, 255, 0.1)'
  },
  questionHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '15px'
  },
  questionNumber: {
    background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
    padding: '6px 12px',
    borderRadius: '20px',
    fontSize: '14px',
    fontWeight: '600'
  },
  questionType: {
    fontSize: '12px',
    color: '#94a3b8'
  },
  questionText: {
    marginBottom: '15px',
    color: '#e2e8f0'
  },
  multipleChoiceOptions: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px'
  },
  option: {
    display: 'flex',
    alignItems: 'center',
    padding: '12px 15px',
    background: 'rgba(255, 255, 255, 0.05)',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'all 0.3s',
    border: '1px solid rgba(255, 255, 255, 0.1)'
  },
  selectedOption: {
    background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
    borderColor: '#60a5fa'
  },
  correctOption: {
    background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    borderColor: '#34d399'
  },
  optionMarker: {
    width: '24px',
    height: '24px',
    borderRadius: '50%',
    background: 'rgba(255, 255, 255, 0.1)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: '15px',
    fontSize: '12px',
    fontWeight: '600'
  },
  optionText: {
    flex: 1
  },
  correctBadge: {
    color: '#10b981',
    marginLeft: '10px',
    fontWeight: '600'
  },
  trueFalseOptions: {
    display: 'flex',
    gap: '10px'
  },
  tfButton: {
    flex: 1,
    padding: '10px',
    background: 'rgba(255, 255, 255, 0.05)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    color: 'white',
    borderRadius: '8px',
    cursor: 'pointer'
  },
  selectedTFButton: {
    background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
    borderColor: '#60a5fa'
  },
  correctTFButton: {
    background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    borderColor: '#34d399'
  },
  sentenceCompletion: {
    marginTop: '15px'
  },
  sentenceInput: {
    width: '100%',
    padding: '12px',
    background: 'rgba(255, 255, 255, 0.05)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    borderRadius: '8px',
    color: 'white',
    marginTop: '10px',
    fontSize: '16px'
  },
  correctAnswer: {
    marginTop: '10px',
    padding: '10px',
    background: 'rgba(16, 185, 129, 0.1)',
    borderRadius: '8px',
    color: '#34d399'
  },
  explanation: {
    marginTop: '15px',
    padding: '15px',
    background: 'rgba(0, 0, 0, 0.2)',
    borderRadius: '8px',
    color: '#94a3b8',
    fontSize: '14px'
  },
  progressSection: {
    marginTop: '20px',
    paddingTop: '20px',
    borderTop: '1px solid rgba(255, 255, 255, 0.1)'
  },
  progressStats: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '15px'
  },
  statItem: {
    textAlign: 'center'
  },
  statLabel: {
    fontSize: '12px',
    color: '#94a3b8',
    marginBottom: '5px'
  },
  statValue: {
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#60a5fa'
  },
  progressBar: {
    height: '8px',
    background: 'rgba(255, 255, 255, 0.1)',
    borderRadius: '4px',
    overflow: 'hidden'
  },
  progressFill: {
    height: '100%',
    background: 'linear-gradient(90deg, #3b82f6, #60a5fa)',
    borderRadius: '4px',
    transition: 'width 0.3s'
  },
  highlightPanel: {
    position: 'fixed',
    bottom: '20px',
    left: '20px',
    right: '20px',
    background: 'rgba(30, 41, 59, 0.9)',
    borderRadius: '10px',
    padding: '15px',
    border: '1px solid rgba(59, 130, 246, 0.3)',
    backdropFilter: 'blur(10px)',
    zIndex: 1000
  },
  highlightHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '10px'
  },
  highlightContent: {
    color: '#cbd5e1',
    fontStyle: 'italic'
  },
  // Result Modal Styles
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
  bandScore: {
    width: '150px',
    height: '150px',
    background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
    borderRadius: '50%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center'
  },
  bandNumber: {
    fontSize: '3.5rem',
    fontWeight: 'bold'
  },
  bandLabel: {
    fontSize: '0.9rem',
    opacity: 0.9
  },
  scoreDetails: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '15px'
  },
  detailItem: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '15px',
    background: 'rgba(255, 255, 255, 0.05)',
    borderRadius: '10px'
  },
  recommendations: {
    background: 'rgba(16, 185, 129, 0.1)',
    padding: '20px',
    borderRadius: '10px',
    marginBottom: '30px',
    border: '1px solid rgba(16, 185, 129, 0.3)'
  },
  mistakesSection: {
    marginBottom: '30px'
  },
  mistakesList: {
    maxHeight: '300px',
    overflowY: 'auto',
    marginTop: '15px'
  },
  mistakeItem: {
    background: 'rgba(239, 68, 68, 0.1)',
    padding: '15px',
    borderRadius: '8px',
    marginBottom: '10px',
    border: '1px solid rgba(239, 68, 68, 0.2)'
  },
  explanationText: {
    color: '#fca5a5',
    fontSize: '14px',
    marginTop: '8px'
  },
  closeButton: {
    width: '100%',
    padding: '15px',
    background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
    border: 'none',
    borderRadius: '10px',
    color: 'white',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer'
  }
}

export default EnhancedReadingTest