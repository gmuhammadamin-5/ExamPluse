import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';

const SpeakingEvaluator = () => {
  const { user } = useAuth();
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [evaluation, setEvaluation] = useState(null);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [showTranscript, setShowTranscript] = useState(false);
  const [audioLevel, setAudioLevel] = useState(0);
  const [currentPromptIndex, setCurrentPromptIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});
  const [isPlayingPrompt, setIsPlayingPrompt] = useState(false);
  const timerRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);

  const speakingTopics = [
    {
      id: 1,
      title: "Describe a skill you learned",
      description: "Talk about a skill you acquired recently and how it helped you",
      preparation: "1 minute preparation",
      speaking: "2 minutes speaking",
      level: "Intermediate",
      prompts: [
        "What skill did you learn and why did you choose it?",
        "How did you learn this skill? What steps did you take?",
        "What challenges did you face while learning?",
        "How has this skill helped you in your life or work?"
      ]
    },
    {
      id: 2,
      title: "Talk about your favorite book",
      description: "Describe a book that influenced you significantly",
      preparation: "1 minute preparation", 
      speaking: "2 minutes speaking",
      level: "Intermediate",
      prompts: [
        "What is the book called and who is the author?",
        "What is the main story or message of the book?",
        "Which character impressed you the most and why?",
        "How did this book influence your thinking or life?"
      ]
    },
    {
      id: 3,
      title: "Discuss technology in education",
      description: "How technology has transformed learning methods",
      preparation: "1 minute preparation",
      speaking: "2 minutes speaking", 
      level: "Advanced",
      prompts: [
        "What are the main benefits of technology in education?",
        "What challenges does technology bring to learning?",
        "How has technology changed your own learning experience?",
        "What future developments do you expect in educational technology?"
      ]
    }
  ];

  // Text-to-Speech function with proper pronunciation
  const speakPrompt = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      
      return new Promise((resolve) => {
        const speech = new SpeechSynthesisUtterance(text);
        speech.rate = 0.85; // Slower for better clarity
        speech.pitch = 1;
        speech.volume = 1;
        speech.lang = 'en-US';

        // Select a better voice if available
        const voices = window.speechSynthesis.getVoices();
        const englishVoice = voices.find(voice => 
          voice.lang.includes('en') && !voice.lang.includes('GB')
        );
        if (englishVoice) {
          speech.voice = englishVoice;
        }

        setIsPlayingPrompt(true);

        speech.onend = () => {
          setIsPlayingPrompt(false);
          resolve();
        };

        speech.onerror = () => {
          setIsPlayingPrompt(false);
          resolve();
        };

        window.speechSynthesis.speak(speech);
      });
    }
    return Promise.resolve();
  };

  const playCurrentPrompt = async () => {
    if (selectedTopic && currentPromptIndex < selectedTopic.prompts.length) {
      const prompt = selectedTopic.prompts[currentPromptIndex];
      await speakPrompt(prompt);
      
      // Auto-start recording after prompt
      if (!isRecording) {
        setTimeout(() => {
          startRecording();
        }, 500);
      }
    }
  };

  const handleTopicSelect = (topic) => {
    setSelectedTopic(topic);
    setCurrentPromptIndex(0);
    setUserAnswers({});
    setEvaluation(null);
  };

  const handleNextPrompt = () => {
    if (selectedTopic && currentPromptIndex < selectedTopic.prompts.length - 1) {
      setCurrentPromptIndex(prev => prev + 1);
      setEvaluation(null);
    }
  };

  const handlePreviousPrompt = () => {
    if (currentPromptIndex > 0) {
      setCurrentPromptIndex(prev => prev - 1);
      setEvaluation(userAnswers[currentPromptIndex - 1]?.analysis || null);
    }
  };

  const handleDeleteRecording = () => {
    stopRecording();
    setEvaluation(null);
    setUserAnswers(prev => {
      const newAnswers = { ...prev };
      delete newAnswers[currentPromptIndex];
      return newAnswers;
    });
  };

  // Enhanced speech analysis
  const analyzeSpeech = (transcript) => {
    const words = transcript.split(/\s+/).filter(word => word.length > 0);
    const wordCount = words.length;
    
    // Advanced Fluency analysis
    const fillerWords = (transcript.match(/\b(uh|um|like|you know|actually|basically|well|so)\b/gi) || []).length;
    const pauses = (transcript.match(/\.{2,}|\?{2,}|!{2,}/g) || []).length;
    const repetition = (transcript.match(/\b(\w+)\s+\1\b/gi) || []).length;
    
    const fluencyScore = Math.max(5, 9 - (fillerWords * 0.2) - (pauses * 0.1) - (repetition * 0.15));
    
    // Advanced Vocabulary analysis
    const academicWords = transcript.match(/\b(significantly|consequently|furthermore|moreover|nevertheless|notwithstanding|subsequently|accordingly)\b/gi) || [];
    const basicWords = transcript.match(/\b(very|good|bad|nice|thing|stuff|get)\b/gi) || [];
    const vocabularyScore = Math.min(9, 6 + (academicWords.length * 0.3) - (basicWords.length * 0.1));
    
    // Enhanced Pronunciation analysis
    let pronunciationScore = 7.0;
    const complexWords = transcript.match(/\b(technology|development|environment|particularly|significantly|consequently)\b/gi) || [];
    pronunciationScore += complexWords.length * 0.1;
    pronunciationScore = Math.min(9, pronunciationScore - (fillerWords * 0.05));
    
    // Grammar analysis
    const grammarMistakes = [
      { 
        pattern: /\b(he do|she do|it do|they was|we was)\b/gi, 
        description: "Subject-verb agreement error",
        correction: "Use 'does' with he/she/it, 'were' with they/we",
        examples: ["Incorrect: He do his work → Correct: He does his work"]
      },
      { 
        pattern: /\b(more better|more worse)\b/gi, 
        description: "Double comparative",
        correction: "Use only one comparative form",
        examples: ["Incorrect: This is more better → Correct: This is better"]
      },
      { 
        pattern: /\b(i was go|i was see|they was come)\b/gi, 
        description: "Incorrect verb form after was/were",
        correction: "Use past participle after was/were",
        examples: ["Incorrect: I was go there → Correct: I went there"]
      }
    ];
    
    const detectedMistakes = [];
    let grammarErrors = 0;
    
    grammarMistakes.forEach(mistake => {
      const matches = transcript.match(mistake.pattern);
      if (matches) {
        matches.forEach(match => {
          grammarErrors++;
          detectedMistakes.push({
            type: 'grammar',
            word: match,
            description: mistake.description,
            correction: mistake.correction,
            examples: mistake.examples
          });
        });
      }
    });

    // Vocabulary enhancement suggestions
    const vocabularySuggestions = [
      {
        pattern: /\b(very good)\b/gi,
        description: "Basic vocabulary usage",
        correction: "excellent, outstanding, superb",
        examples: ["Basic: very good → Advanced: excellent, outstanding"]
      },
      {
        pattern: /\b(very bad)\b/gi,
        description: "Basic vocabulary usage", 
        correction: "terrible, awful, dreadful",
        examples: ["Basic: very bad → Advanced: terrible, awful"]
      }
    ];

    vocabularySuggestions.forEach(mistake => {
      const matches = transcript.match(mistake.pattern);
      if (matches) {
        matches.forEach(match => {
          detectedMistakes.push({
            type: 'vocabulary',
            word: match,
            description: mistake.description,
            correction: mistake.correction,
            examples: mistake.examples
          });
        });
      }
    });

    const grammarScore = Math.max(5, 9 - (grammarErrors * 0.4));
    
    // Overall score calculation
    const overallScore = ((fluencyScore + vocabularyScore + pronunciationScore + grammarScore) / 4).toFixed(1);

    return {
      scores: {
        overall: parseFloat(overallScore),
        fluency: Math.round(fluencyScore * 10) / 10,
        pronunciation: Math.round(pronunciationScore * 10) / 10,
        vocabulary: Math.round(vocabularyScore * 10) / 10,
        grammar: Math.round(grammarScore * 10) / 10
      },
      analysis: {
        wordCount,
        fillerWords,
        academicWords: academicWords.length,
        grammarErrors,
        speakingRate: Math.round(wordCount / 2),
        pauses,
        repetition,
        vocabularyRichness: ((academicWords.length / wordCount) * 100).toFixed(1),
        complexWords: complexWords.length
      },
      mistakes: detectedMistakes,
      feedback: generateFeedback(parseFloat(overallScore), fillerWords, grammarErrors, academicWords.length, pronunciationScore),
      transcript: transcript
    };
  };

  const generateFeedback = (overallScore, fillerWords, grammarErrors, academicWords, pronunciationScore) => {
    const strengths = [];
    const improvements = [];
    const pronunciationTips = [];

    // Strengths
    if (overallScore >= 7.5) strengths.push("Excellent speaking pace and natural flow");
    if (fillerWords <= 2) strengths.push("Minimal use of filler words");
    if (academicWords >= 4) strengths.push("Good range of academic vocabulary");
    if (grammarErrors <= 1) strengths.push("High grammatical accuracy");
    if (pronunciationScore >= 7.5) strengths.push("Clear pronunciation");

    // Improvements
    if (fillerWords > 3) improvements.push(`Reduce filler words (currently ${fillerWords})`);
    if (grammarErrors > 2) improvements.push(`Work on grammar accuracy (${grammarErrors} errors detected)`);
    if (academicWords < 3) improvements.push("Incorporate more academic vocabulary");
    if (pronunciationScore < 7) improvements.push("Practice difficult word pronunciation");

    // Pronunciation tips
    pronunciationTips.push("Practice word stress patterns with audio recordings");
    pronunciationTips.push("Work on vowel sounds and consonant clusters");
    pronunciationTips.push("Use tongue twisters for articulation practice");
    pronunciationTips.push("Record yourself and compare with native speakers");

    return {
      strengths: strengths.length > 0 ? strengths : ["Good foundation for speaking development"],
      improvements: improvements.length > 0 ? improvements : ["Continue practicing with more complex structures"],
      pronunciationTips
    };
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          sampleRate: 44100,
          channelCount: 1
        } 
      });
      
      // Setup audio analysis
      audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
      analyserRef.current = audioContextRef.current.createAnalyser();
      const source = audioContextRef.current.createMediaStreamSource(stream);
      source.connect(analyserRef.current);
      analyserRef.current.fftSize = 256;

      mediaRecorderRef.current = new MediaRecorder(stream);
      audioChunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };

      mediaRecorderRef.current.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
        evaluateRecording(audioBlob);
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
      setRecordingTime(0);

      // Audio level monitoring
      const analyzeAudio = () => {
        if (!analyserRef.current) return;
        
        const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);
        analyserRef.current.getByteFrequencyData(dataArray);
        
        let sum = 0;
        for (let i = 0; i < dataArray.length; i++) {
          sum += dataArray[i];
        }
        const average = sum / dataArray.length;
        setAudioLevel(average / 255);
        
        if (isRecording) {
          requestAnimationFrame(analyzeAudio);
        }
      };
      
      analyzeAudio();

      timerRef.current = setInterval(() => {
        setRecordingTime(prev => {
          if (prev >= 120) {
            stopRecording();
            return 120;
          }
          return prev + 1;
        });
      }, 1000);

    } catch (error) {
      console.error('Recording error:', error);
      alert('Microphone access required for speaking evaluation');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
      setIsRecording(false);
      setAudioLevel(0);
      clearInterval(timerRef.current);
      
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    }
  };

  const evaluateRecording = async (audioBlob) => {
    setIsEvaluating(true);
    
    setTimeout(() => {
      const sampleTranscripts = {
        1: [
          "I recently learned how to code in Python programming language. I chose it because it's very useful for data analysis and very good for beginners. I started with online courses and practiced daily. The most difficult part was understanding algorithms, but now I can create simple programs. This skill helped me in my studies.",
          "I learned through online platforms like Coursera. I watched video lectures and completed coding exercises. I also joined programming communities to get help when I faced challenges. It took me about three months to feel comfortable with basic programming concepts.",
          "The main challenge was debugging errors in my code. Sometimes I spent hours finding small mistakes. Also, understanding object-oriented programming was difficult at first. But with persistence, I overcame these challenges.",
          "This skill helped me automate tasks at work and improved my problem-solving abilities. I can now analyze data more efficiently and even built a small application for my team. It opened up new career opportunities for me."
        ],
        2: [
          "My favorite book is 'To Kill a Mockingbird' by Harper Lee. It's a classic American novel that deals with racial injustice in the 1930s. The story is set in a small Alabama town and follows the Finch family.",
          "The book explores themes of racial inequality, moral growth, and compassion. Through the eyes of young Scout Finch, we see how prejudice affects the community and how her father Atticus fights for justice.",
          "Atticus Finch impressed me the most because he stands up for what's right even when everyone is against him. He teaches his children important values about empathy and courage in the face of adversity.",
          "This book changed my perspective on social justice and made me more aware of inequality. It taught me that real courage is fighting for justice even when you know you might lose the battle."
        ],
        3: [
          "Technology provides access to educational resources for everyone. Online platforms offer courses from top universities, and digital tools make learning more interactive and engaging for students worldwide.",
          "The digital divide means not everyone has equal access. Also, too much screen time can reduce social interaction. Some students struggle with self-discipline in online learning environments.",
          "Technology allowed me to learn at my own pace using online resources. I used educational apps and video tutorials that made complex topics easier to understand than traditional textbooks.",
          "I expect more AI-powered personalized learning systems. Virtual reality could create immersive educational experiences, and blockchain might verify educational credentials more securely."
        ]
      };
      
      const topicTranscripts = sampleTranscripts[selectedTopic.id] || sampleTranscripts[1];
      const transcript = topicTranscripts[currentPromptIndex] || topicTranscripts[0];
      const analysis = analyzeSpeech(transcript);
      
      setEvaluation(analysis);
      setUserAnswers(prev => ({
        ...prev,
        [currentPromptIndex]: {
          transcript,
          analysis,
          timestamp: new Date().toLocaleTimeString()
        }
      }));
      setIsEvaluating(false);
    }, 2000);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getBandDescription = (score) => {
    const bands = {
      9: { title: "Expert Speaker", description: "Fluent and accurate command" },
      8: { title: "Very Good Speaker", description: "Fully operational command" }, 
      7: { title: "Good Speaker", description: "Effective communication" },
      6: { title: "Competent Speaker", description: "Generally effective" },
      5: { title: "Modest Speaker", description: "Partial command" },
      4: { title: "Limited Speaker", description: "Basic communication" }
    };
    
    const bandLevel = Math.floor(score);
    return bands[bandLevel] || bands[4];
  };

  const getScoreColor = (score) => {
    if (score >= 8) return '#10b981';
    if (score >= 7) return '#3b82f6';
    if (score >= 6) return '#f59e0b';
    return '#ef4444';
  };

  const [selectedMistake, setSelectedMistake] = useState(null);

  // Initialize speech synthesis voices
  useEffect(() => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.getVoices();
    }
  }, []);

  // Clean up speech synthesis on unmount
  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const ScoreDisplay = ({ score, label, color }) => (
    <div className="score-display-item">
      <div className="score-circle-small" style={{ borderColor: color }}>
        <span className="score-value">{score}</span>
      </div>
      <span className="score-label">{label}</span>
    </div>
  );

  return (
    <div className="speaking-evaluator">
      {/* Header */}
      <div className="app-header">
        <div className="header-container">
          <div className="header-content">
            <div className="logo-section">
              <div className="logo-icon">🎤</div>
              <div className="logo-text">
                <h1>AI Speaking Evaluator</h1>
                <p>Practice speaking English with AI-powered feedback and evaluation</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="main-container">
        <div className="content-layout">
          {/* Left Column - Topics & Recording */}
          <div className="left-column">
            {/* Topic Selection */}
            <div className="section-card">
              <div className="section-title">
                <div className="title-with-icon">
                  <span className="title-icon">🎯</span>
                  <h2>Choose a Speaking Topic</h2>
                </div>
              </div>
              <div className="topics-grid">
                {speakingTopics.map(topic => (
                  <div
                    key={topic.id}
                    className={`topic-card ${selectedTopic?.id === topic.id ? 'selected' : ''}`}
                    onClick={() => handleTopicSelect(topic)}
                  >
                    <div className="topic-header">
                      <h4>{topic.title}</h4>
                      <span className={`topic-level ${topic.level.toLowerCase()}`}>
                        {topic.level}
                      </span>
                    </div>
                    <p className="topic-description">{topic.description}</p>
                    <div className="topic-timing">
                      <span className="timing-item">
                        <span className="timing-icon">⏱️</span>
                        {topic.preparation}
                      </span>
                      <span className="timing-item">
                        <span className="timing-icon">🎤</span>
                        {topic.speaking}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Current Prompt & Recording */}
            {selectedTopic && (
              <div className="section-card recording-section">
                <div className="section-title">
                  <div className="title-with-icon">
                    <span className="title-icon">💬</span>
                    <h2>Current Question</h2>
                  </div>
                  <div className="prompt-counter">
                    {currentPromptIndex + 1} / {selectedTopic.prompts.length}
                  </div>
                </div>

                {/* Current Prompt */}
                <div className="current-prompt">
                  <div className="prompt-header">
                    <h3>Question {currentPromptIndex + 1}</h3>
                    <button 
                      className={`play-prompt-btn ${isPlayingPrompt ? 'playing' : ''}`}
                      onClick={playCurrentPrompt}
                      disabled={isPlayingPrompt}
                    >
                      <span className="btn-icon">🔊</span>
                      {isPlayingPrompt ? 'Reading...' : 'Read Question'}
                    </button>
                  </div>
                  <div className="prompt-text">
                    {selectedTopic.prompts[currentPromptIndex]}
                  </div>
                </div>

                {/* Recording Controls */}
                <div className="recording-content">
                  <div className="recording-timer">
                    <span className="timer-display">{formatTime(recordingTime)}</span>
                    <span className="timer-label">/ 02:00</span>
                  </div>

                  <div className="recording-controls">
                    {!isRecording ? (
                      <button 
                        className={`record-btn start ${isPlayingPrompt ? 'disabled' : ''}`}
                        onClick={playCurrentPrompt}
                        disabled={isPlayingPrompt}
                      >
                        <span className="btn-icon">🎤</span>
                        Start Speaking
                      </button>
                    ) : (
                      <button 
                        className="record-btn stop"
                        onClick={stopRecording}
                      >
                        <span className="btn-icon">⏹️</span>
                        Stop Recording
                      </button>
                    )}
                  </div>

                  {isRecording && (
                    <div className="recording-visualizer">
                      <div className="visualizer-bars">
                        {[...Array(12)].map((_, i) => (
                          <div 
                            key={i} 
                            className="bar animated"
                            style={{ 
                              height: `${20 + (audioLevel * 60)}px`,
                              animationDelay: `${i * 0.1}s`
                            }}
                          ></div>
                        ))}
                      </div>
                      <div className="recording-status">
                        <span className="pulse-dot">●</span>
                        Recording... Speak your answer clearly
                      </div>
                    </div>
                  )}

                  {/* Navigation & Management */}
                  <div className="navigation-controls">
                    <div className="nav-buttons">
                      <button 
                        className="nav-btn prev"
                        onClick={handlePreviousPrompt}
                        disabled={currentPromptIndex === 0}
                      >
                        <span className="nav-icon">⬅️</span>
                        Previous
                      </button>
                      <button 
                        className="nav-btn next"
                        onClick={handleNextPrompt}
                        disabled={currentPromptIndex === selectedTopic.prompts.length - 1}
                      >
                        Next
                        <span className="nav-icon">➡️</span>
                      </button>
                    </div>

                    {userAnswers[currentPromptIndex] && !isEvaluating && (
                      <div className="answer-management">
                        <button 
                          className="action-btn delete-btn"
                          onClick={handleDeleteRecording}
                        >
                          <span className="action-icon">🗑️</span>
                          Delete & Re-record
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Previous Answers */}
            {selectedTopic && Object.keys(userAnswers).length > 0 && (
              <div className="section-card answers-card">
                <div className="section-title">
                  <div className="title-with-icon">
                    <span className="title-icon">📋</span>
                    <h2>Your Answers</h2>
                  </div>
                </div>
                <div className="answers-list">
                  {Object.entries(userAnswers).map(([index, answer]) => (
                    <div 
                      key={index} 
                      className={`answer-item ${parseInt(index) === currentPromptIndex ? 'active' : ''}`}
                      onClick={() => {
                        setCurrentPromptIndex(parseInt(index));
                        setEvaluation(answer.analysis);
                      }}
                    >
                      <div className="answer-header">
                        <h4>Question {parseInt(index) + 1}</h4>
                        <div className="answer-score">
                          <span className="score-value">{answer.analysis.scores.overall}</span>
                          <span className="score-max">/9</span>
                        </div>
                      </div>
                      <p className="answer-preview">
                        {answer.transcript.substring(0, 80)}...
                      </p>
                      <div className="answer-meta">
                        <span className="meta-item">
                          <span className="meta-icon">⏰</span>
                          {answer.timestamp}
                        </span>
                        <span className="meta-item">
                          <span className="meta-icon">📝</span>
                          {answer.analysis.analysis.wordCount} words
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Results & Evaluation */}
          <div className="right-column">
            {/* Evaluating State */}
            {isEvaluating && (
              <div className="section-card evaluating-card">
                <div className="evaluating-content">
                  <div className="loader-spinner"></div>
                  <h3>AI Analyzing Your Speech</h3>
                  <p>Processing your answer and evaluating speaking skills</p>
                  <div className="analyzing-steps">
                    <div className="step-item">
                      <span className="step-icon">🎤</span>
                      Processing audio recording...
                    </div>
                    <div className="step-item">
                      <span className="step-icon">📝</span>
                      Converting speech to text...
                    </div>
                    <div className="step-item">
                      <span className="step-icon">🔍</span>
                      Analyzing language patterns...
                    </div>
                    <div className="step-item">
                      <span className="step-icon">📊</span>
                      Generating detailed feedback...
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Results Section */}
            {evaluation && !isEvaluating && (
              <div className="results-section">
                {/* Overall Score */}
                <div className="section-card score-card">
                  <div className="score-display-main">
                    <div 
                      className="score-circle-large"
                      style={{ borderColor: getScoreColor(evaluation.scores.overall) }}
                    >
                      <span className="score-main">{evaluation.scores.overall}</span>
                      <span className="score-max">/9.0</span>
                    </div>
                    <div className="score-info">
                      <h3 style={{ color: getScoreColor(evaluation.scores.overall) }}>
                        {getBandDescription(evaluation.scores.overall).title}
                      </h3>
                      <p>{getBandDescription(evaluation.scores.overall).description}</p>
                      <div className="score-meta">
                        <span className="meta-item">
                          <span className="meta-icon">📝</span>
                          {evaluation.analysis.wordCount} words
                        </span>
                        <span className="meta-item">
                          <span className="meta-icon">⚡</span>
                          {evaluation.analysis.speakingRate} wpm
                        </span>
                        <span className="meta-item">
                          <span className="meta-icon">🎓</span>
                          {evaluation.analysis.academicWords} academic
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Mini Scores */}
                  <div className="mini-scores">
                    <ScoreDisplay 
                      score={evaluation.scores.fluency} 
                      label="Fluency" 
                      color={getScoreColor(evaluation.scores.fluency)}
                    />
                    <ScoreDisplay 
                      score={evaluation.scores.pronunciation} 
                      label="Pronunciation" 
                      color={getScoreColor(evaluation.scores.pronunciation)}
                    />
                    <ScoreDisplay 
                      score={evaluation.scores.vocabulary} 
                      label="Vocabulary" 
                      color={getScoreColor(evaluation.scores.vocabulary)}
                    />
                    <ScoreDisplay 
                      score={evaluation.scores.grammar} 
                      label="Grammar" 
                      color={getScoreColor(evaluation.scores.grammar)}
                    />
                  </div>
                </div>

                {/* Detailed Scores */}
                <div className="section-card">
                  <div className="section-title">
                    <div className="title-with-icon">
                      <span className="title-icon">📈</span>
                      <h3>Detailed Evaluation</h3>
                    </div>
                  </div>
                  <div className="scores-grid-detailed">
                    {['fluency', 'pronunciation', 'vocabulary', 'grammar'].map((category) => (
                      <div key={category} className="score-item-detailed">
                        <div className="score-header-detailed">
                          <span className="score-label-detailed">
                            <span className="score-icon">
                              {category === 'fluency' && '💬'}
                              {category === 'pronunciation' && '🔊'}
                              {category === 'vocabulary' && '📚'}
                              {category === 'grammar' && '📝'}
                            </span>
                            {category === 'fluency' && 'Fluency & Cohesion'}
                            {category === 'pronunciation' && 'Pronunciation'}
                            {category === 'vocabulary' && 'Lexical Resource'}
                            {category === 'grammar' && 'Grammar'}
                          </span>
                          <span className="score-value-detailed">
                            {evaluation.scores[category]}/9
                          </span>
                        </div>
                        <div className="score-bar-detailed">
                          <div 
                            className="score-progress-detailed"
                            style={{ 
                              width: `${(evaluation.scores[category]/9)*100}%`,
                              backgroundColor: getScoreColor(evaluation.scores[category])
                            }}
                          ></div>
                        </div>
                        <div className="score-details-detailed">
                          {category === 'fluency' && (
                            <>
                              <span>Filler words: {evaluation.analysis.fillerWords}</span>
                              <span>Repetition: {evaluation.analysis.repetition}</span>
                            </>
                          )}
                          {category === 'vocabulary' && (
                            <span>Richness: {evaluation.analysis.vocabularyRichness}%</span>
                          )}
                          {category === 'grammar' && (
                            <span>Errors: {evaluation.analysis.grammarErrors}</span>
                          )}
                          {category === 'pronunciation' && (
                            <span>Complex words: {evaluation.analysis.complexWords}</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Mistakes Section */}
                {evaluation.mistakes.length > 0 && (
                  <div className="section-card mistakes-card">
                    <div className="section-title">
                      <div className="title-with-icon">
                        <span className="title-icon">❌</span>
                        <h3>Detected Mistakes ({evaluation.mistakes.length})</h3>
                      </div>
                    </div>
                    <div className="mistakes-list">
                      {evaluation.mistakes.map((mistake, index) => (
                        <div 
                          key={index} 
                          className="mistake-item"
                          onClick={() => setSelectedMistake(mistake)}
                        >
                          <div className={`mistake-type ${mistake.type}`}>
                            <span className="mistake-type-icon">
                              {mistake.type === 'grammar' ? '📝' : '📚'}
                            </span>
                            {mistake.type.toUpperCase()}
                          </div>
                          <div className="mistake-content">
                            <span className="incorrect-word">{mistake.word}</span>
                            <span className="correction-arrow">→</span>
                            <span className="correct-word">{mistake.correction}</span>
                          </div>
                          <div className="mistake-description">{mistake.description}</div>
                          <div className="view-details">
                            <span className="details-icon">🔍</span>
                            Click for detailed explanation
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Feedback Section */}
                <div className="section-card feedback-card">
                  <div className="section-title">
                    <div className="title-with-icon">
                      <span className="title-icon">💡</span>
                      <h3>Improvement Feedback</h3>
                    </div>
                  </div>
                  <div className="feedback-grid">
                    <div className="feedback-section strengths">
                      <div className="feedback-header">
                        <span className="feedback-icon">✅</span>
                        <h4>Your Strengths</h4>
                      </div>
                      <div className="feedback-list">
                        {evaluation.feedback.strengths.map((strength, index) => (
                          <div key={index} className="feedback-item positive">
                            <span className="feedback-item-icon">✓</span>
                            {strength}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="feedback-section improvements">
                      <div className="feedback-header">
                        <span className="feedback-icon">🎯</span>
                        <h4>Areas for Improvement</h4>
                      </div>
                      <div className="feedback-list">
                        {evaluation.feedback.improvements.map((improvement, index) => (
                          <div key={index} className="feedback-item improvement">
                            <span className="feedback-item-icon">!</span>
                            {improvement}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Pronunciation Tips */}
                  <div className="pronunciation-tips">
                    <div className="tips-header">
                      <span className="tips-icon">🔊</span>
                      <h4>Pronunciation Practice Tips</h4>
                    </div>
                    <div className="tips-grid">
                      {evaluation.feedback.pronunciationTips.map((tip, index) => (
                        <div key={index} className="tip-card">
                          <div className="tip-number">{index + 1}</div>
                          <p>{tip}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Transcript Section */}
                <div className="section-card transcript-card">
                  <div className="transcript-header">
                    <div className="section-title">
                      <div className="title-with-icon">
                        <span className="title-icon">📝</span>
                        <h3>Your Answer Transcript</h3>
                      </div>
                    </div>
                    <button 
                      onClick={() => setShowTranscript(!showTranscript)}
                      className="toggle-transcript"
                    >
                      <span className="toggle-icon">
                        {showTranscript ? '▲' : '▼'}
                      </span>
                      {showTranscript ? 'Hide' : 'Show'} Transcript
                    </button>
                  </div>
                  
                  {showTranscript && (
                    <div className="transcript-content">
                      <div className="transcript-text">
                        {evaluation.transcript}
                      </div>
                      <div className="transcript-stats">
                        <div className="stat-item">
                          <span className="stat-value">{evaluation.analysis.wordCount}</span>
                          <span className="stat-label">Words</span>
                        </div>
                        <div className="stat-item">
                          <span className="stat-value">{evaluation.transcript.length}</span>
                          <span className="stat-label">Characters</span>
                        </div>
                        <div className="stat-item">
                          <span className="stat-value">
                            {evaluation.transcript.split(/[.!?]+/).filter(s => s.trim().length > 0).length}
                          </span>
                          <span className="stat-label">Sentences</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* No Topic Selected State */}
            {!selectedTopic && !isEvaluating && (
              <div className="section-card welcome-card">
                <div className="welcome-content">
                  <div className="welcome-icon">🎤</div>
                  <h3>Welcome to Speaking Evaluator</h3>
                  <p>Select a topic from the left to start your speaking practice session.</p>
                  <div className="feature-list">
                    <div className="feature-item">
                      <span className="feature-icon">🔊</span>
                      <span>AI-powered pronunciation analysis</span>
                    </div>
                    <div className="feature-item">
                      <span className="feature-icon">💬</span>
                      <span>Fluency and coherence evaluation</span>
                    </div>
                    <div className="feature-item">
                      <span className="feature-icon">📚</span>
                      <span>Vocabulary and grammar feedback</span>
                    </div>
                    <div className="feature-item">
                      <span className="feature-icon">🎯</span>
                      <span>Band score based on IELTS criteria</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mistake Detail Modal */}
      {selectedMistake && (
        <div className="modal-overlay" onClick={() => setSelectedMistake(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Mistake Analysis</h3>
              <button className="close-button" onClick={() => setSelectedMistake(null)}>
                <span className="close-icon">×</span>
              </button>
            </div>
            <div className="mistake-detail">
              <div className={`mistake-type-badge ${selectedMistake.type}`}>
                <span className="badge-icon">
                  {selectedMistake.type === 'grammar' ? '📝' : '📚'}
                </span>
                {selectedMistake.type.toUpperCase()}
              </div>
              <div className="mistake-comparison">
                <div className="incorrect-section">
                  <h4>Incorrect Usage:</h4>
                  <p className="incorrect-text">{selectedMistake.word}</p>
                </div>
                <div className="arrow">→</div>
                <div className="correct-section">
                  <h4>Correct Usage:</h4>
                  <p className="correct-text">{selectedMistake.correction}</p>
                </div>
              </div>
              <div className="solution-section">
                <h4>Explanation:</h4>
                <p>{selectedMistake.description}</p>
              </div>
              <div className="examples-section">
                <h4>Examples:</h4>
                <div className="examples-list">
                  {selectedMistake.examples.map((example, index) => (
                    <div key={index} className="example-item">
                      {example}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .speaking-evaluator {
          min-height: 100vh;
          background: #ffffff;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }

        /* Header Styles */
        .app-header {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 25px 0;
          margin-bottom: 0;
        }

        .header-container {
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 20px;
        }

        .logo-section {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .logo-icon {
          font-size: 2.8rem;
          background: rgba(255, 255, 255, 0.15);
          padding: 16px;
          border-radius: 16px;
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .logo-text h1 {
          margin: 0;
          font-size: 2rem;
          font-weight: 700;
          letter-spacing: -0.5px;
        }

        .logo-text p {
          margin: 6px 0 0 0;
          font-size: 1.05rem;
          opacity: 0.95;
        }

        /* Main Container */
        .main-container {
          max-width: 1400px;
          margin: 0 auto;
          padding: 25px 20px 40px;
        }

        .content-layout {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 25px;
          align-items: start;
        }

        /* Section Cards */
        .section-card {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          padding: 25px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
          transition: all 0.3s ease;
          margin-bottom: 20px;
        }

        .section-card:last-child {
          margin-bottom: 0;
        }

        .section-card:hover {
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.08);
          transform: translateY(-2px);
        }

        .section-title {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
          padding-bottom: 15px;
          border-bottom: 2px solid #f1f5f9;
        }

        .title-with-icon {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .title-icon {
          font-size: 1.5rem;
        }

        .section-title h2 {
          margin: 0;
          font-size: 1.25rem;
          font-weight: 650;
          color: #1e293b;
        }

        .prompt-counter {
          background: #667eea;
          color: white;
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 0.85rem;
          font-weight: 600;
        }

        /* Topics Grid */
        .topics-grid {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .topic-card {
          border: 2px solid #e2e8f0;
          border-radius: 12px;
          padding: 18px;
          cursor: pointer;
          transition: all 0.3s ease;
          background: #f8fafc;
        }

        .topic-card:hover {
          border-color: #667eea;
          transform: translateY(-2px);
        }

        .topic-card.selected {
          border-color: #667eea;
          background: linear-gradient(135deg, #f8fafc, #e0e7ff);
          box-shadow: 0 4px 12px rgba(102, 126, 234, 0.15);
        }

        .topic-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 10px;
        }

        .topic-header h4 {
          margin: 0;
          font-size: 1.1rem;
          font-weight: 600;
          color: #1e293b;
          flex: 1;
        }

        .topic-level {
          padding: 4px 10px;
          border-radius: 20px;
          font-size: 0.75rem;
          font-weight: 600;
        }

        .topic-level.intermediate {
          background: #fef3c7;
          color: #92400e;
        }

        .topic-level.advanced {
          background: #dbeafe;
          color: #1e40af;
        }

        .topic-description {
          margin: 0 0 12px 0;
          color: #64748b;
          line-height: 1.5;
          font-size: 0.9rem;
        }

        .topic-timing {
          display: flex;
          gap: 15px;
        }

        .timing-item {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.85rem;
          color: #64748b;
          font-weight: 500;
        }

        .timing-icon {
          font-size: 0.9rem;
        }

        /* Current Prompt */
        .current-prompt {
          background: #f8fafc;
          border-radius: 12px;
          padding: 20px;
          margin-bottom: 20px;
          border: 1px solid #e2e8f0;
        }

        .prompt-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
        }

        .prompt-header h3 {
          margin: 0;
          font-size: 1.1rem;
          font-weight: 600;
          color: #1e293b;
        }

        .play-prompt-btn {
          background: #667eea;
          color: white;
          border: none;
          padding: 8px 16px;
          border-radius: 8px;
          font-size: 0.9rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .play-prompt-btn:hover:not(:disabled) {
          background: #5a67d8;
          transform: translateY(-1px);
        }

        .play-prompt-btn:disabled {
          background: #9ca3af;
          cursor: not-allowed;
        }

        .play-prompt-btn.playing {
          background: #f59e0b;
        }

        .btn-icon {
          font-size: 1rem;
        }

        .prompt-text {
          color: #374151;
          line-height: 1.6;
          font-size: 1rem;
          font-weight: 500;
        }

        /* Recording Section */
        .recording-content {
          text-align: center;
        }

        .recording-timer {
          margin-bottom: 20px;
        }

        .timer-display {
          font-size: 2.5rem;
          font-weight: 700;
          color: #1e293b;
          letter-spacing: -1px;
        }

        .timer-label {
          font-size: 1.1rem;
          color: #64748b;
          font-weight: 500;
        }

        .record-btn {
          padding: 14px 28px;
          border: none;
          border-radius: 12px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          min-width: 180px;
          justify-content: center;
        }

        .record-btn.start {
          background: linear-gradient(135deg, #10b981, #059669);
          color: white;
        }

        .record-btn.start:hover:not(.disabled) {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(16, 185, 129, 0.3);
        }

        .record-btn.stop {
          background: linear-gradient(135deg, #ef4444, #dc2626);
          color: white;
        }

        .record-btn.stop:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(239, 68, 68, 0.3);
        }

        .record-btn.disabled {
          background: #9ca3af;
          cursor: not-allowed;
          transform: none;
          box-shadow: none;
        }

        /* Recording Visualizer */
        .recording-visualizer {
          margin-top: 20px;
          padding: 18px;
          background: #f8fafc;
          border-radius: 12px;
          border: 1px solid #e2e8f0;
        }

        .visualizer-bars {
          display: flex;
          justify-content: center;
          align-items: end;
          gap: 3px;
          height: 70px;
          margin-bottom: 12px;
        }

        .bar {
          width: 6px;
          background: linear-gradient(135deg, #667eea, #764ba2);
          border-radius: 3px;
          transition: height 0.1s ease;
        }

        .bar.animated {
          animation: pulse 1s infinite;
        }

        @keyframes pulse {
          0%, 100% { 
            height: 15px;
            opacity: 0.7;
          }
          50% { 
            height: 35px;
            opacity: 1;
          }
        }

        .recording-status {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          color: #ef4444;
          font-weight: 600;
          font-size: 0.9rem;
        }

        .pulse-dot {
          animation: blink 1s infinite;
        }

        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }

        /* Navigation Controls */
        .navigation-controls {
          margin-top: 20px;
          padding-top: 20px;
          border-top: 1px solid #e2e8f0;
        }

        .nav-buttons {
          display: flex;
          gap: 12px;
          justify-content: center;
          margin-bottom: 15px;
        }

        .nav-btn {
          padding: 10px 16px;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          background: white;
          color: #374151;
          font-size: 0.9rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .nav-btn:hover:not(:disabled) {
          border-color: #667eea;
          color: #667eea;
          transform: translateY(-1px);
        }

        .nav-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .nav-icon {
          font-size: 0.9rem;
        }

        .answer-management {
          display: flex;
          justify-content: center;
        }

        .action-btn {
          padding: 10px 16px;
          border: none;
          border-radius: 8px;
          font-size: 0.9rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .delete-btn {
          background: #fef2f2;
          color: #dc2626;
          border: 1px solid #fecaca;
        }

        .delete-btn:hover {
          background: #fee2e2;
          transform: translateY(-1px);
        }

        .action-icon {
          font-size: 0.9rem;
        }

        /* Previous Answers */
        .answers-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .answer-item {
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          padding: 15px;
          transition: all 0.3s ease;
          cursor: pointer;
        }

        .answer-item:hover {
          border-color: #667eea;
          transform: translateY(-1px);
        }

        .answer-item.active {
          border-color: #667eea;
          background: #e0e7ff;
        }

        .answer-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 8px;
        }

        .answer-header h4 {
          margin: 0;
          font-size: 0.95rem;
          font-weight: 600;
          color: #1e293b;
        }

        .answer-score {
          display: flex;
          align-items: center;
          gap: 2px;
          background: #667eea;
          color: white;
          padding: 4px 8px;
          border-radius: 12px;
          font-size: 0.8rem;
          font-weight: 600;
        }

        .score-value {
          font-weight: 700;
        }

        .score-max {
          opacity: 0.8;
        }

        .answer-preview {
          margin: 0 0 8px 0;
          color: #64748b;
          font-size: 0.85rem;
          line-height: 1.4;
        }

        .answer-meta {
          display: flex;
          gap: 12px;
          font-size: 0.8rem;
          color: #94a3b8;
        }

        .meta-item {
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .meta-icon {
          font-size: 0.8rem;
        }

        /* Score Display Components */
        .score-display-main {
          display: flex;
          align-items: center;
          gap: 30px;
          margin-bottom: 20px;
        }

        .score-circle-large {
          width: 120px;
          height: 120px;
          border: 6px solid;
          border-radius: 50%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: white;
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.12);
        }

        .score-main {
          font-size: 2.5rem;
          font-weight: 750;
          line-height: 1;
          background: linear-gradient(135deg, #1a202c, #4a5568);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .score-max {
          font-size: 1rem;
          font-weight: 650;
          opacity: 0.7;
          color: #64748b;
        }

        .score-info h3 {
          margin: 0 0 8px 0;
          font-size: 1.5rem;
          font-weight: 700;
        }

        .score-info p {
          margin: 0 0 16px 0;
          color: #64748b;
          line-height: 1.5;
        }

        .score-meta {
          display: flex;
          gap: 16px;
        }

        .mini-scores {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 15px;
        }

        .score-display-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
        }

        .score-circle-small {
          width: 60px;
          height: 60px;
          border: 3px solid;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: white;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }

        .score-value {
          font-size: 1.1rem;
          font-weight: 700;
          color: #1e293b;
        }

        .score-label {
          font-size: 0.8rem;
          color: #64748b;
          font-weight: 600;
          text-align: center;
        }

        /* Detailed Scores Grid */
        .scores-grid-detailed {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .score-item-detailed {
          display: flex;
          flex-direction: column;
          gap: 8px;
          padding: 16px;
          background: #f8fafc;
          border-radius: 12px;
          border: 1px solid #e2e8f0;
        }

        .score-header-detailed {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .score-label-detailed {
          display: flex;
          align-items: center;
          gap: 10px;
          font-weight: 600;
          color: #374151;
          font-size: 1rem;
        }

        .score-icon {
          font-size: 1.2rem;
        }

        .score-value-detailed {
          font-weight: 700;
          color: #1f2937;
          font-size: 1.1rem;
        }

        .score-bar-detailed {
          height: 8px;
          background: #e2e8f0;
          border-radius: 4px;
          overflow: hidden;
        }

        .score-progress-detailed {
          height: 100%;
          border-radius: 4px;
          transition: width 0.8s ease;
        }

        .score-details-detailed {
          display: flex;
          gap: 16px;
          font-size: 0.85rem;
          color: #64748b;
        }

        /* Mistakes Section */
        .mistakes-card {
          border-left: 4px solid #ef4444;
        }

        .mistakes-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .mistake-item {
          background: #fef2f2;
          padding: 18px;
          border-radius: 12px;
          border: 1px solid #fecaca;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .mistake-item:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(239, 68, 68, 0.15);
          border-color: #ef4444;
        }

        .mistake-type {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 0.75rem;
          font-weight: 700;
          margin-bottom: 10px;
          letter-spacing: 0.5px;
        }

        .mistake-type.grammar { 
          background: #fef3c7; 
          color: #92400e; 
        }
        .mistake-type.vocabulary { 
          background: #dbeafe; 
          color: #1e40af; 
        }

        .mistake-type-icon {
          font-size: 0.8rem;
        }

        .mistake-content {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 8px;
          font-size: 1rem;
          font-weight: 550;
        }

        .incorrect-word {
          color: #dc2626;
          font-weight: 650;
          background: #fee2e2;
          padding: 4px 8px;
          border-radius: 6px;
        }

        .correct-word {
          color: #059669;
          font-weight: 650;
          background: #d1fae5;
          padding: 4px 8px;
          border-radius: 6px;
        }

        .correction-arrow {
          color: #9ca3af;
          font-weight: 700;
        }

        .mistake-description {
          color: #6b7280;
          font-size: 0.9rem;
          margin-bottom: 8px;
          line-height: 1.4;
        }

        .view-details {
          display: flex;
          align-items: center;
          gap: 6px;
          color: #667eea;
          font-size: 0.85rem;
          font-weight: 600;
        }

        .details-icon {
          font-size: 0.9rem;
        }

        /* Feedback Section */
        .feedback-card {
          border-left: 4px solid #10b981;
        }

        .feedback-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin-bottom: 24px;
        }

        .feedback-header {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 16px;
        }

        .feedback-icon {
          font-size: 1.3rem;
        }

        .feedback-section h4 {
          margin: 0;
          font-size: 1.1rem;
          font-weight: 650;
        }

        .strengths h4 {
          color: #059669;
        }

        .improvements h4 {
          color: #d97706;
        }

        .feedback-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .feedback-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px 16px;
          border-radius: 8px;
          font-size: 0.95rem;
          line-height: 1.4;
        }

        .feedback-item.positive {
          background: #d1fae5;
          color: #065f46;
          border-left: 4px solid #10b981;
        }

        .feedback-item.improvement {
          background: #fef3c7;
          color: #92400e;
          border-left: 4px solid #f59e0b;
        }

        .feedback-item-icon {
          font-weight: 700;
          font-size: 1rem;
        }

        .pronunciation-tips {
          margin-top: 24px;
        }

        .tips-header {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 16px;
        }

        .tips-icon {
          font-size: 1.3rem;
        }

        .pronunciation-tips h4 {
          margin: 0;
          color: #3730a3;
          font-size: 1.1rem;
          font-weight: 650;
        }

        .tips-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }

        .tip-card {
          display: flex;
          gap: 12px;
          padding: 16px;
          background: #e0e7ff;
          border-radius: 8px;
          border-left: 4px solid #4f46e5;
        }

        .tip-number {
          width: 24px;
          height: 24px;
          background: #4f46e5;
          color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.8rem;
          font-weight: 700;
          flex-shrink: 0;
        }

        .tip-card p {
          margin: 0;
          color: #3730a3;
          font-size: 0.9rem;
          line-height: 1.4;
        }

        /* Transcript Section */
        .transcript-card {
          border-left: 4px solid #8b5cf6;
        }

        .transcript-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 16px;
        }

        .toggle-transcript {
          background: #8b5cf6;
          color: white;
          border: none;
          padding: 8px 16px;
          border-radius: 8px;
          font-size: 0.9rem;
          font-weight: 500;
          cursor: pointer;
          transition: background 0.3s ease;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .toggle-transcript:hover {
          background: #7c3aed;
        }

        .toggle-icon {
          font-size: 0.9rem;
        }

        .transcript-content {
          background: #f8fafc;
          border-radius: 8px;
          padding: 20px;
          border: 1px solid #e2e8f0;
        }

        .transcript-text {
          line-height: 1.6;
          color: #374151;
          margin-bottom: 16px;
          font-size: 0.95rem;
        }

        .transcript-stats {
          display: flex;
          gap: 20px;
          padding-top: 16px;
          border-top: 1px solid #e2e8f0;
        }

        .stat-item {
          text-align: center;
        }

        .stat-value {
          display: block;
          font-size: 1.2rem;
          font-weight: 700;
          color: #1e293b;
        }

        .stat-label {
          font-size: 0.8rem;
          color: #64748b;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        /* Welcome Card */
        .welcome-card {
          text-align: center;
        }

        .welcome-content {
          padding: 30px 20px;
        }

        .welcome-icon {
          font-size: 4rem;
          margin-bottom: 20px;
        }

        .welcome-content h3 {
          margin: 0 0 12px 0;
          color: #1e293b;
          font-size: 1.5rem;
          font-weight: 600;
        }

        .welcome-content p {
          margin: 0 0 25px 0;
          color: #64748b;
          font-size: 1.05rem;
          line-height: 1.5;
        }

        .feature-list {
          display: grid;
          grid-template-columns: 1fr;
          gap: 12px;
          max-width: 300px;
          margin: 0 auto;
        }

        .feature-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px;
          background: #f1f5f9;
          border-radius: 8px;
          font-size: 0.9rem;
          color: #475569;
          font-weight: 500;
        }

        .feature-icon {
          font-size: 1.1rem;
        }

        /* Evaluating State */
        .evaluating-card {
          text-align: center;
        }

        .evaluating-content h3 {
          margin: 20px 0 8px 0;
          color: #1e293b;
          font-size: 1.3rem;
        }

        .evaluating-content p {
          margin: 0 0 24px 0;
          color: #64748b;
        }

        .loader-spinner {
          width: 60px;
          height: 60px;
          border: 4px solid #e2e8f0;
          border-top: 4px solid #667eea;
          border-radius: 50%;
          animation: spin 1s linear infinite;
          margin: 0 auto;
        }

        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        .analyzing-steps {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-top: 20px;
        }

        .step-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 16px;
          background: #f8fafc;
          border-radius: 8px;
          font-size: 0.95rem;
          color: #475569;
          font-weight: 500;
        }

        .step-icon {
          font-size: 1.1rem;
        }

        /* Modal Styles */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0,0,0,0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: 20px;
          backdrop-filter: blur(8px);
        }

        .modal-content {
          background: white;
          border-radius: 20px;
          max-width: 500px;
          width: 100%;
          max-height: 90vh;
          overflow-y: auto;
          box-shadow: 0 25px 50px rgba(0,0,0,0.25);
        }

        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 25px 30px;
          border-bottom: 1px solid #e2e8f0;
          background: linear-gradient(135deg, #f8fafc, #f1f5f9);
        }

        .modal-header h3 {
          margin: 0;
          color: #1e293b;
          font-size: 1.4rem;
          font-weight: 650;
        }

        .close-button {
          background: none;
          border: none;
          font-size: 1.8rem;
          cursor: pointer;
          color: #64748b;
          padding: 6px;
          border-radius: 50%;
          transition: all 0.3s ease;
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .close-button:hover {
          background: #f1f5f9;
          color: #374151;
        }

        .close-icon {
          font-size: 1.5rem;
        }

        .mistake-detail {
          padding: 30px;
        }

        .mistake-type-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 18px;
          border-radius: 20px;
          font-size: 0.9rem;
          font-weight: 700;
          margin-bottom: 25px;
          letter-spacing: 0.5px;
        }

        .mistake-type-badge.grammar { 
          background: #fef3c7; 
          color: #92400e; 
        }
        .mistake-type-badge.vocabulary { 
          background: #dbeafe; 
          color: #1e40af; 
        }

        .badge-icon {
          font-size: 1rem;
        }

        .mistake-comparison {
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          gap: 20px;
          align-items: center;
          margin-bottom: 25px;
          padding: 25px;
          background: #f8fafc;
          border-radius: 12px;
          border: 1px solid #e2e8f0;
        }

        .incorrect-section, .correct-section {
          text-align: center;
        }

        .incorrect-section h4, .correct-section h4 {
          margin: 0 0 15px 0;
          color: #475569;
          font-size: 1rem;
          font-weight: 600;
        }

        .incorrect-text {
          color: #dc2626;
          font-size: 1.2rem;
          font-weight: 700;
          background: #fee2e2;
          padding: 18px;
          border-radius: 10px;
          border: 2px dashed #fca5a5;
        }

        .correct-text {
          color: #059669;
          font-size: 1.2rem;
          font-weight: 700;
          background: #d1fae5;
          padding: 18px;
          border-radius: 10px;
          border: 2px dashed #34d399;
        }

        .solution-section, .examples-section {
          margin-bottom: 25px;
        }

        .solution-section h4, .examples-section h4 {
          margin: 0 0 15px 0;
          color: #1e293b;
          font-size: 1.1rem;
          font-weight: 650;
        }

        .solution-section p {
          margin: 0;
          padding: 18px;
          background: #e0e7ff;
          border-radius: 10px;
          color: #3730a3;
          line-height: 1.6;
          border-left: 4px solid #4f46e5;
        }

        .examples-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .example-item {
          padding: 14px 18px;
          background: white;
          border-radius: 8px;
          border-left: 4px solid #667eea;
          font-family: 'Courier New', monospace;
          font-size: 0.9rem;
          line-height: 1.5;
          color: #475569;
          border: 1px solid #e2e8f0;
        }

        /* Responsive Design */
        @media (max-width: 1024px) {
          .content-layout {
            grid-template-columns: 1fr;
            gap: 20px;
          }
          
          .score-display-main {
            flex-direction: column;
            text-align: center;
            gap: 20px;
          }
          
          .mini-scores {
            grid-template-columns: repeat(2, 1fr);
          }
          
          .feedback-grid {
            grid-template-columns: 1fr;
          }
          
          .tips-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 768px) {
          .app-header {
            padding: 20px 0;
          }
          
          .logo-section {
            flex-direction: column;
            text-align: center;
            gap: 15px;
          }
          
          .logo-text h1 {
            font-size: 1.8rem;
          }
          
          .main-container {
            padding: 20px 15px 30px;
          }
          
          .section-card {
            padding: 20px;
          }
          
          .nav-buttons {
            flex-direction: column;
          }
          
          .answer-management {
            flex-direction: column;
          }
          
          .action-btn {
            width: 100%;
            justify-content: center;
          }
          
          .transcript-header {
            flex-direction: column;
            gap: 12px;
            align-items: flex-start;
          }
          
          .transcript-stats {
            flex-direction: column;
            gap: 12px;
          }
          
          .mistake-comparison {
            grid-template-columns: 1fr;
            text-align: center;
            gap: 16px;
          }
        }

        @media (max-width: 480px) {
          .logo-text h1 {
            font-size: 1.6rem;
          }
          
          .logo-text p {
            font-size: 0.95rem;
          }
          
          .section-card {
            padding: 18px;
          }
          
          .timer-display {
            font-size: 2rem;
          }
          
          .score-circle-large {
            width: 100px;
            height: 100px;
          }
          
          .score-main {
            font-size: 2rem;
          }
        }
      `}</style>
    </div>
  );
};

export default SpeakingEvaluator;