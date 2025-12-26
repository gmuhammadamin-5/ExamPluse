import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../../contexts/AuthContext';

const ListeningEvaluator = () => {
  const { user } = useAuth();
  const [currentTest, setCurrentTest] = useState(null);
  const [userAnswers, setUserAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [evaluation, setEvaluation] = useState(null);
  const [timeSpent, setTimeSpent] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [testStarted, setTestStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [activeQuestion, setActiveQuestion] = useState(1);
  
  const audioRef = useRef(null);

  // Progress Tracking State
  const [userProgress, setUserProgress] = useState(() => {
    const saved = localStorage.getItem('listeningProgress');
    return saved ? JSON.parse(saved) : {
      overallScore: 0,
      testsCompleted: 0,
      totalQuestions: 0,
      correctAnswers: 0,
      averageTime: 0,
      weakAreas: [],
      improvement: [],
      questionTypeStats: {},
      listeningSkills: []
    };
  });

  // Advanced Cambridge-style listening tests data
  const listeningTests = [
    {
      id: 1,
      title: "Cambridge IELTS 16 - Test 1 - Section 1",
      type: "Section 1",
      level: "Band 6.0-7.0",
      timeLimit: 30,
      audioUrl: "/audio/cambridge-ielts16-test1-section1.mp3",
      transcript: `Good morning, Parkside Sports Centre. How can I help you?
Hi, I'd like some information about membership.
Certainly. We have several options. The standard membership is £45 per month.
What does that include?
Unlimited access to all facilities including gym, swimming pool, and classes. There's also a cheaper option at £32, but that excludes the swimming pool.
I see. And are there any joining fees?
Yes, there's a one-time registration fee of £25. But if you join today, we're waiving that fee as part of our promotion.
That's good. How do I sign up?`,
      questions: [
        {
          id: 1,
          type: "form-completion",
          question: "Complete the membership information below.",
          instruction: "Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.",
          fields: [
            { label: "Standard membership cost:", correctAnswer: "£45" },
            { label: "Cheaper option excludes:", correctAnswer: "swimming pool" },
            { label: "Registration fee:", correctAnswer: "£25" },
            { label: "Current promotion:", correctAnswer: "waiving fee" }
          ],
          explanation: "The assistant clearly mentions £45, excludes swimming pool, £25 fee, and waiving fee promotion.",
          listeningStrategy: "Listen for prices, exclusions, and special offers.",
          timeInAudio: "0:05-0:45"
        },
        {
          id: 2,
          type: "multiple-choice",
          question: "What does the standard membership include?",
          instruction: "Choose THREE letters A-F.",
          options: [
            "A. Personal trainer sessions",
            "B. Unlimited gym access", 
            "C. Swimming pool",
            "D. Tennis courts",
            "E. All classes",
            "F. Sauna facilities"
          ],
          correctAnswers: [1, 2, 4], // B, C, E
          explanation: "The assistant says 'Unlimited access to all facilities including gym, swimming pool, and classes'.",
          listeningStrategy: "Listen for lists and included items.",
          timeInAudio: "0:10-0:20"
        }
      ],
      vocabulary: [
        {
          word: "membership",
          meaning: "the state of being a member of a group or organization",
          example: "Gym membership includes access to all facilities."
        },
        {
          word: "waiving",
          meaning: "choosing not to insist on or claim something",
          example: "The bank is waiving the transaction fee this month."
        }
      ]
    },
    {
      id: 2,
      title: "Cambridge IELTS 15 - Test 2 - Section 2",
      type: "Section 2",
      level: "Band 7.0-8.0", 
      timeLimit: 40,
      audioUrl: "/audio/cambridge-ielts15-test2-section2.mp3",
      transcript: `Welcome to Greenville Museum. Before we begin our tour, I'd like to give you some important information. The museum is divided into four main sections: Ancient History, Medieval Period, Renaissance, and Modern Art. Please note that photography is only permitted in the Modern Art section.

The museum shop is located on the ground floor near the entrance, where you can find souvenirs and guidebooks. For those interested in our special exhibition on Egyptian artifacts, it's in room 15 on the second floor. The exhibition runs until the end of this month.

Please remember that bags larger than 30cm must be checked in at the cloakroom. The museum café offers light refreshments and is open until 5 PM.`,
      questions: [
        {
          id: 1,
          type: "plan-labelling",
          question: "Label the plan below.",
          instruction: "Write the correct letter A-G next to questions 1-4.",
          plan: {
            labels: [
              { letter: "A", description: "Ancient History section" },
              { letter: "B", description: "Medieval Period section" },
              { letter: "C", description: "Renaissance section" },
              { letter: "D", description: "Modern Art section" },
              { letter: "E", description: "Museum shop" },
              { letter: "F", description: "Special exhibition" },
              { letter: "G", description: "Cloakroom" }
            ],
            questions: [
              { question: "Where is photography permitted?", correctLetter: "D" },
              { question: "Where can you find Egyptian artifacts?", correctLetter: "F" },
              { question: "Where are large bags checked in?", correctLetter: "G" },
              { question: "Where is the café located?", correctLetter: "E" }
            ]
          },
          explanation: "Photography only in Modern Art (D), Egyptian artifacts in special exhibition (F), bags at cloakroom (G), café near shop area.",
          listeningStrategy: "Follow spatial descriptions and location cues.",
          timeInAudio: "0:10-1:20"
        },
        {
          id: 2,
          type: "table-completion",
          question: "Complete the table below.",
          instruction: "Write NO MORE THAN TWO WORDS for each answer.",
          table: {
            headers: ["Section", "Location", "Special feature"],
            rows: [
              { section: "Ancient History", location: "Ground floor", feature: "Interactive displays", correctAnswers: ["Ground floor", "Interactive displays"] },
              { section: "Medieval Period", location: "First floor", feature: "Armor collection", correctAnswers: ["First floor", "Armor collection"] },
              { section: "Renaissance", location: "", feature: "Italian paintings", correctAnswers: ["Second floor", "Italian paintings"] }
            ]
          },
          explanation: "The guide mentions locations and features for each section during the tour.",
          listeningStrategy: "Listen for information presented in sequence.",
          timeInAudio: "0:45-1:30"
        }
      ],
      vocabulary: [
        {
          word: "artifacts",
          meaning: "objects made by humans, typically of historical interest",
          example: "The museum displays ancient Egyptian artifacts."
        }
      ]
    },
    {
      id: 3,
      title: "Cambridge IELTS 17 - Test 3 - Section 3",
      type: "Section 3",
      level: "Band 7.5-8.5",
      timeLimit: 45,
      audioUrl: "/audio/cambridge-ielts17-test3-section3.mp3", 
      transcript: `Professor: So, Anna and Ben, you're working on your psychology research project. Tell me about your progress.
Anna: Well, we've decided to focus on the effects of sleep deprivation on cognitive performance in university students.
Ben: Yes, we plan to recruit 150 participants from three different faculties: Science, Humanities, and Social Sciences.
Professor: That's a good sample size. What's your methodology?
Anna: We'll use a mixed-methods approach - quantitative tests for cognitive performance and qualitative interviews about sleep patterns.
Ben: We're particularly interested in the correlation between sleep quality and academic performance.
Professor: Excellent. Have you considered controlling for variables like caffeine consumption?
Anna: Yes, we'll include that in our questionnaire.`,
      questions: [
        {
          id: 1,
          type: "multiple-choice",
          question: "What is the main research topic?",
          instruction: "Choose the correct letter A-D.",
          options: [
            "A. Effects of diet on student performance",
            "B. Impact of sleep deprivation on cognition", 
            "C. Social media usage among students",
            "D. Exercise habits and academic results"
          ],
          correctAnswer: 1,
          explanation: "Anna clearly states 'focus on the effects of sleep deprivation on cognitive performance'.",
          listeningStrategy: "Identify the main topic from specific mentions.",
          timeInAudio: "0:15-0:25"
        },
        {
          id: 2,
          type: "sentence-completion",
          question: "Complete the sentences below.",
          instruction: "Write NO MORE THAN THREE WORDS for each answer.",
          sentences: [
            { sentence: "The researchers plan to recruit __________ participants.", correctAnswer: "150" },
            { sentence: "Participants will be from __________ different faculties.", correctAnswer: "three" },
            { sentence: "The research uses a __________ approach.", correctAnswer: "mixed-methods" },
            { sentence: "One controlled variable is __________ consumption.", correctAnswer: "caffeine" }
          ],
          explanation: "All details are explicitly mentioned in the conversation.",
          listeningStrategy: "Listen for specific numbers and academic terminology.",
          timeInAudio: "0:25-1:10"
        },
        {
          id: 3,
          type: "matching",
          question: "Match each research component with its description.",
          instruction: "Choose FIVE answers from the box and write the correct letters A-G next to questions 1-5.",
          options: [
            "A. Quantitative tests",
            "B. Qualitative interviews",
            "C. Literature review",
            "D. Pilot study",
            "E. Statistical analysis",
            "F. Ethical approval",
            "G. Data collection"
          ],
          pairs: [
            { item: "Cognitive performance measurement", correctOption: "A" },
            { item: "Sleep pattern assessment", correctOption: "B" },
            { item: "Participant recruitment", correctOption: "G" },
            { item: "Variable control", correctOption: "E" },
            { item: "Research validation", correctOption: "D" }
          ],
          explanation: "Each component is described during the discussion of methodology.",
          listeningStrategy: "Match descriptions with specific research methods.",
          timeInAudio: "0:40-1:30"
        }
      ],
      vocabulary: [
        {
          word: "cognitive",
          meaning: "relating to mental processes of understanding",
          example: "Sleep deprivation affects cognitive functions like memory."
        }
      ]
    },
    {
      id: 4,
      title: "Cambridge IELTS 18 - Test 4 - Section 4",
      type: "Section 4", 
      level: "Band 8.0-9.0",
      timeLimit: 50,
      audioUrl: "/audio/cambridge-ielts18-test4-section4.mp3",
      transcript: `Today's lecture focuses on urban planning and sustainable development. With increasing urbanization, cities face challenges in housing, transportation, and environmental sustainability.

Singapore provides an excellent case study. Through innovative policies like vertical gardens, efficient public transport, and water recycling, Singapore has become a model of sustainable urban development. The city-state has reduced its carbon footprint by 35% since 2000 while increasing population density.

Key strategies include mixed-use developments, green building standards, and congestion pricing. These approaches balance economic growth with environmental protection. Future cities must prioritize walkability, renewable energy, and smart technology integration.`,
      questions: [
        {
          id: 1,
          type: "summary-completion",
          question: "Complete the summary below.",
          instruction: "Write NO MORE THAN TWO WORDS for each answer.",
          summary: "Urban planning must address challenges in housing, transportation, and (1) __________. Singapore has implemented solutions like (2) __________ gardens and water recycling. Since 2000, Singapore reduced its (3) __________ by 35%. Future cities should focus on (4) __________, renewable energy, and smart technology.",
          correctAnswers: ["environmental sustainability", "vertical", "carbon footprint", "walkability"],
          explanation: "All key terms are mentioned in the lecture.",
          listeningStrategy: "Listen for key concepts and technical terms.",
          timeInAudio: "0:10-1:20"
        },
        {
          id: 2,
          type: "multiple-choice",
          question: "What does the lecturer say about Singapore?",
          instruction: "Choose TWO letters A-E.",
          options: [
            "A. It has decreased population density",
            "B. It uses congestion pricing", 
            "C. It has vertical farming",
            "D. It reduced carbon emissions",
            "E. It lacks public transport"
          ],
          correctAnswers: [1, 3], // B and D
          explanation: "The lecturer mentions congestion pricing and 35% carbon reduction.",
          listeningStrategy: "Listen for specific facts about examples.",
          timeInAudio: "0:45-1:10"
        },
        {
          id: 3,
          type: "note-completion",
          question: "Complete the notes below.",
          instruction: "Write NO MORE THAN TWO WORDS for each answer.",
          notes: [
            "Urban challenges:",
            "- Housing",
            "- (1) __________",
            "- Environmental issues",
            "",
            "Singapore's strategies:",
            "- Mixed-use (2) __________",
            "- Green building standards",
            "- (3) __________ pricing",
            "",
            "Future priorities:",
            "- Walkability",
            "- Renewable energy",
            "- (4) __________ technology"
          ],
          correctAnswers: ["transportation", "developments", "congestion", "smart"],
          explanation: "All points are covered in the lecture sequence.",
          listeningStrategy: "Follow the structure of academic presentations.",
          timeInAudio: "0:15-1:40"
        }
      ],
      vocabulary: [
        {
          word: "sustainable",
          meaning: "able to be maintained at a certain rate or level",
          example: "Sustainable development meets current needs without compromising future generations."
        }
      ]
    }
  ];

  // Audio control functions
  const handlePlayPause = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
      setDuration(audioRef.current.duration || 0);
    }
  };

  const handleSeek = (e) => {
    if (audioRef.current) {
      const seekTime = (e.nativeEvent.offsetX / e.currentTarget.offsetWidth) * duration;
      audioRef.current.currentTime = seekTime;
      setCurrentTime(seekTime);
    }
  };

  const formatTime = (seconds) => {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Progress Tracking Functions
  useEffect(() => {
    localStorage.setItem('listeningProgress', JSON.stringify(userProgress));
  }, [userProgress]);

  const updateProgress = (testResult) => {
    setUserProgress(prev => {
      const newTestsCompleted = prev.testsCompleted + 1;
      const newTotalQuestions = prev.totalQuestions + testResult.totalQuestions;
      const newCorrectAnswers = prev.correctAnswers + testResult.correctCount;
      const newOverallScore = Math.round((newCorrectAnswers / newTotalQuestions) * 100);
      
      const newQuestionTypeStats = { ...prev.questionTypeStats };
      testResult.detailedAnalysis.forEach(item => {
        if (!newQuestionTypeStats[item.questionType]) {
          newQuestionTypeStats[item.questionType] = { correct: 0, total: 0 };
        }
        newQuestionTypeStats[item.questionType].total++;
        if (item.isCorrect) newQuestionTypeStats[item.questionType].correct++;
      });

      const weakAreas = Object.entries(newQuestionTypeStats)
        .filter(([_, stats]) => stats.total >= 2 && (stats.correct / stats.total) < 0.7)
        .map(([type, stats]) => ({
          type,
          accuracy: Math.round((stats.correct / stats.total) * 100),
          totalAttempts: stats.total
        }))
        .sort((a, b) => a.accuracy - b.accuracy);

      return {
        ...prev,
        overallScore: newOverallScore,
        testsCompleted: newTestsCompleted,
        totalQuestions: newTotalQuestions,
        correctAnswers: newCorrectAnswers,
        questionTypeStats: newQuestionTypeStats,
        weakAreas
      };
    });
  };

  // Mistake Analysis Functions
  const getMistakeReason = (question, userAnswer) => {
    if (userAnswer === undefined || userAnswer === null) {
      return "You didn't answer this question. In IELTS listening, always write something - there's no penalty for wrong answers!";
    }

    const reasons = {
      'multiple-choice': "You selected incorrect option(s). In IELTS, carefully eliminate wrong options and listen for exact matches.",
      'form-completion': "Your answers don't match the exact words/numbers from the audio. IELTS requires precise transcription.",
      'note-completion': "The completed notes don't match the audio content. Predict information needs before listening.",
      'sentence-completion': "Your answers don't grammatically or contextually fit. Listen for exact wording.",
      'summary-completion': "Your summary completion doesn't match the lecture's key points. Focus on overall meaning.",
      'matching': "You mismatched items. Listen carefully for descriptions that match each option.",
      'table-completion': "Table data doesn't match audio information. Follow the structure of information presentation.",
      'plan-labelling': "Incorrect location identification. Follow spatial descriptions carefully.",
      'short-answer': "Answers don't match questions exactly. Listen for direct responses to WH-questions."
    };

    return reasons[question.type] || "Your answer doesn't match the audio. You may have misheard or misunderstood.";
  };

  const getCorrectApproach = (question) => {
    const approaches = {
      'multiple-choice': "READ questions before listening. ELIMINATE obviously wrong options. LISTEN for keywords that match options.",
      'form-completion': "READ form headings. PREDICT answer types (name, number, date). LISTEN for exact information.",
      'note-completion': "READ notes structure. IDENTIFY gaps needing specific info. LISTEN for exact phrases.",
      'sentence-completion': "READ incomplete sentences. PREDICT grammar needed. LISTEN for words fitting grammatically.",
      'summary-completion': "READ entire summary first. UNDERSTAND context. LISTEN for key ideas in sequence.",
      'matching': "READ all items and options. UNDERSTAND relationships. LISTEN for specific descriptions.",
      'table-completion': "READ table headers. FOLLOW row/column structure. LISTEN for data in order.",
      'plan-labelling': "STUDY the plan/diagram. FOLLOW spatial descriptions. NOTE directional words.",
      'short-answer': "UNDERSTAND question words (what, where, when). LISTEN for direct answers."
    };

    return approaches[question.type] || "Read instructions carefully. Predict answers. Listen actively for matches.";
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
    setIsPlaying(false);
    setCurrentTime(0);
    setActiveQuestion(1);
  };

  const handleAnswer = (questionId, answer) => {
    setUserAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }));
  };

  const handleMultipleAnswer = (questionId, answers) => {
    setUserAnswers(prev => ({
      ...prev,
      [questionId]: answers
    }));
  };

  const handleEvaluateTest = () => {
    setIsTimerRunning(false);
    setIsPlaying(false);
    if (audioRef.current) {
      audioRef.current.pause();
    }

    const questions = currentTest.questions;
    let correctCount = 0;
    const detailedAnalysis = [];

    questions.forEach(question => {
      const userAnswer = userAnswers[question.id];
      let isCorrect = false;
      
      if (question.type === 'multiple-choice' && Array.isArray(question.correctAnswers)) {
        // Multiple choice with multiple correct answers
        isCorrect = Array.isArray(userAnswer) && 
          userAnswer.length === question.correctAnswers.length &&
          userAnswer.every(ans => question.correctAnswers.includes(ans));
      } else if (question.type === 'multiple-choice') {
        // Single correct answer multiple choice
        isCorrect = userAnswer === question.correctAnswer;
      } else if (question.type === 'matching') {
        isCorrect = Array.isArray(userAnswer) && 
          userAnswer.length === question.pairs.length &&
          userAnswer.every((ans, index) => ans === question.pairs[index].correctOption);
      } else if (question.type === 'sentence-completion' && Array.isArray(question.sentences)) {
        isCorrect = Array.isArray(userAnswer) && 
          userAnswer.length === question.sentences.length &&
          userAnswer.every((ans, index) => 
            String(ans).toLowerCase().trim() === question.sentences[index].correctAnswer.toLowerCase().trim()
          );
      } else if (question.type === 'sentence-completion') {
        const userAnswerClean = String(userAnswer).toLowerCase().trim();
        const correctAnswerClean = String(question.correctAnswer).toLowerCase().trim();
        isCorrect = userAnswerClean === correctAnswerClean;
      } else if (question.type === 'form-completion') {
        isCorrect = Array.isArray(userAnswer) && 
          userAnswer.length === question.fields.length &&
          userAnswer.every((ans, index) => 
            String(ans).toLowerCase().trim() === question.fields[index].correctAnswer.toLowerCase().trim()
          );
      } else if (question.type === 'note-completion' || question.type === 'summary-completion') {
        isCorrect = Array.isArray(userAnswer) && 
          userAnswer.length === question.correctAnswers.length &&
          userAnswer.every((ans, index) => 
            String(ans).toLowerCase().trim() === question.correctAnswers[index].toLowerCase().trim()
          );
      } else if (question.type === 'table-completion') {
        isCorrect = Array.isArray(userAnswer) && 
          userAnswer.length === question.table.rows.reduce((acc, row) => acc + row.correctAnswers.length, 0) &&
          userAnswer.every((ans, index) => {
            // Complex matching for table completion
            let currentIndex = 0;
            for (let row of question.table.rows) {
              for (let correctAns of row.correctAnswers) {
                if (currentIndex === index) {
                  return String(ans).toLowerCase().trim() === correctAns.toLowerCase().trim();
                }
                currentIndex++;
              }
            }
            return false;
          });
      } else if (question.type === 'plan-labelling') {
        isCorrect = Array.isArray(userAnswer) && 
          userAnswer.length === question.plan.questions.length &&
          userAnswer.every((ans, index) => ans === question.plan.questions[index].correctLetter);
      } else if (question.type === 'short-answer') {
        isCorrect = Array.isArray(userAnswer) && 
          userAnswer.length === question.questions.length &&
          userAnswer.every((ans, index) => 
            String(ans).toLowerCase().trim() === question.questions[index].correctAnswer.toLowerCase().trim()
          );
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
        strategy: question.listeningStrategy,
        timeInAudio: question.timeInAudio,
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
      timeSpent: formatTestTime(timeSpent),
      detailedAnalysis,
      recommendations: generateRecommendations(detailedAnalysis),
      timeManagement: analyzeTimeManagement(timeSpent, currentTest.timeLimit * 60),
      accuracy: ((correctCount / questions.length) * 100).toFixed(1) + '%'
    };

    setEvaluation(testResult);
    updateProgress(testResult);
    setShowResults(true);
  };

  const formatUserAnswer = (userAnswer, question) => {
    if (userAnswer === undefined || userAnswer === null) return 'Not answered';
    
    if (question.type === 'multiple-choice' && Array.isArray(userAnswer)) {
      return userAnswer.map(ans => question.options[ans]).join(', ') || 'Not answered';
    } else if (question.type === 'multiple-choice') {
      return question.options[userAnswer] || 'Not answered';
    } else if (question.type === 'matching' && Array.isArray(userAnswer)) {
      return userAnswer.map((ans, index) => 
        `${question.pairs[index].item}: ${ans}`
      ).join(', ');
    } else if (question.type === 'sentence-completion' && Array.isArray(userAnswer)) {
      return userAnswer.join(', ');
    } else if (question.type === 'form-completion' && Array.isArray(userAnswer)) {
      return userAnswer.join(', ');
    } else if ((question.type === 'note-completion' || question.type === 'summary-completion') && Array.isArray(userAnswer)) {
      return userAnswer.join(', ');
    } else if (question.type === 'table-completion' && Array.isArray(userAnswer)) {
      return userAnswer.join(', ');
    } else if (question.type === 'plan-labelling' && Array.isArray(userAnswer)) {
      return userAnswer.join(', ');
    } else if (question.type === 'short-answer' && Array.isArray(userAnswer)) {
      return userAnswer.join(', ');
    }
    return String(userAnswer);
  };

  const formatCorrectAnswer = (question) => {
    if (question.type === 'multiple-choice' && Array.isArray(question.correctAnswers)) {
      return question.correctAnswers.map(ans => question.options[ans]).join(', ');
    } else if (question.type === 'multiple-choice') {
      return question.options[question.correctAnswer];
    } else if (question.type === 'matching') {
      return question.pairs.map(pair => `${pair.item}: ${pair.correctOption}`).join(', ');
    } else if (question.type === 'sentence-completion' && Array.isArray(question.sentences)) {
      return question.sentences.map(s => s.correctAnswer).join(', ');
    } else if (question.type === 'sentence-completion') {
      return question.correctAnswer;
    } else if (question.type === 'form-completion') {
      return question.fields.map(field => field.correctAnswer).join(', ');
    } else if (question.type === 'note-completion' || question.type === 'summary-completion') {
      return question.correctAnswers.join(', ');
    } else if (question.type === 'table-completion') {
      return question.table.rows.flatMap(row => row.correctAnswers).join(', ');
    } else if (question.type === 'plan-labelling') {
      return question.plan.questions.map(q => q.correctLetter).join(', ');
    } else if (question.type === 'short-answer') {
      return question.questions.map(q => q.correctAnswer).join(', ');
    }
    return question.correctAnswer;
  };

  const calculateBandScore = (score) => {
    if (score >= 40) return '9.0';
    if (score >= 38) return '8.5';
    if (score >= 36) return '8.0';
    if (score >= 34) return '7.5';
    if (score >= 32) return '7.0';
    if (score >= 30) return '6.5';
    if (score >= 27) return '6.0';
    if (score >= 23) return '5.5';
    if (score >= 18) return '5.0';
    if (score >= 16) return '4.5';
    return '4.0';
  };

  const formatTestTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const analyzeTimeManagement = (timeSpent, timeLimit) => {
    const percentage = (timeSpent / timeLimit) * 100;
    if (percentage < 80) return "Excellent time management - finished early";
    if (percentage <= 100) return "Good time management - used time effectively";
    return "Poor time management - need to work on pacing";
  };

  const generateRecommendations = (analysis) => {
    const recommendations = [];
    const mistakes = analysis.filter(item => !item.isCorrect);
    
    if (mistakes.length === 0) {
      recommendations.push("Perfect score! Consider practicing with more challenging materials.");
      return recommendations;
    }

    recommendations.push(`Focus on improving ${mistakes.length} areas where errors occurred`);

    // Question type analysis
    const typeErrors = {};
    mistakes.forEach(mistake => {
      typeErrors[mistake.questionType] = (typeErrors[mistake.questionType] || 0) + 1;
    });

    Object.entries(typeErrors).forEach(([type, count]) => {
      recommendations.push(`Practice more ${type.replace('-', ' ')} questions (${count} errors)`);
    });

    // Listening skill recommendations
    if (mistakes.some(m => m.timeInAudio && parseFloat(m.timeInAudio.split(':')[1]) < 30)) {
      recommendations.push("Improve concentration during fast-paced sections");
    }
    if (mistakes.some(m => m.questionType.includes('completion'))) {
      recommendations.push("Work on listening for exact words and transcription skills");
    }
    if (mistakes.some(m => m.questionType === 'multiple-choice')) {
      recommendations.push("Practice eliminating wrong options and identifying distractors");
    }

    return recommendations;
  };

  const resetTest = () => {
    setCurrentTest(null);
    setTestStarted(false);
    setShowResults(false);
    setEvaluation(null);
    setIsPlaying(false);
    setActiveQuestion(1);
    if (audioRef.current) {
      audioRef.current.pause();
    }
  };

  const navigateQuestion = (direction) => {
    if (!currentTest) return;
    const totalQuestions = currentTest.questions.length;
    setActiveQuestion(prev => {
      const newQuestion = prev + direction;
      if (newQuestion < 1) return 1;
      if (newQuestion > totalQuestions) return totalQuestions;
      return newQuestion;
    });
  };

  // Render different question types
  const renderQuestion = (question) => {
    switch(question.type) {
      case 'multiple-choice':
        return renderMultipleChoice(question);
      case 'form-completion':
        return renderFormCompletion(question);
      case 'note-completion':
        return renderNoteCompletion(question);
      case 'sentence-completion':
        return renderSentenceCompletion(question);
      case 'summary-completion':
        return renderSummaryCompletion(question);
      case 'matching':
        return renderMatching(question);
      case 'table-completion':
        return renderTableCompletion(question);
      case 'plan-labelling':
        return renderPlanLabelling(question);
      default:
        return <div>Unknown question type</div>;
    }
  };

  const renderMultipleChoice = (question) => {
    const userAnswer = userAnswers[question.id];
    
    return (
      <div className="mcq-container">
        {question.instruction && (
          <div className="instruction-box">
            <strong>Instructions:</strong> {question.instruction}
          </div>
        )}
        {question.options.map((option, index) => {
          const isSelected = Array.isArray(question.correctAnswers) 
            ? userAnswer?.includes(index)
            : userAnswer === index;
          
          return (
            <div 
              key={index}
              className={`mcq-option ${isSelected ? 'selected' : ''}`}
              onClick={() => {
                if (Array.isArray(question.correctAnswers)) {
                  // Multiple answers allowed
                  const newAnswers = userAnswer?.includes(index)
                    ? userAnswer.filter(a => a !== index)
                    : [...(userAnswer || []), index];
                  handleMultipleAnswer(question.id, newAnswers);
                } else {
                  // Single answer
                  handleAnswer(question.id, index);
                }
              }}
            >
              <div className={`option-letter ${isSelected ? 'selected' : ''}`}>
                {String.fromCharCode(65 + index)}
              </div>
              <span>{option}</span>
            </div>
          );
        })}
      </div>
    );
  };

  const renderFormCompletion = (question) => {
    const userAnswer = userAnswers[question.id] || [];
    
    return (
      <div className="form-container">
        {question.instruction && (
          <div className="instruction-box">
            <strong>Instructions:</strong> {question.instruction}
          </div>
        )}
        {question.fields.map((field, index) => (
          <div key={index} className="form-field">
            <label className="form-label">{field.label}</label>
            <input
              type="text"
              className="form-input"
              value={userAnswer[index] || ''}
              onChange={(e) => {
                const newAnswers = [...userAnswer];
                newAnswers[index] = e.target.value;
                handleMultipleAnswer(question.id, newAnswers);
              }}
              placeholder="Type your answer here..."
            />
          </div>
        ))}
      </div>
    );
  };

  const renderSentenceCompletion = (question) => {
    if (Array.isArray(question.sentences)) {
      const userAnswer = userAnswers[question.id] || [];
      
      return (
        <div className="form-container">
          {question.instruction && (
            <div className="instruction-box">
              <strong>Instructions:</strong> {question.instruction}
            </div>
          )}
          {question.sentences.map((sentence, index) => (
            <div key={index} className="sentence-item">
              <p className="sentence-text">
                {sentence.sentence}
              </p>
              <input
                type="text"
                className="form-input"
                value={userAnswer[index] || ''}
                onChange={(e) => {
                  const newAnswers = [...userAnswer];
                  newAnswers[index] = e.target.value;
                  handleMultipleAnswer(question.id, newAnswers);
                }}
                placeholder="Your answer..."
              />
            </div>
          ))}
        </div>
      );
    } else {
      const userAnswer = userAnswers[question.id] || '';
      
      return (
        <div>
          {question.instruction && (
            <div className="instruction-box">
              <strong>Instructions:</strong> {question.instruction}
            </div>
          )}
          <p className="sentence-text">
            {question.question}
          </p>
          <input
            type="text"
            className="form-input full-width"
            value={userAnswer}
            onChange={(e) => handleAnswer(question.id, e.target.value)}
            placeholder="Type your answer here..."
          />
        </div>
      );
    }
  };

  const renderNoteCompletion = (question) => {
    const userAnswer = userAnswers[question.id] || [];
    
    return (
      <div className="form-container">
        {question.instruction && (
          <div className="instruction-box">
            <strong>Instructions:</strong> {question.instruction}
          </div>
        )}
        <div className="notes-box">
          {question.notes.map((note, index) => (
            <div key={index} className="note-line">
              {note.includes('__________') ? (
                <div className="note-with-gap">
                  {note.split('__________').map((part, partIndex) => (
                    <span key={partIndex}>
                      {part}
                      {partIndex < note.split('__________').length - 1 && (
                        <input
                          type="text"
                          className="gap-input"
                          value={userAnswer[index] || ''}
                          onChange={(e) => {
                            const newAnswers = [...userAnswer];
                            newAnswers[index] = e.target.value;
                            handleMultipleAnswer(question.id, newAnswers);
                          }}
                          placeholder="Answer"
                        />
                      )}
                    </span>
                  ))}
                </div>
              ) : (
                <div className="note-text">{note}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderSummaryCompletion = (question) => {
    const userAnswer = userAnswers[question.id] || [];
    const parts = question.summary.split(/(\(\d+\))/g);
    let answerIndex = 0;
    
    return (
      <div>
        {question.instruction && (
          <div className="instruction-box">
            <strong>Instructions:</strong> {question.instruction}
          </div>
        )}
        <div className="summary-box">
          {parts.map((part, index) => {
            if (part.match(/\(\d+\)/)) {
              const currentIndex = answerIndex;
              answerIndex++;
              
              return (
                <span key={index}>
                  <input
                    type="text"
                    className="gap-input"
                    value={userAnswer[currentIndex] || ''}
                    onChange={(e) => {
                      const newAnswers = [...userAnswer];
                      newAnswers[currentIndex] = e.target.value;
                      handleMultipleAnswer(question.id, newAnswers);
                    }}
                    placeholder="Answer"
                  />
                </span>
              );
            }
            return <span key={index}>{part}</span>;
          })}
        </div>
      </div>
    );
  };

  const renderMatching = (question) => {
    const userAnswer = userAnswers[question.id] || [];
    
    return (
      <div>
        {question.instruction && (
          <div className="instruction-box">
            <strong>Instructions:</strong> {question.instruction}
          </div>
        )}
        <div className="matching-grid">
          {question.pairs.map((pair, index) => (
            <div key={index} className="matching-item">
              <span className="matching-question">{pair.item}</span>
              <select
                className="matching-select"
                value={userAnswer[index] || ''}
                onChange={(e) => {
                  const newAnswers = [...userAnswer];
                  newAnswers[index] = e.target.value;
                  handleMultipleAnswer(question.id, newAnswers);
                }}
              >
                <option value="">Select option</option>
                {question.options.map((option, optIndex) => (
                  <option key={optIndex} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderTableCompletion = (question) => {
    const userAnswer = userAnswers[question.id] || [];
    let answerIndex = 0;
    
    return (
      <div>
        {question.instruction && (
          <div className="instruction-box">
            <strong>Instructions:</strong> {question.instruction}
          </div>
        )}
        <div className="table-container">
          <table className="completion-table">
            <thead>
              <tr>
                {question.table.headers.map((header, index) => (
                  <th key={index}>{header}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {question.table.rows.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  <td>{row.section}</td>
                  <td>
                    {row.location || (
                      <input
                        type="text"
                        className="table-input"
                        value={userAnswer[answerIndex] || ''}
                        onChange={(e) => {
                          const newAnswers = [...userAnswer];
                          newAnswers[answerIndex] = e.target.value;
                          handleMultipleAnswer(question.id, newAnswers);
                        }}
                        placeholder="Answer"
                      />
                    )}
                  </td>
                  <td>
                    {row.feature || (
                      <input
                        type="text"
                        className="table-input"
                        value={userAnswer[answerIndex + 1] || ''}
                        onChange={(e) => {
                          const newAnswers = [...userAnswer];
                          newAnswers[answerIndex + 1] = e.target.value;
                          handleMultipleAnswer(question.id, newAnswers);
                        }}
                        placeholder="Answer"
                      />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const renderPlanLabelling = (question) => {
    const userAnswer = userAnswers[question.id] || [];
    
    return (
      <div>
        {question.instruction && (
          <div className="instruction-box">
            <strong>Instructions:</strong> {question.instruction}
          </div>
        )}
        <div className="plan-container">
          <div className="plan-visual">
            <div className="plan-placeholder">
              <div className="plan-icon">🏛️</div>
              <p>Plan/Diagram would be displayed here</p>
              <p className="plan-note">In real test, visual would be shown</p>
            </div>
          </div>
          <div className="plan-questions">
            <div className="locations-box">
              <strong>Locations:</strong>
              <div className="location-tags">
                {question.plan.labels.map((label, index) => (
                  <div key={index} className="location-tag">
                    {label.letter}: {label.description}
                  </div>
                ))}
              </div>
            </div>
            <div className="plan-grid">
              {question.plan.questions.map((q, index) => (
                <div key={index} className="plan-question-item">
                  <span className="plan-question-text">{q.question}</span>
                  <select
                    className="plan-select"
                    value={userAnswer[index] || ''}
                    onChange={(e) => {
                      const newAnswers = [...userAnswer];
                      newAnswers[index] = e.target.value;
                      handleMultipleAnswer(question.id, newAnswers);
                    }}
                  >
                    <option value="">Letter</option>
                    {question.plan.labels.map((label, labelIndex) => (
                      <option key={labelIndex} value={label.letter}>
                        {label.letter}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="listening-container">
      {/* Header */}
      <header className="modern-header">
        <div className="header-content">
          <div className="logo-section">
            <div className="ai-icon">🎧</div>
            <div className="header-text">
              <h1 className="header-title">Cambridge Listening Evaluator</h1>
              <p className="header-subtitle">AI-Powered IELTS Listening Test Practice</p>
            </div>
          </div>
          <div className="user-profile">
            <div className="user-avatar">
              {user?.email?.charAt(0).toUpperCase() || 'U'}
            </div>
            <div className="user-info">
              <div className="user-email">{user?.email || 'User'}</div>
              <div className="user-band">
                Band: {userProgress.overallScore > 0 ? calculateBandScore(userProgress.overallScore) : 'N/A'}
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="modern-container">
        {/* Progress Dashboard */}
        {!testStarted && (
          <div className="progress-dashboard">
            <h2 className="dashboard-title">
              <span className="dashboard-icon">📊</span>
              Your Listening Progress
            </h2>
            <div className="progress-grid">
              <div className="progress-stat">
                <div className="progress-value">{userProgress.overallScore}%</div>
                <div className="progress-label">Overall Score</div>
              </div>
              <div className="progress-stat">
                <div className="progress-value">{userProgress.testsCompleted}</div>
                <div className="progress-label">Tests Completed</div>
              </div>
              <div className="progress-stat">
                <div className="progress-value">{userProgress.correctAnswers}/{userProgress.totalQuestions}</div>
                <div className="progress-label">Correct Answers</div>
              </div>
              <div className="progress-stat">
                <div className="progress-value">
                  {userProgress.totalQuestions > 0 
                    ? calculateBandScore(userProgress.overallScore)
                    : 'N/A'
                  }
                </div>
                <div className="progress-label">Estimated Band</div>
              </div>
            </div>
            
            {userProgress.weakAreas.length > 0 && (
              <div className="weak-areas">
                <h3 className="weak-areas-title">Areas Needing Improvement</h3>
                {userProgress.weakAreas.slice(0, 3).map((area, index) => (
                  <div key={index} className="weak-area-item">
                    <span className="weak-area-type">{area.type} questions</span>
                    <span className="weak-area-accuracy">{area.accuracy}% accuracy</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Test Selection or Test Interface */}
        {!testStarted ? (
          <div className="selection-section">
            <h2 className="section-header">
              <span className="header-icon">🎯</span>
              Cambridge Practice Tests
              <span className="test-count">
                {listeningTests.length} tests available
              </span>
            </h2>
            
            <div className="tests-grid">
              {listeningTests.map((test) => (
                <div 
                  key={test.id} 
                  className="test-card"
                  onClick={() => startTest(test)}
                >
                  <div className="card-header">
                    <div>
                      <span className="cambridge-badge">CAMBRIDGE</span>
                      <span className="type-badge">{test.type}</span>
                    </div>
                    <div className="test-icon">🎧</div>
                  </div>
                  
                  <h3 className="test-title">{test.title}</h3>
                  
                  <div className="test-stats">
                    <div className="stat-item">
                      <span className="stat-icon">⏱️</span>
                      <span>{test.timeLimit} min</span>
                    </div>
                    <div className="stat-item">
                      <span className="stat-icon">📝</span>
                      <span>{test.questions.length} questions</span>
                    </div>
                    <div className="level-badge">{test.level}</div>
                  </div>
                  
                  <div className="question-types">
                    {[...new Set(test.questions.map(q => q.type))].map((type, index) => (
                      <span key={index} className="question-type-tag">
                        {type.replace('-', ' ')}
                      </span>
                    ))}
                  </div>
                  
                  <div className="test-preview">
                    {test.transcript.substring(0, 120)}...
                  </div>
                  
                  <button 
                    className="start-btn"
                    onClick={() => startTest(test)}
                  >
                    Start Test
                    <span>→</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div>
            {/* Audio Player */}
            <div className="audio-player">
              <h3 className="audio-title">Listening Audio</h3>
              <audio
                ref={audioRef}
                src={currentTest.audioUrl}
                onTimeUpdate={handleTimeUpdate}
                onLoadedMetadata={handleTimeUpdate}
                onEnded={() => setIsPlaying(false)}
              />
              
              <div className="audio-controls">
                <button 
                  className="play-button"
                  onClick={handlePlayPause}
                >
                  {isPlaying ? '❚❚' : '▶'}
                </button>
                
                <div className="time-display">
                  {formatTime(currentTime)}
                </div>
                
                <div 
                  className="progress-bar"
                  onClick={handleSeek}
                >
                  <div 
                    className="progress-fill"
                    style={{
                      width: duration > 0 ? `${(currentTime / duration) * 100}%` : '0%'
                    }}
                  />
                </div>
                
                <div className="time-display">
                  {formatTime(duration)}
                </div>
              </div>
              
              <div className="transcript">
                <strong>Transcript Preview:</strong>
                <p className="transcript-text">
                  {currentTest.transcript.substring(0, 200)}...
                </p>
              </div>
            </div>

            {/* Test Interface */}
            <div className="test-interface">
              <div className="question-nav">
                <button 
                  className="nav-button prev-button"
                  onClick={() => navigateQuestion(-1)}
                  disabled={activeQuestion === 1}
                >
                  ← Previous
                </button>
                
                <div className="timer-display">
                  ⏱️ Time: {formatTestTime(timeSpent)} / {currentTest.timeLimit}:00
                </div>
                
                <div className="question-counter">
                  Question {activeQuestion} of {currentTest.questions.length}
                </div>
                
                <button 
                  className="nav-button next-button"
                  onClick={() => navigateQuestion(1)}
                  disabled={activeQuestion === currentTest.questions.length}
                >
                  Next →
                </button>
              </div>

              {/* Current Question */}
              <div className="question-container">
                <h3 className="question-title">
                  Question {activeQuestion}: {currentTest.questions[activeQuestion - 1].question}
                </h3>
                
                {renderQuestion(currentTest.questions[activeQuestion - 1])}
              </div>

              {/* Submit Button */}
              {!showResults && (
                <button 
                  className="submit-button"
                  onClick={handleEvaluateTest}
                >
                  Submit Test & Get Results
                  <span>📊</span>
                </button>
              )}
            </div>

            {/* Results Display */}
            {showResults && evaluation && (
              <div className="results-section">
                <h2 className="results-title">
                  <span className="results-icon">📊</span>
                  Test Results Analysis
                </h2>
                
                <div className="score-overview">
                  <div className="score-circle">
                    <div className="score-content">
                      <div className="score-percent">{evaluation.score}%</div>
                      <div className="score-label">
                        Accuracy
                      </div>
                    </div>
                  </div>
                  
                  <div className="score-details">
                    <h3 className="band-title">Cambridge IELTS Band Score</h3>
                    <div className="band-score-display">
                      <div className="band-value">{evaluation.bandScore}</div>
                      <div className="band-stats">
                        {evaluation.correctCount} out of {evaluation.totalQuestions} correct
                      </div>
                    </div>
                    
                    <div className="time-stats">
                      <div className="time-stat">
                        <span>Time Spent:</span>
                        <span className="time-value">{evaluation.timeSpent}</span>
                      </div>
                      <div className="time-stat">
                        <span>Time Management:</span>
                        <span className={`time-management ${evaluation.timeManagement.includes('Excellent') ? 'excellent' : 
                                  evaluation.timeManagement.includes('Good') ? 'good' : 'poor'}`}>
                          {evaluation.timeManagement}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Detailed Analysis */}
                <h3 className="analysis-title">Question-by-Question Analysis</h3>
                
                {evaluation.detailedAnalysis.map((item, index) => (
                  <div 
                    key={index}
                    className={`analysis-item ${!item.isCorrect ? 'incorrect' : 'correct'}`}
                  >
                    <div className="analysis-header">
                      <h4 className="analysis-question-number">Question {index + 1}</h4>
                      <span className={`analysis-status ${item.isCorrect ? 'correct' : 'incorrect'}`}>
                        {item.isCorrect ? '✓ Correct' : '✗ Incorrect'}
                      </span>
                    </div>
                    
                    <p className="analysis-question">
                      {item.question}
                    </p>

                    <div className="answer-comparison">
                      <div className="answer-section">
                        <div className="answer-label">Your Answer:</div>
                        <div className={`answer-value ${!item.isCorrect ? 'wrong' : 'correct'}`}>
                          {item.userAnswer}
                        </div>
                      </div>
                      
                      <div className="answer-section">
                        <div className="answer-label">Correct Answer:</div>
                        <div className="answer-value correct">
                          {item.correctAnswer}
                        </div>
                      </div>
                    </div>

                    {/* Mistake Analysis */}
                    {!item.isCorrect && (
                      <>
                        <div className="mistake-reason">
                          <strong>❌ Why it was wrong:</strong>
                          <p>
                            {item.mistakeReason}
                          </p>
                        </div>
                        
                        <div className="correct-approach">
                          <strong>✅ How to get it right:</strong>
                          <p>
                            {item.correctApproach}
                          </p>
                        </div>
                      </>
                    )}

                    <div className="explanation-section">
                      <strong>📝 Explanation:</strong>
                      <p>
                        {item.explanation}
                      </p>
                    </div>
                    
                    <div className="analysis-footer">
                      <span className="question-type">Question type: {item.questionType}</span>
                      <span className="audio-time">Time in audio: {item.timeInAudio}</span>
                    </div>
                  </div>
                ))}

                {/* Recommendations */}
                <div className="recommendation-box">
                  <h4 className="recommendation-title">🎯 AI Recommendations for Improvement</h4>
                  <ul className="recommendation-list">
                    {evaluation.recommendations.map((rec, index) => (
                      <li key={index} className="recommendation-item">{rec}</li>
                    ))}
                  </ul>
                </div>

                {/* Reset Button */}
                <button 
                  className="reset-button"
                  onClick={resetTest}
                >
                  Take Another Test
                  <span>🔄</span>
                </button>
              </div>
            )}
          </div>
        )}
      </main>

      <style jsx>{`
        /* Main container */
        .listening-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }

        /* Header */
        .modern-header {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.2);
          padding: 1rem 0;
          position: sticky;
          top: 0;
          z-index: 1000;
        }

        .header-content {
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo-section {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .ai-icon {
          position: relative;
          width: 50px;
          height: 50px;
          background: linear-gradient(135deg, #667eea, #764ba2);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
          color: white;
        }

        .header-text {
          display: flex;
          flex-direction: column;
        }

        .header-title {
          font-size: 1.5rem;
          font-weight: 700;
          background: linear-gradient(135deg, #667eea, #764ba2);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin: 0;
        }

        .header-subtitle {
          font-size: 0.9rem;
          color: #6b7280;
          margin: 0;
        }

        .user-profile {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          background: rgba(255, 255, 255, 0.8);
          padding: 0.5rem 1rem;
          border-radius: 25px;
          border: 1px solid rgba(255, 255, 255, 0.3);
        }

        .user-avatar {
          width: 35px;
          height: 35px;
          background: linear-gradient(135deg, #667eea, #764ba2);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: 600;
          font-size: 0.9rem;
        }

        .user-info {
          display: flex;
          flex-direction: column;
        }

        .user-email {
          font-weight: 600;
          font-size: 0.9rem;
        }

        .user-band {
          font-size: 0.8rem;
          color: #6b7280;
        }

        /* Main content */
        .modern-container {
          max-width: 1400px;
          margin: 0 auto;
          padding: 2rem;
        }

        /* Progress Dashboard */
        .progress-dashboard {
          background: white;
          border-radius: 16px;
          padding: 2rem;
          margin-bottom: 2rem;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
        }

        .dashboard-title {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1.5rem;
          font-size: 1.5rem;
        }

        .dashboard-icon {
          font-size: 2rem;
          background: linear-gradient(135deg, #667eea, #764ba2);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .progress-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 1.5rem;
          margin-bottom: 1.5rem;
        }

        .progress-stat {
          text-align: center;
          padding: 1rem;
          background: #f8fafc;
          border-radius: 12px;
          border: 1px solid #e5e7eb;
        }

        .progress-value {
          font-size: 2rem;
          font-weight: bold;
          margin-bottom: 0.5rem;
          background: linear-gradient(135deg, #667eea, #764ba2);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .progress-label {
          color: #6b7280;
          font-size: 0.9rem;
        }

        .weak-areas-title {
          color: #dc2626;
          margin-bottom: 1rem;
        }

        .weak-area-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0.75rem;
          background: #fef2f2;
          border-radius: 8px;
          margin-bottom: 0.5rem;
          border-left: 4px solid #ef4444;
        }

        .weak-area-accuracy {
          color: #dc2626;
          font-weight: 600;
        }

        /* Test Selection */
        .selection-section {
          background: rgba(255, 255, 255, 0.95);
          border-radius: 20px;
          padding: 2rem;
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .section-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 2rem;
        }

        .header-icon {
          font-size: 2rem;
          background: linear-gradient(135deg, #667eea, #764ba2);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .test-count {
          font-size: 0.9rem;
          color: #6b7280;
          margin-left: 1rem;
        }

        .tests-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(380px, 1fr));
          gap: 1.5rem;
        }

        .test-card {
          background: white;
          border-radius: 16px;
          padding: 1.5rem;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.3);
          transition: all 0.3s ease;
          cursor: pointer;
        }

        .test-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.15);
        }

        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 1rem;
        }

        .cambridge-badge {
          background: linear-gradient(135deg, #A51C30, #D22630);
          color: white;
          padding: 0.25rem 0.75rem;
          border-radius: 12px;
          font-size: 0.75rem;
          font-weight: 600;
          display: inline-block;
          margin-right: 0.5rem;
        }

        .type-badge {
          background: linear-gradient(135deg, #667eea, #764ba2);
          color: white;
          padding: 0.25rem 0.75rem;
          border-radius: 12px;
          font-size: 0.75rem;
          font-weight: 600;
        }

        .test-icon {
          font-size: 1.5rem;
        }

        .test-title {
          font-size: 1.25rem;
          font-weight: 600;
          margin: 0.5rem 0;
          color: #1f2937;
        }

        .test-stats {
          display: flex;
          gap: 1rem;
          margin: 1rem 0;
        }

        .stat-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: #6b7280;
          font-size: 0.9rem;
        }

        .level-badge {
          background: #10b981;
          color: white;
          padding: 0.25rem 0.75rem;
          border-radius: 12px;
          font-size: 0.75rem;
          font-weight: 600;
        }

        .question-types {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin: 1rem 0;
        }

        .question-type-tag {
          background: #f3f4f6;
          color: #6b7280;
          padding: 0.25rem 0.5rem;
          border-radius: 8px;
          font-size: 0.75rem;
        }

        .test-preview {
          color: #6b7280;
          font-size: 0.9rem;
          line-height: 1.5;
          margin: 1rem 0;
        }

        .start-btn {
          background: linear-gradient(135deg, #667eea, #764ba2);
          color: white;
          border: none;
          padding: 0.75rem 1.5rem;
          border-radius: 12px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          transition: all 0.3s ease;
          width: 100%;
        }

        .start-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
        }

        /* Audio Player */
        .audio-player {
          background: white;
          border-radius: 16px;
          padding: 2rem;
          margin-bottom: 2rem;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
        }

        .audio-title {
          margin-bottom: 1rem;
        }

        .audio-controls {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1rem;
        }

        .play-button {
          background: linear-gradient(135deg, #667eea, #764ba2);
          color: white;
          border: none;
          border-radius: 50%;
          width: 50px;
          height: 50px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          font-size: 1.2rem;
          transition: transform 0.2s;
        }

        .play-button:hover {
          transform: scale(1.05);
        }

        .progress-bar {
          flex: 1;
          height: 6px;
          background: #e5e7eb;
          border-radius: 3px;
          cursor: pointer;
          position: relative;
        }

        .progress-fill {
          height: 100%;
          background: linear-gradient(135deg, #667eea, #764ba2);
          border-radius: 3px;
        }

        .time-display {
          color: #6b7280;
          font-size: 0.9rem;
          min-width: 80px;
          text-align: center;
        }

        .transcript {
          background: #f8fafc;
          padding: 1.5rem;
          border-radius: 12px;
          margin-top: 1rem;
          border: 1px solid #e5e7eb;
        }

        .transcript-text {
          margin-top: 0.5rem;
          font-size: 0.9rem;
          line-height: 1.6;
        }

        /* Test Interface */
        .test-interface {
          background: white;
          border-radius: 16px;
          padding: 2rem;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
        }

        .question-nav {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
        }

        .nav-button {
          background: #f3f4f6;
          border: none;
          padding: 0.5rem 1rem;
          border-radius: 8px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-weight: 500;
          transition: background 0.2s;
        }

        .nav-button:hover:not(:disabled) {
          background: #e5e7eb;
        }

        .nav-button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .timer-display {
          background: linear-gradient(135deg, #667eea, #764ba2);
          color: white;
          padding: 0.5rem 1rem;
          border-radius: 25px;
          display: inline-block;
          font-weight: 600;
        }

        .question-counter {
          color: #6b7280;
          font-size: 0.9rem;
        }

        .question-container {
          margin-bottom: 2rem;
        }

        .question-title {
          margin-bottom: 1rem;
        }

        /* Instruction Box */
        .instruction-box {
          background: #f0f9ff;
          padding: 1rem;
          border-radius: 8px;
          margin-bottom: 1rem;
          border-left: 4px solid #0ea5e9;
          color: #0369a1;
          font-size: 0.9rem;
        }

        /* Multiple Choice */
        .mcq-container {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .mcq-option {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem;
          background: #f8fafc;
          border-radius: 8px;
          cursor: pointer;
          border: 2px solid transparent;
          transition: all 0.2s;
        }

        .mcq-option:hover {
          background: #eef2ff;
        }

        .mcq-option.selected {
          border-color: #667eea;
          background: #eef2ff;
        }

        .option-letter {
          width: 30px;
          height: 30px;
          background: #e5e7eb;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
        }

        .option-letter.selected {
          background: #667eea;
          color: white;
        }

        /* Form Completion */
        .form-container {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .form-field {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .form-label {
          min-width: 150px;
          font-weight: 500;
        }

        .form-input {
          flex: 1;
          padding: 0.5rem 0.75rem;
          border: 1px solid #d1d5db;
          border-radius: 6px;
          font-size: 0.9rem;
        }

        .full-width {
          width: 100%;
        }

        /* Notes and Summary */
        .notes-box, .summary-box {
          background: #f8fafc;
          padding: 1.5rem;
          border-radius: 8px;
          line-height: 1.6;
        }

        .note-line {
          margin-bottom: 1rem;
        }

        .gap-input {
          padding: 0.5rem 0.75rem;
          border: 1px solid #d1d5db;
          border-radius: 6px;
          font-size: 0.9rem;
          width: 150px;
          margin: 0 0.5rem;
          display: inline-block;
        }

        /* Table Completion */
        .table-container {
          overflow-x: auto;
        }

        .completion-table {
          width: 100%;
          border-collapse: collapse;
        }

        .completion-table th {
          background: #f3f4f6;
          padding: 1rem;
          text-align: left;
          border-bottom: 2px solid #e5e7eb;
        }

        .completion-table td {
          padding: 1rem;
          border-bottom: 1px solid #e5e7eb;
        }

        .table-input {
          padding: 0.5rem 0.75rem;
          border: 1px solid #d1d5db;
          border-radius: 6px;
          font-size: 0.9rem;
          width: 100%;
        }

        /* Plan Labelling */
        .plan-container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
          align-items: start;
        }

        .plan-visual {
          background: #f8fafc;
          padding: 1.5rem;
          border-radius: 8px;
          min-height: 200px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .plan-placeholder {
          text-align: center;
          color: #6b7280;
        }

        .plan-icon {
          font-size: 3rem;
          margin-bottom: 1rem;
        }

        .plan-note {
          font-size: 0.8rem;
          margin-top: 0.5rem;
        }

        .locations-box {
          margin-bottom: 1rem;
        }

        .location-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-top: 0.5rem;
        }

        .location-tag {
          background: #e5e7eb;
          padding: 0.25rem 0.5rem;
          border-radius: 4px;
          font-size: 0.8rem;
        }

        .plan-grid {
          display: grid;
          gap: 1rem;
        }

        .plan-question-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 0.75rem;
          background: #f8fafc;
          border-radius: 6px;
        }

        .plan-question-text {
          flex: 1;
          font-size: 0.9rem;
        }

        .plan-select {
          padding: 0.5rem 0.75rem;
          border: 1px solid #d1d5db;
          border-radius: 6px;
          font-size: 0.9rem;
          width: 80px;
        }

        /* Submit Button */
        .submit-button {
          background: linear-gradient(135deg, #10b981, #059669);
          color: white;
          border: none;
          padding: 1rem 2rem;
          border-radius: 12px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          margin-top: 2rem;
          width: 100%;
          transition: all 0.3s ease;
        }

        .submit-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(16, 185, 129, 0.4);
        }

        /* Results Section */
        .results-section {
          background: white;
          border-radius: 16px;
          padding: 2rem;
          margin-top: 2rem;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
        }

        .results-title {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .results-icon {
          font-size: 2rem;
          background: linear-gradient(135deg, #667eea, #764ba2);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .score-overview {
          display: flex;
          align-items: center;
          gap: 2rem;
          margin-bottom: 2rem;
          padding: 2rem;
          background: white;
          border-radius: 16px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
        }

        .score-circle {
          position: relative;
          width: 120px;
          height: 120px;
          background: conic-gradient(#10b981 0% 70%, #f3f4f6 70% 100%);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .score-content {
          background: white;
          width: 100px;
          height: 100px;
          border-radius: 50%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }

        .score-percent {
          font-size: 1.5rem;
          font-weight: 700;
          color: #1f2937;
        }

        .score-label {
          font-size: 0.8rem;
          color: #6b7280;
        }

        .score-details {
          flex: 1;
        }

        .band-title {
          margin-bottom: 1rem;
        }

        .band-score-display {
          text-align: center;
        }

        .band-value {
          font-size: 2rem;
          font-weight: 700;
          background: linear-gradient(135deg, #667eea, #764ba2);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .band-stats {
          color: #6b7280;
          margin-top: 0.5rem;
        }

        .time-stats {
          margin-top: 1.5rem;
          display: grid;
          gap: 0.5rem;
        }

        .time-stat {
          display: flex;
          justify-content: space-between;
        }

        .time-value {
          font-weight: 600;
        }

        .time-management.excellent {
          color: #10b981;
          font-weight: 600;
        }

        .time-management.good {
          color: #3b82f6;
          font-weight: 600;
        }

        .time-management.poor {
          color: #ef4444;
          font-weight: 600;
        }

        /* Analysis Items */
        .analysis-title {
          margin-bottom: 1rem;
          margin-top: 2rem;
        }

        .analysis-item {
          background: white;
          border-radius: 12px;
          padding: 1.5rem;
          margin-bottom: 1rem;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
          border-left: 4px solid #10b981;
        }

        .analysis-item.incorrect {
          border-left: 4px solid #ef4444;
        }

        .analysis-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.5rem;
        }

        .analysis-status.correct {
          color: #10b981;
          font-weight: 600;
        }

        .analysis-status.incorrect {
          color: #ef4444;
          font-weight: 600;
        }

        .analysis-question {
          color: #6b7280;
          margin-bottom: 1rem;
        }

        .answer-comparison {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
          margin: 1rem 0;
        }

        .answer-section {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .answer-label {
          font-size: 0.9rem;
          color: #6b7280;
          font-weight: 600;
        }

        .answer-value {
          padding: 0.75rem 1rem;
          border-radius: 8px;
          background: #f3f4f6;
          font-size: 0.9rem;
        }

        .answer-value.wrong {
          background: #fef2f2;
          color: #dc2626;
          border: 1px solid #fecaca;
        }

        .answer-value.correct {
          background: #f0fdf4;
          color: #16a34a;
          border: 1px solid #bbf7d0;
        }

        .mistake-reason {
          background: #fef2f2;
          color: #dc2626;
          padding: 1rem;
          border-radius: 8px;
          margin: 1rem 0;
          border-left: 4px solid #ef4444;
          font-size: 0.9rem;
        }

        .correct-approach {
          background: #f0fdf4;
          color: #16a34a;
          padding: 1rem;
          border-radius: 8px;
          margin: 1rem 0;
          border-left: 4px solid #10b981;
          font-size: 0.9rem;
        }

        .explanation-section {
          background: #f8fafc;
          padding: 1rem;
          border-radius: 8px;
          margin-top: 1rem;
          font-size: 0.9rem;
        }

        .analysis-footer {
          display: flex;
          justify-content: space-between;
          margin-top: 1rem;
          font-size: 0.8rem;
          color: #6b7280;
        }

        /* Recommendations */
        .recommendation-box {
          background: #eff6ff;
          color: #1e40af;
          padding: 1rem;
          border-radius: 8px;
          margin: 1rem 0;
          border-left: 4px solid #3b82f6;
        }

        .recommendation-title {
          margin-top: 0;
          margin-bottom: 0.5rem;
        }

        .recommendation-list {
          margin: 0;
          padding-left: 1.2rem;
        }

        .recommendation-item {
          margin-bottom: 0.25rem;
        }

        /* Reset Button */
        .reset-button {
          background: linear-gradient(135deg, #ef4444, #dc2626);
          color: white;
          border: none;
          padding: 1rem 2rem;
          border-radius: 12px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          margin-top: 2rem;
          transition: all 0.3s ease;
        }

        .reset-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(239, 68, 68, 0.4);
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          .header-content {
            flex-direction: column;
            gap: 1rem;
            text-align: center;
          }

          .tests-grid {
            grid-template-columns: 1fr;
          }

          .plan-container {
            grid-template-columns: 1fr;
          }

          .answer-comparison {
            grid-template-columns: 1fr;
            gap: 1rem;
          }

          .score-overview {
            flex-direction: column;
            text-align: center;
          }

          .form-field {
            flex-direction: column;
            align-items: flex-start;
          }

          .form-label {
            min-width: auto;
            margin-bottom: 0.5rem;
          }
        }
      `}</style>
    </div>
  );
};

export default ListeningEvaluator;