import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';

const ReadingEvaluator = () => {
  const { user } = useAuth();
  const [currentTest, setCurrentTest] = useState(null);
  const [userAnswers, setUserAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [evaluation, setEvaluation] = useState(null);
  const [timeSpent, setTimeSpent] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [testStarted, setTestStarted] = useState(false);
  
  // Progress Tracking State
  const [userProgress, setUserProgress] = useState(() => {
    const saved = localStorage.getItem('readingProgress');
    return saved ? JSON.parse(saved) : {
      overallScore: 0,
      testsCompleted: 0,
      totalQuestions: 0,
      correctAnswers: 0,
      averageTime: 0,
      weakAreas: [],
      improvement: [],
      questionTypeStats: {},
      vocabularyLearned: []
    };
  });

  // Vocabulary Builder State
  const [vocabulary, setVocabulary] = useState([]);
  const [showVocabulary, setShowVocabulary] = useState(false);
  const [currentWord, setCurrentWord] = useState(0);

  // Reading tests data
  const readingTests = [
    {
      id: 1,
      title: "The Future of Renewable Energy",
      type: "Academic Reading",
      level: "Advanced",
      timeLimit: 20,
      passage: `The global transition towards renewable energy sources has accelerated significantly in recent years. Solar and wind power, once considered alternative energy sources, are now becoming mainstream solutions to combat climate change and reduce dependence on fossil fuels.

According to recent studies by the International Energy Agency, solar power has become the cheapest source of electricity in history in many countries. This dramatic cost reduction, combined with technological advancements in energy storage, has made renewable energy more accessible than ever before.

However, challenges remain. The intermittent nature of solar and wind power requires robust energy storage systems and smart grid technologies. Countries like Germany and Denmark have demonstrated that with proper infrastructure and policy support, these challenges can be effectively addressed.`,
      questions: [
        {
          id: 1,
          type: "multiple-choice",
          question: "What has become the cheapest source of electricity in many countries?",
          options: ["Nuclear power", "Solar power", "Wind power", "Hydroelectric power"],
          correctAnswer: 1,
          explanation: "Paragraph 2 states that solar power has become the cheapest source of electricity.",
          readingStrategy: "Look for specific facts and statistics mentioned in the text.",
          paragraph: 2
        },
        {
          id: 2,
          type: "true-false-notgiven",
          question: "Germany and Denmark have completely solved all renewable energy challenges.",
          options: ["TRUE", "FALSE", "NOT GIVEN"],
          correctAnswer: 1,
          explanation: "The text says challenges can be 'effectively addressed' - not completely solved.",
          readingStrategy: "Pay attention to qualifying words that indicate limitations.",
          paragraph: 3
        },
        {
          id: 3,
          type: "summary-completion",
          question: "Complete the summary:\n\nThe transition to renewable energy has accelerated due to cost reductions in __________ power.",
          correctAnswer: "solar",
          explanation: "The summary captures key points about solar power costs.",
          readingStrategy: "Identify key terms that complete the summary logically.",
          paragraph: 2
        }
      ],
      vocabulary: [
        {
          word: "transition",
          meaning: "the process of changing from one state to another",
          example: "The transition to digital technology took several years.",
          mastered: false
        },
        {
          word: "intermittent",
          meaning: "occurring at irregular intervals",
          example: "Solar power is intermittent because it depends on sunlight.",
          mastered: false
        }
      ]
    },
    {
      id: 2,
      title: "Artificial Intelligence in Healthcare",
      type: "Academic Reading",
      level: "Advanced",
      timeLimit: 20,
      passage: `The integration of artificial intelligence in healthcare represents one of the most significant technological advancements. AI systems are revolutionizing medical diagnosis and treatment planning across the globe. Machine learning algorithms can analyze medical images with accuracy surpassing human radiologists in certain tasks.`,
      questions: [
        {
          id: 1,
          type: "multiple-choice",
          question: "What is revolutionizing medical diagnosis according to the passage?",
          options: ["Traditional methods", "Artificial intelligence", "Human experts", "Medical equipment"],
          correctAnswer: 1,
          explanation: "The text states AI systems are revolutionizing medical diagnosis.",
          readingStrategy: "Look for main ideas and key technologies mentioned.",
          paragraph: 1
        }
      ],
      vocabulary: [
        {
          word: "integration",
          meaning: "the process of combining things",
          example: "The integration of technology has improved healthcare.",
          mastered: false
        }
      ]
    }
  ];

  // Progress Tracking Functions
  useEffect(() => {
    localStorage.setItem('readingProgress', JSON.stringify(userProgress));
  }, [userProgress]);

  const updateProgress = (testResult) => {
    setUserProgress(prev => {
      const newTestsCompleted = prev.testsCompleted + 1;
      const newTotalQuestions = prev.totalQuestions + testResult.totalQuestions;
      const newCorrectAnswers = prev.correctAnswers + testResult.correctCount;
      const newOverallScore = Math.round((newCorrectAnswers / newTotalQuestions) * 100);
      
      // Question type statistics
      const newQuestionTypeStats = { ...prev.questionTypeStats };
      testResult.detailedAnalysis.forEach(item => {
        if (!newQuestionTypeStats[item.questionType]) {
          newQuestionTypeStats[item.questionType] = { correct: 0, total: 0 };
        }
        newQuestionTypeStats[item.questionType].total++;
        if (item.isCorrect) newQuestionTypeStats[item.questionType].correct++;
      });

      // Weak areas analysis
      const weakAreas = Object.entries(newQuestionTypeStats)
        .filter(([_, stats]) => stats.total >= 2 && (stats.correct / stats.total) < 0.7)
        .map(([type, stats]) => ({
          type,
          accuracy: Math.round((stats.correct / stats.total) * 100),
          totalAttempts: stats.total
        }))
        .sort((a, b) => a.accuracy - b.accuracy);

      // Update vocabulary learned
      const newVocabulary = [...prev.vocabularyLearned];
      if (currentTest.vocabulary) {
        currentTest.vocabulary.forEach(word => {
          if (!newVocabulary.find(v => v.word === word.word)) {
            newVocabulary.push({ 
              ...word, 
              testsSeen: 1, 
              lastSeen: new Date().toISOString().split('T')[0]
            });
          }
        });
      }

      return {
        ...prev,
        overallScore: newOverallScore,
        testsCompleted: newTestsCompleted,
        totalQuestions: newTotalQuestions,
        correctAnswers: newCorrectAnswers,
        questionTypeStats: newQuestionTypeStats,
        weakAreas,
        vocabularyLearned: newVocabulary
      };
    });
  };

  // Vocabulary Builder Functions
  const initializeVocabulary = (test) => {
    setVocabulary(test.vocabulary || []);
    setCurrentWord(0);
    setShowVocabulary(true);
  };

  const markWordAsMastered = (wordIndex) => {
    setVocabulary(prev => prev.map((word, index) => 
      index === wordIndex ? { ...word, mastered: !word.mastered } : word
    ));
  };

  const nextWord = () => {
    setCurrentWord(prev => (prev + 1) % vocabulary.length);
  };

  const prevWord = () => {
    setCurrentWord(prev => (prev - 1 + vocabulary.length) % vocabulary.length);
  };

  // Mistake Analysis Functions
  const getMistakeReason = (question, userAnswer) => {
    if (userAnswer === undefined || userAnswer === null) {
      return "You didn't answer this question. Always make an educated guess if unsure.";
    }

    if (question.type === 'true-false-notgiven') {
      const userChoice = question.options[userAnswer];
      const correctChoice = question.options[question.correctAnswer];
      
      if (userChoice === 'TRUE' && correctChoice === 'FALSE') {
        return "You selected 'TRUE' but the statement contradicts information in the text.";
      } else if (userChoice === 'FALSE' && correctChoice === 'NOT GIVEN') {
        return "You selected 'FALSE' but there's no information in the text to confirm or deny this statement.";
      }
    }

    if (question.type === 'multiple-choice') {
      return "Your selected option doesn't match the correct answer. Carefully compare each option with the text.";
    }

    if (question.type === 'summary-completion') {
      return "The word you used doesn't match the exact word from the passage. For summary completion, use the exact words from the text.";
    }

    return "Your answer doesn't match the information provided in the text. Review the relevant paragraph carefully.";
  };

  const getCorrectApproach = (question) => {
    switch(question.type) {
      case 'true-false-notgiven':
        return "For True/False/Not Given questions: TRUE = information matches the text exactly, FALSE = information contradicts the text, NOT GIVEN = no information about this in the text.";
      case 'multiple-choice':
        return "Eliminate obviously wrong options first. Then carefully compare remaining choices with the text. Look for paraphrased versions of the text in the options.";
      case 'summary-completion':
        return "Identify the part of the passage that the summary refers to. Use the exact words from that section.";
      default:
        return "Read the relevant paragraph carefully and match your answer exactly with the text. Pay attention to keywords and specific details mentioned.";
    }
  };

  // Timer effect
  useEffect(() => {
    let timer;
    if (isTimerRunning && currentTest) {
      timer = setInterval(() => {
        setTimeSpent(prev => {
          if (prev >= currentTest.timeLimit * 60) {
            setIsTimerRunning(false);
            handleEvaluateTest();
            return prev;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isTimerRunning, currentTest]);

  const startTest = (test) => {
    setCurrentTest(test);
    setUserAnswers({});
    setShowResults(false);
    setEvaluation(null);
    setTimeSpent(0);
    setIsTimerRunning(true);
    setTestStarted(true);
    setShowVocabulary(false);
  };

  const handleAnswer = (questionId, answer) => {
    setUserAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }));
  };

  const handleEvaluateTest = () => {
    setIsTimerRunning(false);
    const questions = currentTest.questions;
    let correctCount = 0;
    const detailedAnalysis = [];

    questions.forEach(question => {
      const userAnswer = userAnswers[question.id];
      let isCorrect = false;
      
      if (question.type === 'multiple-choice' || question.type === 'true-false-notgiven') {
        isCorrect = userAnswer === question.correctAnswer;
      } else if (question.type === 'sentence-completion' || question.type === 'summary-completion') {
        const userAnswerClean = String(userAnswer).toLowerCase().trim();
        const correctAnswerClean = String(question.correctAnswer).toLowerCase().trim();
        isCorrect = userAnswerClean === correctAnswerClean;
      }

      if (isCorrect) correctCount++;

      const mistakeReason = !isCorrect ? getMistakeReason(question, userAnswer) : null;
      const correctApproach = !isCorrect ? getCorrectApproach(question) : null;

      detailedAnalysis.push({
        question: question.question,
        userAnswer: formatUserAnswer(userAnswer, question),
        correctAnswer: formatCorrectAnswer(question),
        isCorrect,
        explanation: question.explanation,
        strategy: question.readingStrategy,
        paragraph: question.paragraph,
        questionType: question.type,
        mistakeReason,
        correctApproach
      });
    });

    const score = Math.round((correctCount / questions.length) * 100);
    const bandScore = calculateBandScore(score);

    const testResult = {
      score,
      bandScore,
      correctCount,
      totalQuestions: questions.length,
      timeSpent: formatTime(timeSpent),
      detailedAnalysis,
      recommendations: generateRecommendations(detailedAnalysis),
      timeManagement: analyzeTimeManagement(timeSpent, currentTest.timeLimit * 60)
    };

    setEvaluation(testResult);
    updateProgress(testResult);
    setShowResults(true);
  };

  const formatUserAnswer = (userAnswer, question) => {
    if (userAnswer === undefined || userAnswer === null) return 'Not answered';
    
    if (question.type === 'multiple-choice' || question.type === 'true-false-notgiven') {
      return question.options[userAnswer] || 'Invalid answer';
    }
    return String(userAnswer);
  };

  const formatCorrectAnswer = (question) => {
    if (question.type === 'multiple-choice' || question.type === 'true-false-notgiven') {
      return question.options[question.correctAnswer];
    }
    return question.correctAnswer;
  };

  const calculateBandScore = (score) => {
    if (score >= 90) return 9.0;
    if (score >= 80) return 8.0;
    if (score >= 70) return 7.0;
    if (score >= 60) return 6.0;
    if (score >= 50) return 5.0;
    return 4.0;
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const analyzeTimeManagement = (timeSpent, timeLimit) => {
    const percentage = (timeSpent / timeLimit) * 100;
    if (percentage < 80) return "Good time management - you finished with time to spare";
    if (percentage <= 100) return "Adequate time management - you used the allocated time well";
    return "Poor time management - you need to work on pacing yourself";
  };

  const generateRecommendations = (analysis) => {
    const mistakes = analysis.filter(item => !item.isCorrect);
    const recommendations = [];

    if (mistakes.length > 0) {
      recommendations.push(`Focus on improving ${mistakes.length} question types where you made errors`);
      
      const questionTypeAnalysis = {};
      mistakes.forEach(mistake => {
        if (!questionTypeAnalysis[mistake.questionType]) {
          questionTypeAnalysis[mistake.questionType] = 0;
        }
        questionTypeAnalysis[mistake.questionType]++;
      });

      Object.entries(questionTypeAnalysis).forEach(([type, count]) => {
        let advice = '';
        switch(type) {
          case 'true-false-notgiven':
            advice = "Practice distinguishing between 'False' and 'Not Given' statements";
            break;
          case 'multiple-choice':
            advice = "Work on eliminating wrong options systematically";
            break;
          case 'summary-completion':
            advice = "Practice identifying key words to complete summaries";
            break;
          default:
            advice = `Practice ${type} questions`;
        }
        recommendations.push(`${advice} (${count} errors)`);
      });
    } else {
      recommendations.push("Excellent performance! You answered all questions correctly.");
      recommendations.push("Consider practicing with more challenging passages and time constraints.");
    }

    return recommendations;
  };

  const resetTest = () => {
    setCurrentTest(null);
    setTestStarted(false);
    setShowResults(false);
    setEvaluation(null);
    setShowVocabulary(false);
  };

  // Styles
  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
    },
    modernHeader: {
      background: 'rgba(255, 255, 255, 0.95)',
      backdropFilter: 'blur(20px)',
      borderBottom: '1px solid rgba(255, 255, 255, 0.2)',
      padding: '1rem 0',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
    },
    headerContent: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 2rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    logoSection: {
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
    },
    aiIcon: {
      position: 'relative',
      width: '50px',
      height: '50px',
      background: 'linear-gradient(135deg, #667eea, #764ba2)',
      borderRadius: '12px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '1.5rem',
      color: 'white',
    },
    headerText: {
      display: 'flex',
      flexDirection: 'column',
    },
    headerTitle: {
      fontSize: '1.5rem',
      fontWeight: '700',
      background: 'linear-gradient(135deg, #667eea, #764ba2)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      margin: 0,
    },
    headerSubtitle: {
      fontSize: '0.9rem',
      color: '#6b7280',
      margin: 0,
    },
    userProfile: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      background: 'rgba(255, 255, 255, 0.8)',
      padding: '0.5rem 1rem',
      borderRadius: '25px',
      border: '1px solid rgba(255, 255, 255, 0.3)',
    },
    userAvatar: {
      width: '35px',
      height: '35px',
      background: 'linear-gradient(135deg, #667eea, #764ba2)',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      fontWeight: '600',
      fontSize: '0.9rem',
    },
    modernContainer: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '2rem',
    },
    selectionSection: {
      background: 'rgba(255, 255, 255, 0.95)',
      borderRadius: '20px',
      padding: '2rem',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
    },
    sectionHeader: {
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      marginBottom: '2rem',
    },
    headerIcon: {
      fontSize: '2rem',
      background: 'linear-gradient(135deg, #667eea, #764ba2)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
    },
    testsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
      gap: '1.5rem',
    },
    testCard: {
      background: 'white',
      borderRadius: '16px',
      padding: '1.5rem',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
      border: '1px solid rgba(255, 255, 255, 0.3)',
      transition: 'all 0.3s ease',
      cursor: 'pointer',
    },
    cardHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: '1rem',
    },
    testBadges: {
      display: 'flex',
      gap: '0.5rem',
    },
    typeBadge: {
      background: 'linear-gradient(135deg, #667eea, #764ba2)',
      color: 'white',
      padding: '0.25rem 0.75rem',
      borderRadius: '12px',
      fontSize: '0.75rem',
      fontWeight: '600',
    },
    levelBadge: {
      background: '#10b981',
      color: 'white',
      padding: '0.25rem 0.75rem',
      borderRadius: '12px',
      fontSize: '0.75rem',
      fontWeight: '600',
    },
    testIcon: {
      fontSize: '1.5rem',
    },
    testTitle: {
      fontSize: '1.25rem',
      fontWeight: '600',
      margin: '0.5rem 0',
      color: '#1f2937',
    },
    testStats: {
      display: 'flex',
      gap: '1rem',
      margin: '1rem 0',
    },
    statItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      color: '#6b7280',
      fontSize: '0.9rem',
    },
    statIcon: {
      fontSize: '1rem',
    },
    questionTypes: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '0.5rem',
      margin: '1rem 0',
    },
    questionTypeTag: {
      background: '#f3f4f6',
      color: '#6b7280',
      padding: '0.25rem 0.5rem',
      borderRadius: '8px',
      fontSize: '0.75rem',
    },
    testPreview: {
      color: '#6b7280',
      fontSize: '0.9rem',
      lineHeight: '1.5',
      margin: '1rem 0',
    },
    startBtn: {
      background: 'linear-gradient(135deg, #667eea, #764ba2)',
      color: 'white',
      border: 'none',
      padding: '0.75rem 1.5rem',
      borderRadius: '12px',
      fontSize: '1rem',
      fontWeight: '600',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '0.5rem',
      transition: 'all 0.3s ease',
      width: '100%',
    },
    secondaryBtn: {
      background: 'linear-gradient(135deg, #f59e0b, #d97706)',
      color: 'white',
      border: 'none',
      padding: '0.75rem 1.5rem',
      borderRadius: '12px',
      fontSize: '1rem',
      fontWeight: '600',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '0.5rem',
      transition: 'all 0.3s ease',
    },
    progressDashboard: {
      background: 'white',
      borderRadius: '16px',
      padding: '2rem',
      marginBottom: '2rem',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
    },
    progressGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '1.5rem',
      marginBottom: '1.5rem',
    },
    progressStat: {
      textAlign: 'center',
      padding: '1rem',
      background: '#f8fafc',
      borderRadius: '12px',
    },
    progressValue: {
      fontSize: '2rem',
      fontWeight: 'bold',
      marginBottom: '0.5rem',
    },
    progressLabel: {
      color: '#6b7280',
      fontSize: '0.9rem',
    },
    weakArea: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '0.75rem',
      background: '#fef2f2',
      borderRadius: '8px',
      marginBottom: '0.5rem',
    },
    vocabularyBuilder: {
      background: 'white',
      borderRadius: '16px',
      padding: '2rem',
      marginBottom: '2rem',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
    },
    wordCard: {
      background: '#f8fafc',
      padding: '2rem',
      borderRadius: '12px',
      textAlign: 'center',
      marginBottom: '1.5rem',
    },
    wordText: {
      fontSize: '2rem',
      fontWeight: 'bold',
      color: '#1f2937',
      marginBottom: '1rem',
    },
    wordMeaning: {
      color: '#6b7280',
      fontSize: '1.1rem',
      marginBottom: '1rem',
    },
    wordExample: {
      fontStyle: 'italic',
      color: '#667eea',
      fontSize: '1rem',
    },
    vocabControls: {
      display: 'flex',
      gap: '1rem',
      justifyContent: 'center',
      alignItems: 'center',
    },
    controlBtn: {
      padding: '0.75rem 1.5rem',
      border: 'none',
      borderRadius: '8px',
      cursor: 'pointer',
      fontSize: '1rem',
      fontWeight: '600',
      transition: 'all 0.3s ease',
    },
    resultsSection: {
      background: 'rgba(255, 255, 255, 0.95)',
      borderRadius: '20px',
      padding: '2rem',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
    },
    scoreOverview: {
      display: 'flex',
      alignItems: 'center',
      gap: '2rem',
      marginBottom: '2rem',
      padding: '2rem',
      background: 'white',
      borderRadius: '16px',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
    },
    scoreCircle: {
      position: 'relative',
      width: '120px',
      height: '120px',
      background: 'conic-gradient(#10b981 0% 70%, #f3f4f6 70% 100%)',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    },
    scoreContent: {
      background: 'white',
      width: '100px',
      height: '100px',
      borderRadius: '50%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
    },
    scorePercent: {
      fontSize: '1.5rem',
      fontWeight: '700',
      color: '#1f2937',
    },
    bandScore: {
      textAlign: 'center',
    },
    bandValue: {
      fontSize: '2rem',
      fontWeight: '700',
      background: 'linear-gradient(135deg, #667eea, #764ba2)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
    },
    analysisItem: {
      background: 'white',
      borderRadius: '12px',
      padding: '1.5rem',
      marginBottom: '1rem',
      boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
      borderLeft: '4px solid #10b981',
    },
    analysisItemIncorrect: {
      borderLeft: '4px solid #ef4444',
    },
    answerComparison: {
      display: 'flex',
      gap: '2rem',
      margin: '1rem 0',
    },
    answerSection: {
      display: 'flex',
      flexDirection: 'column',
      gap: '0.5rem',
    },
    answerLabel: {
      fontSize: '0.9rem',
      color: '#6b7280',
      fontWeight: '600',
    },
    answerValue: {
      padding: '0.5rem 1rem',
      borderRadius: '8px',
      background: '#f3f4f6',
    },
    wrongAnswer: {
      background: '#fef2f2',
      color: '#dc2626',
      border: '1px solid #fecaca',
    },
    correctAnswer: {
      background: '#f0fdf4',
      color: '#16a34a',
      border: '1px solid #bbf7d0',
    },
    explanationSection: {
      background: '#f8fafc',
      padding: '1rem',
      borderRadius: '8px',
      marginTop: '1rem',
    },
    mistakeReason: {
      background: '#fef2f2',
      color: '#dc2626',
      padding: '1rem',
      borderRadius: '8px',
      margin: '1rem 0',
      borderLeft: '4px solid #ef4444',
    },
    correctApproach: {
      background: '#f0fdf4',
      color: '#16a34a',
      padding: '1rem',
      borderRadius: '8px',
      margin: '1rem 0',
      borderLeft: '4px solid #22c55e',
    },
    recommendationsBox: {
      background: 'white',
      borderRadius: '12px',
      padding: '1.5rem',
      marginTop: '2rem',
      boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
    },
    actionButtons: {
      display: 'flex',
      gap: '1rem',
      marginTop: '2rem',
      justifyContent: 'center',
      flexWrap: 'wrap',
    }
  };

  // Progress Dashboard Component
  const ProgressDashboard = () => (
    <div style={styles.progressDashboard}>
      <h3 style={{margin: '0 0 1.5rem 0', color: '#1f2937', fontSize: '1.5rem'}}>
        📊 Your Learning Progress
      </h3>
      
      <div style={styles.progressGrid}>
        <div style={styles.progressStat}>
          <div style={{...styles.progressValue, color: '#667eea'}}>
            {userProgress.overallScore}%
          </div>
          <div style={styles.progressLabel}>Overall Score</div>
        </div>
        
        <div style={styles.progressStat}>
          <div style={{...styles.progressValue, color: '#10b981'}}>
            {userProgress.testsCompleted}
          </div>
          <div style={styles.progressLabel}>Tests Completed</div>
        </div>
        
        <div style={styles.progressStat}>
          <div style={{...styles.progressValue, color: '#f59e0b'}}>
            {userProgress.vocabularyLearned.length}
          </div>
          <div style={styles.progressLabel}>Words Learned</div>
        </div>
        
        <div style={styles.progressStat}>
          <div style={{...styles.progressValue, color: '#ef4444'}}>
            {userProgress.weakAreas.length}
          </div>
          <div style={styles.progressLabel}>Areas to Improve</div>
        </div>
      </div>

      {userProgress.weakAreas.length > 0 && (
        <div>
          <h4 style={{color: '#ef4444', marginBottom: '1rem', fontSize: '1.1rem'}}>
            🎯 Focus Areas for Improvement:
          </h4>
          {userProgress.weakAreas.map((area, index) => (
            <div key={index} style={styles.weakArea}>
              <span style={{fontWeight: '600'}}>{area.type}</span>
              <span style={{color: '#ef4444', fontWeight: 'bold'}}>
                {area.accuracy}% accuracy
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  // Vocabulary Builder Component
  const VocabularyBuilder = () => (
    <div style={styles.vocabularyBuilder}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem'}}>
        <h3 style={{margin: 0, color: '#1f2937', fontSize: '1.5rem'}}>
          📚 Vocabulary Builder
        </h3>
        <button 
          onClick={() => setShowVocabulary(false)}
          style={{
            background: 'none',
            border: 'none',
            fontSize: '1.5rem',
            cursor: 'pointer',
            color: '#6b7280',
            padding: '0.5rem'
          }}
        >
          ×
        </button>
      </div>

      {vocabulary.length > 0 ? (
        <div>
          <div style={styles.wordCard}>
            <div style={styles.wordText}>
              {vocabulary[currentWord].word}
            </div>
            <div style={styles.wordMeaning}>
              {vocabulary[currentWord].meaning}
            </div>
            <div style={styles.wordExample}>
              "{vocabulary[currentWord].example}"
            </div>
          </div>

          <div style={styles.vocabControls}>
            <button 
              onClick={prevWord}
              style={{
                ...styles.controlBtn,
                background: '#f3f4f6',
                color: '#374151'
              }}
            >
              ← Previous
            </button>
            
            <button 
              onClick={() => markWordAsMastered(currentWord)}
              style={{
                ...styles.controlBtn,
                background: vocabulary[currentWord].mastered ? '#10b981' : '#667eea',
                color: 'white'
              }}
            >
              {vocabulary[currentWord].mastered ? '✓ Mastered' : 'Mark as Mastered'}
            </button>
            
            <button 
              onClick={nextWord}
              style={{
                ...styles.controlBtn,
                background: '#f3f4f6',
                color: '#374151'
              }}
            >
              Next →
            </button>
          </div>

          <div style={{textAlign: 'center', marginTop: '1rem', color: '#6b7280'}}>
            Word {currentWord + 1} of {vocabulary.length}
            {vocabulary[currentWord].mastered && (
              <span style={{color: '#10b981', marginLeft: '0.5rem'}}>
                ✓ Mastered
              </span>
            )}
          </div>
        </div>
      ) : (
        <div style={{textAlign: 'center', padding: '2rem', color: '#6b7280'}}>
          No vocabulary available for this test.
        </div>
      )}
    </div>
  );

  return (
    <div style={styles.container}>
      <header style={styles.modernHeader}>
        <div style={styles.headerContent}>
          <div style={styles.logoSection}>
            <div style={styles.aiIcon}>
              🧠
            </div>
            <div style={styles.headerText}>
              <h1 style={styles.headerTitle}>AI Reading Evaluator</h1>
              <p style={styles.headerSubtitle}>Advanced IELTS Reading Practice with Intelligent Feedback</p>
            </div>
          </div>
          {user && (
            <div style={styles.userProfile}>
              <div style={styles.userAvatar}>
                {user.email?.charAt(0).toUpperCase()}
              </div>
              <span style={{fontSize: '0.9rem'}}>{user.email}</span>
            </div>
          )}
        </div>
      </header>

      <div style={styles.modernContainer}>
        {!currentTest ? (
          <div style={styles.selectionSection}>
            <ProgressDashboard />
            
            <div style={styles.sectionHeader}>
              <div style={styles.headerIcon}>📚</div>
              <div>
                <h2 style={{margin: 0, color: '#1f2937'}}>Choose Your Reading Test</h2>
                <p style={{margin: 0, color: '#6b7280'}}>Select from AI-curated reading passages with instant evaluation</p>
              </div>
            </div>
            
            <div style={styles.testsGrid}>
              {readingTests.map(test => (
                <div 
                  key={test.id} 
                  style={styles.testCard}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-5px)';
                    e.currentTarget.style.boxShadow = '0 8px 30px rgba(0, 0, 0, 0.15)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
                  }}
                >
                  <div style={styles.cardHeader}>
                    <div style={styles.testBadges}>
                      <span style={styles.typeBadge}>{test.type}</span>
                      <span style={styles.levelBadge}>{test.level}</span>
                    </div>
                    <div style={styles.testIcon}>
                      {test.type.includes('Academic') ? '🎓' : '📝'}
                    </div>
                  </div>
                  
                  <h3 style={styles.testTitle}>{test.title}</h3>
                  
                  <div style={styles.testStats}>
                    <div style={styles.statItem}>
                      <span style={styles.statIcon}>⏱️</span>
                      <span>{test.timeLimit} min</span>
                    </div>
                    <div style={styles.statItem}>
                      <span style={styles.statIcon}>❓</span>
                      <span>{test.questions.length} questions</span>
                    </div>
                  </div>

                  <div style={styles.questionTypes}>
                    {Array.from(new Set(test.questions.map(q => q.type))).map(type => (
                      <span key={type} style={styles.questionTypeTag}>{type}</span>
                    ))}
                  </div>

                  <p style={styles.testPreview}>
                    {test.passage.substring(0, 100)}...
                  </p>

                  <div style={{display: 'flex', gap: '0.5rem', flexDirection: 'column'}}>
                    <button 
                      style={styles.startBtn}
                      onClick={() => startTest(test)}
                    >
                      <span>🚀</span>
                      Start Test
                    </button>
                    {test.vocabulary && test.vocabulary.length > 0 && (
                      <button 
                        style={styles.secondaryBtn}
                        onClick={() => initializeVocabulary(test)}
                      >
                        <span>📚</span>
                        Study Vocabulary
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : showVocabulary ? (
          <VocabularyBuilder />
        ) : !showResults ? (
          <div style={{
            background: 'rgba(255, 255, 255, 0.95)',
            borderRadius: '20px',
            padding: '2rem',
            textAlign: 'center'
          }}>
            <h2 style={{color: '#1f2937', marginBottom: '1rem'}}>Test in Progress: {currentTest.title}</h2>
            <p style={{color: '#6b7280', marginBottom: '0.5rem'}}>
              Time remaining: {formatTime(currentTest.timeLimit * 60 - timeSpent)}
            </p>
            <p style={{color: '#6b7280', marginBottom: '1.5rem'}}>
              Questions answered: {Object.keys(userAnswers).length}/{currentTest.questions.length}
            </p>
            <button 
              style={styles.startBtn}
              onClick={handleEvaluateTest}
            >
              Submit Test
            </button>
          </div>
        ) : (
          <div style={styles.resultsSection}>
            <div style={styles.scoreOverview}>
              <div style={styles.scoreCircle}>
                <div style={styles.scoreContent}>
                  <span style={styles.scorePercent}>{evaluation.score}%</span>
                  <small style={{color: '#6b7280', fontSize: '0.8rem'}}>Correct</small>
                </div>
              </div>
              <div style={styles.bandScore}>
                <div style={styles.bandValue}>Band {evaluation.bandScore}</div>
                <div style={{color: '#6b7280'}}>IELTS Score</div>
              </div>
              <div style={{display: 'flex', gap: '2rem'}}>
                <div>
                  <div style={{fontSize: '1.5rem', fontWeight: 'bold', color: '#1f2937'}}>
                    {evaluation.correctCount}/{evaluation.totalQuestions}
                  </div>
                  <div style={{color: '#6b7280'}}>Correct Answers</div>
                </div>
                <div>
                  <div style={{fontSize: '1.5rem', fontWeight: 'bold', color: '#1f2937'}}>
                    {evaluation.timeSpent}
                  </div>
                  <div style={{color: '#6b7280'}}>Time Spent</div>
                </div>
              </div>
            </div>

            <div>
              <h3 style={{color: '#1f2937', marginBottom: '1.5rem'}}>📊 Detailed Question Analysis</h3>
              <div>
                {evaluation.detailedAnalysis.map((item, index) => (
                  <div 
                    key={index} 
                    style={{
                      ...styles.analysisItem,
                      ...(item.isCorrect ? {} : styles.analysisItemIncorrect)
                    }}
                  >
                    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem'}}>
                      <h4 style={{margin: 0, color: '#1f2937'}}>Question {index + 1} - {item.questionType}</h4>
                      <span style={{
                        padding: '0.5rem 1rem',
                        borderRadius: '20px',
                        background: item.isCorrect ? '#dcfce7' : '#fecaca',
                        color: item.isCorrect ? '#166534' : '#dc2626',
                        fontWeight: '600',
                        fontSize: '0.9rem'
                      }}>
                        {item.isCorrect ? '✅ Correct' : '❌ Incorrect'}
                      </span>
                    </div>
                    
                    <p style={{margin: '0 0 1rem 0', color: '#374151'}}>
                      <strong>Question:</strong> {item.question}
                    </p>
                    
                    <div style={styles.answerComparison}>
                      <div style={styles.answerSection}>
                        <span style={styles.answerLabel}>Your Answer:</span>
                        <span style={{
                          ...styles.answerValue,
                          ...(item.isCorrect ? styles.correctAnswer : styles.wrongAnswer)
                        }}>
                          {item.userAnswer}
                        </span>
                      </div>
                      {!item.isCorrect && (
                        <div style={styles.answerSection}>
                          <span style={styles.answerLabel}>Correct Answer:</span>
                          <span style={{...styles.answerValue, ...styles.correctAnswer}}>
                            {item.correctAnswer}
                          </span>
                        </div>
                      )}
                    </div>

                    {!item.isCorrect && (
                      <>
                        <div style={styles.mistakeReason}>
                          <strong>❌ Why it's wrong:</strong> {item.mistakeReason}
                        </div>
                        <div style={styles.correctApproach}>
                          <strong>💡 How to find the correct answer:</strong> {item.correctApproach}
                        </div>
                      </>
                    )}

                    <div style={styles.explanationSection}>
                      <p style={{margin: '0 0 0.5rem 0'}}>
                        <strong>📖 Explanation:</strong> {item.explanation}
                      </p>
                      <p style={{margin: '0 0 0.5rem 0'}}>
                        <strong>🎯 Reading Strategy:</strong> {item.strategy}
                      </p>
                      {item.paragraph && (
                        <p style={{margin: 0}}>
                          <strong>📍 Reference:</strong> Paragraph {item.paragraph}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {currentTest.vocabulary && currentTest.vocabulary.length > 0 && (
              <div style={{
                background: 'white',
                borderRadius: '12px',
                padding: '1.5rem',
                marginTop: '2rem',
                boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
                borderLeft: '4px solid #f59e0b'
              }}>
                <h4 style={{margin: '0 0 1rem 0', color: '#1f2937'}}>📚 Practice Vocabulary from This Test</h4>
                <p style={{margin: '0 0 1rem 0', color: '#6b7280'}}>
                  This test contains {currentTest.vocabulary.length} key vocabulary words. 
                  Practice them to improve your reading comprehension.
                </p>
                <button 
                  style={styles.secondaryBtn}
                  onClick={() => initializeVocabulary(currentTest)}
                >
                  <span>📖</span>
                  Study Vocabulary
                </button>
              </div>
            )}

            <div style={styles.recommendationsBox}>
              <h3 style={{margin: '0 0 1rem 0', color: '#1f2937'}}>🎯 Improvement Recommendations</h3>
              <div>
                {evaluation.recommendations.map((rec, index) => (
                  <div key={index} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.75rem 0',
                    borderBottom: index < evaluation.recommendations.length - 1 ? '1px solid #f3f4f6' : 'none'
                  }}>
                    <span style={{color: '#667eea'}}>💡</span>
                    <span style={{color: '#374151'}}>{rec}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={styles.actionButtons}>
              <button 
                style={styles.startBtn}
                onClick={() => startTest(currentTest)}
              >
                <span>🔄</span>
                Retry This Test
              </button>
              <button 
                style={{
                  ...styles.startBtn,
                  background: 'linear-gradient(135deg, #6b7280, #9ca3af)',
                }}
                onClick={resetTest}
              >
                <span>📝</span>
                Choose Another Test
              </button>
              {currentTest.vocabulary && currentTest.vocabulary.length > 0 && (
                <button 
                  style={styles.secondaryBtn}
                  onClick={() => initializeVocabulary(currentTest)}
                >
                  <span>📚</span>
                  Study Vocabulary
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReadingEvaluator;