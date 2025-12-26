import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';

const VocabularyHelper = () => {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [currentWord, setCurrentWord] = useState(null);
  const [wordList, setWordList] = useState([]);
  const [practiceMode, setPracticeMode] = useState('flashcards');
  const [savedWords, setSavedWords] = useState(new Set());
  const [quizState, setQuizState] = useState({
    currentQuestion: 0,
    score: 0,
    showResult: false
  });
  const [isFlipped, setIsFlipped] = useState(false);

  // Professional IELTS Vocabulary Database
  const vocabularyData = [
    {
      word: "ubiquitous",
      pronunciation: {
        uk: "/juːˈbɪkwɪtəs/",
        us: "/juːˈbɪkwɪtəs/",
        phonetic: "yoo-BIK-wi-tuhs"
      },
      meaning: {
        simple: "Present everywhere",
        detailed: "Present, appearing, or found everywhere; being or seeming to be everywhere at the same time",
        ielts: "Essential for describing widespread phenomena in modern society, technology, and global trends"
      },
      synonyms: {
        simple: ["everywhere", "common", "widespread"],
        advanced: ["omnipresent", "pervasive", "universal"],
        academic: ["permeating", "all-pervasive", "global"]
      },
      antonyms: ["rare", "scarce", "uncommon", "limited"],
      examples: {
        a2: "Mobile phones are ubiquitous these days.",
        b2: "The ubiquitous presence of social media has transformed how we communicate.",
        c1: "Ubiquitous computing has revolutionized the way we interact with technology in our daily lives."
      },
      forms: {
        noun: "ubiquity",
        verb: "",
        adjective: "ubiquitous",
        adverb: "ubiquitously"
      },
      collocations: {
        common: ["ubiquitous presence", "ubiquitous technology", "become ubiquitous"],
        academic: ["ubiquitous computing", "ubiquitous phenomenon", "culturally ubiquitous"]
      },
      quiz: [
        {
          question: "Which context best demonstrates the meaning of 'ubiquitous'?",
          options: [
            "A rare species found only in one location",
            "A popular app used by millions worldwide",
            "A unique painting in a museum",
            "A secret document hidden away"
          ],
          correct: "A popular app used by millions worldwide"
        }
      ],
      level: "Advanced",
      category: "Academic",
      ieltsBand: "7.0+"
    },
    {
      word: "mitigate",
      pronunciation: {
        uk: "/ˈmɪtɪɡeɪt/",
        us: "/ˈmɪtɪɡeɪt/",
        phonetic: "MI-ti-gayt"
      },
      meaning: {
        simple: "Make less severe",
        detailed: "Make less severe, serious, or painful; to lessen the gravity of an offense or mistake",
        ielts: "Crucial for discussing solutions to problems, environmental issues, and risk management"
      },
      synonyms: {
        simple: ["reduce", "lessen", "ease"],
        advanced: ["alleviate", "ameliorate", "assuage"],
        academic: ["palliate", "moderate", "temper"]
      },
      antonyms: ["aggravate", "worsen", "intensify", "exacerbate"],
      examples: {
        a2: "We need to mitigate the effects of pollution.",
        b2: "The government implemented policies to mitigate the economic crisis.",
        c1: "Advanced warning systems help mitigate the impact of natural disasters on vulnerable communities."
      },
      forms: {
        noun: "mitigation",
        verb: "mitigate",
        adjective: "mitigating",
        adverb: ""
      },
      collocations: {
        common: ["mitigate risks", "mitigate effects", "mitigate damage"],
        academic: ["mitigate climate change", "mitigate consequences", "risk mitigation strategies"]
      },
      quiz: [
        {
          question: "What is the primary purpose of mitigation measures?",
          options: [
            "To completely eliminate problems",
            "To make problems less severe",
            "To ignore existing issues",
            "To create more challenges"
          ],
          correct: "To make problems less severe"
        }
      ],
      level: "Advanced",
      category: "Formal",
      ieltsBand: "7.0+"
    },
    {
      word: "consequently",
      pronunciation: {
        uk: "/ˈkɒnsɪkwəntli/",
        us: "/ˈkɑːnsɪkwentli/",
        phonetic: "KON-si-kwent-lee"
      },
      meaning: {
        simple: "As a result",
        detailed: "As a result or effect of something; therefore",
        ielts: "Essential linking word for showing cause-effect relationships in writing and speaking"
      },
      synonyms: {
        simple: ["therefore", "so", "thus"],
        advanced: ["accordingly", "hence", "ergo"],
        academic: ["consequentially", "subsequently", "thereupon"]
      },
      antonyms: ["however", "nevertheless", "nonetheless"],
      examples: {
        a2: "He didn't study, and consequently failed the exam.",
        b2: "The company invested heavily in research; consequently, they developed innovative products.",
        c1: "Urbanization has accelerated rapidly; consequently, infrastructure development has become a pressing concern for policymakers."
      },
      forms: {
        noun: "consequence",
        verb: "",
        adjective: "consequent",
        adverb: "consequently"
      },
      collocations: {
        common: ["and consequently", "consequently therefore"],
        academic: ["logically consequently", "empirically consequently", "theoretically consequently"]
      },
      quiz: [
        {
          question: "Which sentence correctly uses 'consequently'?",
          options: [
            "I like tea, consequently I drink coffee.",
            "It was raining, consequently we stayed home.",
            "She is happy, consequently she is sad.",
            "He runs fast, consequently he is slow."
          ],
          correct: "It was raining, consequently we stayed home."
        }
      ],
      level: "Intermediate",
      category: "Linking",
      ieltsBand: "6.0+"
    },
    {
      word: "comprehensive",
      pronunciation: {
        uk: "/ˌkɒmprɪˈhensɪv/",
        us: "/ˌkɑːmprɪˈhensɪv/",
        phonetic: "kom-pri-HEN-siv"
      },
      meaning: {
        simple: "Complete and thorough",
        detailed: "Complete and including everything that is necessary; wide in scope or content",
        ielts: "Important for describing research, studies, and analyses in academic contexts"
      },
      synonyms: {
        simple: ["complete", "thorough", "full"],
        advanced: ["exhaustive", "encyclopedic", "all-inclusive"],
        academic: ["comprehensive", "panoramic", "sweeping"]
      },
      antonyms: ["partial", "incomplete", "limited", "selective"],
      examples: {
        a2: "We need a comprehensive solution to this problem.",
        b2: "The report provides a comprehensive analysis of market trends.",
        c1: "The university offers a comprehensive curriculum that covers both theoretical and practical aspects of the discipline."
      },
      forms: {
        noun: "comprehensiveness",
        verb: "comprehend",
        adjective: "comprehensive",
        adverb: "comprehensively"
      },
      collocations: {
        common: ["comprehensive study", "comprehensive guide", "comprehensive coverage"],
        academic: ["comprehensive review", "comprehensive framework", "comprehensive assessment"]
      },
      quiz: [
        {
          question: "What does a comprehensive approach include?",
          options: [
            "Only the most important parts",
            "All necessary aspects and details",
            "A quick overview",
            "Selected elements only"
          ],
          correct: "All necessary aspects and details"
        }
      ],
      level: "Intermediate",
      category: "Academic",
      ieltsBand: "6.5+"
    }
  ];

  const quizQuestions = [
    {
      question: "What does 'ubiquitous' mean?",
      options: [
        "Present everywhere",
        "Very rare", 
        "Extremely difficult",
        "Beautiful"
      ],
      correct: 0,
      explanation: "'Ubiquitous' means present, appearing, or found everywhere."
    },
    {
      question: "Which word is a synonym for 'mitigate'?",
      options: [
        "Aggravate",
        "Alleviate",
        "Complicate",
        "Ignore"
      ],
      correct: 1,
      explanation: "'Alleviate' is a synonym for 'mitigate', both meaning to make less severe."
    },
    {
      question: "Choose the correct sentence using 'consequently':",
      options: [
        "I like tea, consequently I drink coffee.",
        "It was raining, consequently we stayed home.",
        "She is happy, consequently she is sad.",
        "He runs fast, consequently he is slow."
      ],
      correct: 1,
      explanation: "'Consequently' shows result - because it was raining, the result was staying home."
    }
  ];

  useEffect(() => {
    setWordList(vocabularyData);
    setCurrentWord(vocabularyData[0]);
  }, []);

  const searchWord = (term) => {
    if (!term.trim()) {
      setWordList(vocabularyData);
      return;
    }
    const filtered = vocabularyData.filter(word => 
      word.word.toLowerCase().includes(term.toLowerCase()) ||
      word.meaning.simple.toLowerCase().includes(term.toLowerCase()) ||
      word.synonyms.simple.some(syn => syn.toLowerCase().includes(term.toLowerCase())) ||
      word.synonyms.advanced.some(syn => syn.toLowerCase().includes(term.toLowerCase()))
    );
    setWordList(filtered);
    if (filtered.length > 0) setCurrentWord(filtered[0]);
  };

  const getRandomWord = () => {
    const randomIndex = Math.floor(Math.random() * wordList.length);
    setCurrentWord(wordList[randomIndex]);
    setIsFlipped(false);
  };

  const saveWord = (word) => {
    const newSavedWords = new Set(savedWords);
    if (newSavedWords.has(word.word)) {
      newSavedWords.delete(word.word);
    } else {
      newSavedWords.add(word.word);
    }
    setSavedWords(newSavedWords);
  };

  const startQuiz = () => {
    setQuizState({
      currentQuestion: 0,
      score: 0,
      showResult: false
    });
  };

  const handleAnswer = (selectedIndex) => {
    const currentQ = quizQuestions[quizState.currentQuestion];
    const isCorrect = selectedIndex === currentQ.correct;
    
    setQuizState(prev => ({
      ...prev,
      score: isCorrect ? prev.score + 1 : prev.score,
      showResult: true
    }));
  };

  const nextQuestion = () => {
    setQuizState(prev => ({
      ...prev,
      currentQuestion: prev.currentQuestion + 1,
      showResult: false
    }));
  };

  const getProgressStats = () => {
    const totalWords = vocabularyData.length;
    const learnedWords = savedWords.size;
    const progress = (learnedWords / totalWords) * 100;
    
    return { totalWords, learnedWords, progress };
  };

  const stats = getProgressStats();

  const WordCard = ({ word }) => (
    <div className="word-card">
      <div className="word-header">
        <div className="word-title">
          <h2>{word.word}</h2>
          <div className="word-meta">
            <span className="ielts-band">IELTS {word.ieltsBand}</span>
            <span className="word-level">{word.level}</span>
          </div>
        </div>
        <div className="pronunciation-section">
          <div className="pronunciation">
            <span className="pronunciation-label">UK:</span>
            <span className="phonetic">{word.pronunciation.uk}</span>
          </div>
          <div className="pronunciation">
            <span className="pronunciation-label">US:</span>
            <span className="phonetic">{word.pronunciation.us}</span>
          </div>
        </div>
      </div>

      <div className="meaning-section">
        <h4>📚 Meaning</h4>
        <div className="meaning-levels">
          <div className="meaning-item">
            <span className="meaning-label">Simple:</span>
            <p>{word.meaning.simple}</p>
          </div>
          <div className="meaning-item">
            <span className="meaning-label">Detailed:</span>
            <p>{word.meaning.detailed}</p>
          </div>
          <div className="meaning-item">
            <span className="meaning-label">IELTS Context:</span>
            <p className="ielts-context">{word.meaning.ielts}</p>
          </div>
        </div>
      </div>

      <div className="examples-section">
        <h4>💬 Examples</h4>
        <div className="example-levels">
          <div className="example-item">
            <span className="level-badge a2">A2</span>
            <p>"{word.examples.a2}"</p>
          </div>
          <div className="example-item">
            <span className="level-badge b2">B2</span>
            <p>"{word.examples.b2}"</p>
          </div>
          <div className="example-item">
            <span className="level-badge c1">C1</span>
            <p>"{word.examples.c1}"</p>
          </div>
        </div>
      </div>

      <div className="word-forms">
        <h4>📝 Word Forms</h4>
        <div className="forms-grid">
          {Object.entries(word.forms).map(([form, value]) => (
            value && (
              <div key={form} className="form-item">
                <span className="form-label">{form}:</span>
                <span className="form-value">{value}</span>
              </div>
            )
          ))}
        </div>
      </div>

      <div className="synonyms-antonyms">
        <div className="synonyms">
          <h4>🔄 Synonyms</h4>
          <div className="synonym-levels">
            <div className="synonym-group">
              <span className="level-label">Simple:</span>
              <div className="tags">
                {word.synonyms.simple.map((syn, idx) => (
                  <span key={idx} className="tag synonym simple">{syn}</span>
                ))}
              </div>
            </div>
            <div className="synonym-group">
              <span className="level-label">Advanced:</span>
              <div className="tags">
                {word.synonyms.advanced.map((syn, idx) => (
                  <span key={idx} className="tag synonym advanced">{syn}</span>
                ))}
              </div>
            </div>
            <div className="synonym-group">
              <span className="level-label">Academic:</span>
              <div className="tags">
                {word.synonyms.academic.map((syn, idx) => (
                  <span key={idx} className="tag synonym academic">{syn}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="antonyms">
          <h4>⚡ Antonyms</h4>
          <div className="tags">
            {word.antonyms.map((ant, idx) => (
              <span key={idx} className="tag antonym">{ant}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="collocations-section">
        <h4>🔗 Collocations</h4>
        <div className="collocation-types">
          <div className="collocation-group">
            <span className="collocation-label">Common:</span>
            <div className="tags">
              {word.collocations.common.map((coll, idx) => (
                <span key={idx} className="tag collocation common">{coll}</span>
              ))}
            </div>
          </div>
          <div className="collocation-group">
            <span className="collocation-label">Academic:</span>
            <div className="tags">
              {word.collocations.academic.map((coll, idx) => (
                <span key={idx} className="tag collocation academic">{coll}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="vocabulary-helper">
      {/* Header */}
      <div className="app-header">
        <div className="header-container">
          <div className="header-content">
            <div className="logo-section">
              <div className="logo-icon">📖</div>
              <div className="logo-text">
                <h1>AI Vocabulary Helper</h1>
                <p>Master IELTS vocabulary with professional tools and detailed analysis</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="main-container">
        <div className="vocabulary-content">
          {/* Search and Controls */}
          <div className="section-card">
            <div className="controls-section">
              <div className="search-container">
                <div className="search-box">
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => {
                      setSearchTerm(e.target.value);
                      searchWord(e.target.value);
                    }}
                    placeholder="Search words, meanings, or synonyms..."
                    className="search-input"
                  />
                  <button className="search-btn">
                    <span className="search-icon">🔍</span>
                  </button>
                </div>
              </div>

              <div className="practice-modes">
                <button 
                  className={`mode-btn ${practiceMode === 'flashcards' ? 'active' : ''}`}
                  onClick={() => setPracticeMode('flashcards')}
                >
                  <span className="mode-icon">🎴</span>
                  Flash Cards
                </button>
                <button 
                  className={`mode-btn ${practiceMode === 'quiz' ? 'active' : ''}`}
                  onClick={() => setPracticeMode('quiz')}
                >
                  <span className="mode-icon">❓</span>
                  Vocabulary Quiz
                </button>
                <button 
                  className={`mode-btn ${practiceMode === 'list' ? 'active' : ''}`}
                  onClick={() => setPracticeMode('list')}
                >
                  <span className="mode-icon">📋</span>
                  Word List
                </button>
                <button 
                  className={`mode-btn ${practiceMode === 'saved' ? 'active' : ''}`}
                  onClick={() => setPracticeMode('saved')}
                >
                  <span className="mode-icon">⭐</span>
                  Saved Words ({savedWords.size})
                </button>
              </div>
            </div>
          </div>

          {/* Progress Stats */}
          <div className="section-card">
            <div className="progress-section">
              <div className="progress-header">
                <h3>📊 Your Progress</h3>
                <div className="progress-stats">
                  <div className="stat-item">
                    <div className="stat-value">{stats.totalWords}</div>
                    <div className="stat-label">Total Words</div>
                  </div>
                  <div className="stat-item">
                    <div className="stat-value">{stats.learnedWords}</div>
                    <div className="stat-label">Learned</div>
                  </div>
                  <div className="stat-item">
                    <div className="stat-value">{Math.round(stats.progress)}%</div>
                    <div className="stat-label">Progress</div>
                  </div>
                </div>
              </div>
              <div className="progress-bar-container">
                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{width: `${stats.progress}%`}}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          {/* Flash Cards */}
          {practiceMode === 'flashcards' && currentWord && (
            <div className="section-card">
              <div className="flashcard-section">
                <div className={`flashcard ${isFlipped ? 'flipped' : ''}`}>
                  <div className="flashcard-inner">
                    <div className="flashcard-front">
                      <div className="flashcard-header">
                        <div className="word-main">
                          <h2>{currentWord.word}</h2>
                          <div className="word-info">
                            <span className="part-of-speech">{currentWord.forms.adjective || currentWord.forms.noun || currentWord.forms.verb}</span>
                            <span className="word-level-tag">{currentWord.level}</span>
                          </div>
                        </div>
                        <div className="pronunciation-main">
                          <div className="pronunciation-item">
                            <span className="pronunciation-type">UK</span>
                            <span className="phonetic">{currentWord.pronunciation.uk}</span>
                          </div>
                          <div className="pronunciation-item">
                            <span className="pronunciation-type">US</span>
                            <span className="phonetic">{currentWord.pronunciation.us}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flashcard-preview">
                        <p className="meaning-preview">{currentWord.meaning.simple}</p>
                        <div className="preview-tags">
                          <span className="preview-tag ielts">IELTS {currentWord.ieltsBand}</span>
                          <span className="preview-tag category">{currentWord.category}</span>
                        </div>
                      </div>

                      <button 
                        className="flip-btn"
                        onClick={() => setIsFlipped(true)}
                      >
                        <span className="flip-icon">🔄</span>
                        Show Detailed Analysis
                      </button>
                    </div>
                    
                    <div className="flashcard-back">
                      <WordCard word={currentWord} />
                      
                      <div className="flashcard-actions">
                        <button 
                          className={`save-btn ${savedWords.has(currentWord.word) ? 'saved' : ''}`}
                          onClick={() => saveWord(currentWord)}
                        >
                          <span className="save-icon">
                            {savedWords.has(currentWord.word) ? '⭐' : '💾'}
                          </span>
                          {savedWords.has(currentWord.word) ? 'Saved' : 'Save Word'}
                        </button>
                        <button className="flip-back-btn" onClick={() => setIsFlipped(false)}>
                          <span className="flip-icon">↩️</span>
                          Back to Front
                        </button>
                        <button className="next-btn" onClick={getRandomWord}>
                          <span className="next-icon">➡️</span>
                          Next Word
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Word List */}
          {practiceMode === 'list' && (
            <div className="section-card">
              <div className="word-list-section">
                <h3>📋 Vocabulary List ({wordList.length} words)</h3>
                <div className="word-list">
                  {wordList.map((word, index) => (
                    <div key={index} className="word-list-item">
                      <div className="word-list-main">
                        <div className="word-list-header">
                          <h4>{word.word}</h4>
                          <div className="word-list-meta">
                            <span className="phonetic-small">{word.pronunciation.uk}</span>
                            <span className="level-tag">{word.level}</span>
                            <span className="ielts-tag">IELTS {word.ieltsBand}</span>
                          </div>
                        </div>
                        <p className="meaning-small">{word.meaning.simple}</p>
                        <div className="word-list-example">
                          <p>"{word.examples.a2}"</p>
                        </div>
                      </div>
                      <div className="word-list-actions">
                        <button 
                          className={`save-btn-small ${savedWords.has(word.word) ? 'saved' : ''}`}
                          onClick={() => saveWord(word)}
                        >
                          {savedWords.has(word.word) ? '⭐' : '💾'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Saved Words */}
          {practiceMode === 'saved' && (
            <div className="section-card">
              <div className="saved-words-section">
                <div className="saved-header">
                  <h3>⭐ Your Saved Words ({savedWords.size})</h3>
                  {savedWords.size > 0 && (
                    <div className="saved-stats">
                      <span className="saved-progress">
                        {Math.round((savedWords.size / vocabularyData.length) * 100)}% of total words
                      </span>
                    </div>
                  )}
                </div>
                
                {savedWords.size === 0 ? (
                  <div className="empty-state">
                    <div className="empty-icon">📚</div>
                    <p>No words saved yet. Click the save button on any word to add it here.</p>
                  </div>
                ) : (
                  <div className="word-list">
                    {vocabularyData
                      .filter(word => savedWords.has(word.word))
                      .map((word, index) => (
                        <div key={index} className="word-list-item saved">
                          <div className="word-list-main">
                            <div className="word-list-header">
                              <h4>{word.word}</h4>
                              <div className="word-list-meta">
                                <span className="phonetic-small">{word.pronunciation.uk}</span>
                                <span className="level-tag">{word.level}</span>
                                <span className="ielts-tag">IELTS {word.ieltsBand}</span>
                              </div>
                            </div>
                            <p className="meaning-small">{word.meaning.simple}</p>
                            <div className="word-list-example">
                              <p>"{word.examples.a2}"</p>
                            </div>
                          </div>
                          <div className="word-list-actions">
                            <button 
                              className="save-btn-small saved"
                              onClick={() => saveWord(word)}
                            >
                              ⭐
                            </button>
                          </div>
                        </div>
                      ))
                    }
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Vocabulary Quiz */}
          {practiceMode === 'quiz' && (
            <div className="section-card">
              <div className="quiz-section">
                {!quizState.showResult && quizState.currentQuestion < quizQuestions.length ? (
                  <div className="quiz-card">
                    <div className="quiz-header">
                      <h3>Vocabulary Quiz</h3>
                      <div className="quiz-progress">
                        <span>Question {quizState.currentQuestion + 1} of {quizQuestions.length}</span>
                        <div className="quiz-progress-bar">
                          <div 
                            className="quiz-progress-fill"
                            style={{width: `${((quizState.currentQuestion + 1) / quizQuestions.length) * 100}%`}}
                          ></div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="quiz-question">
                      <p>{quizQuestions[quizState.currentQuestion].question}</p>
                    </div>
                    
                    <div className="quiz-options">
                      {quizQuestions[quizState.currentQuestion].options.map((option, index) => (
                        <button
                          key={index}
                          className="quiz-option"
                          onClick={() => handleAnswer(index)}
                        >
                          <span className="option-letter">
                            {String.fromCharCode(65 + index)}
                          </span>
                          <span className="option-text">{option}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                ) : quizState.showResult ? (
                  <div className="quiz-result">
                    <div className="result-header">
                      <h3>{
                        quizState.currentQuestion < quizQuestions.length ? 
                        'Answer Result' : 
                        'Quiz Completed!'
                      }</h3>
                    </div>
                    
                    {quizState.currentQuestion < quizQuestions.length ? (
                      <>
                        <div className={`result-message ${
                          quizState.score > quizState.currentQuestion ? 'correct' : 'incorrect'
                        }`}>
                          <div className="result-icon">
                            {quizState.score > quizState.currentQuestion ? '✅' : '❌'}
                          </div>
                          <div className="result-text">
                            {quizState.score > quizState.currentQuestion ? 'Correct!' : 'Incorrect'}
                          </div>
                        </div>
                        <div className="explanation">
                          <p>{quizQuestions[quizState.currentQuestion].explanation}</p>
                        </div>
                        <button className="next-question-btn" onClick={nextQuestion}>
                          {quizState.currentQuestion + 1 < quizQuestions.length ? 'Next Question' : 'See Final Results'}
                        </button>
                      </>
                    ) : (
                      <>
                        <div className="final-score">
                          <div className="score-circle">
                            <span className="score-value">{quizState.score}</span>
                            <span className="score-total">/{quizQuestions.length}</span>
                          </div>
                          <h2>{
                            quizState.score >= quizQuestions.length * 0.8 ? 'Excellent! 🎉' :
                            quizState.score >= quizQuestions.length * 0.6 ? 'Good Job! 👍' :
                            'Keep Practicing! 💪'
                          }</h2>
                          <p>{
                            quizState.score >= quizQuestions.length * 0.8 ? 'You have excellent vocabulary knowledge!' :
                            quizState.score >= quizQuestions.length * 0.6 ? 'You have good vocabulary understanding!' :
                            'Regular practice will help improve your vocabulary skills.'
                          }</p>
                        </div>
                        <button className="restart-quiz-btn" onClick={startQuiz}>
                          <span className="restart-icon">🔄</span>
                          Restart Quiz
                        </button>
                      </>
                    )}
                  </div>
                ) : (
                  <div className="quiz-start">
                    <div className="quiz-welcome">
                      <h3>Vocabulary Quiz</h3>
                      <p>Test your knowledge of IELTS vocabulary with this comprehensive quiz.</p>
                      <div className="quiz-info">
                        <div className="info-item">
                          <span className="info-icon">📝</span>
                          <span>{quizQuestions.length} questions</span>
                        </div>
                        <div className="info-item">
                          <span className="info-icon">⏱️</span>
                          <span>5-10 minutes</span>
                        </div>
                        <div className="info-item">
                          <span className="info-icon">🎯</span>
                          <span>IELTS focused</span>
                        </div>
                      </div>
                    </div>
                    <button className="start-quiz-btn" onClick={startQuiz}>
                      <span className="start-icon">🚀</span>
                      Start Quiz
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Study Tips */}
          <div className="section-card">
            <div className="study-tips">
              <div className="tips-header">
                <h4>💡 IELTS Vocabulary Study Tips</h4>
              </div>
              <div className="tips-grid">
                <div className="tip-card">
                  <div className="tip-icon">🎯</div>
                  <div className="tip-content">
                    <h5>Learn in Context</h5>
                    <p>Study words with examples and collocations to understand proper usage</p>
                  </div>
                </div>
                <div className="tip-card">
                  <div className="tip-icon">🔄</div>
                  <div className="tip-content">
                    <h5>Use Spaced Repetition</h5>
                    <p>Review words at increasing intervals for better retention</p>
                  </div>
                </div>
                <div className="tip-card">
                  <div className="tip-icon">📅</div>
                  <div className="tip-content">
                    <h5>Practice Daily</h5>
                    <p>Learn 5-10 new words every day for consistent progress</p>
                  </div>
                </div>
                <div className="tip-card">
                  <div className="tip-icon">💬</div>
                  <div className="tip-content">
                    <h5>Active Usage</h5>
                    <p>Use new words in your writing and speaking practice</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .vocabulary-helper {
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
          max-width: 1200px;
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
          max-width: 1200px;
          margin: 0 auto;
          padding: 25px 20px 40px;
        }

        .vocabulary-content {
          display: flex;
          flex-direction: column;
          gap: 25px;
        }

        /* Section Cards */
        .section-card {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          padding: 28px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
          transition: all 0.3s ease;
        }

        .section-card:hover {
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.08);
          transform: translateY(-2px);
        }

        /* Controls Section */
        .controls-section {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .search-container {
          display: flex;
          justify-content: center;
        }

        .search-box {
          display: flex;
          align-items: center;
          background: white;
          border: 2px solid #e2e8f0;
          border-radius: 12px;
          padding: 8px;
          width: 100%;
          max-width: 500px;
          transition: border-color 0.3s ease;
        }

        .search-box:focus-within {
          border-color: #667eea;
        }

        .search-input {
          flex: 1;
          border: none;
          padding: 12px 16px;
          font-size: 1rem;
          outline: none;
          background: transparent;
        }

        .search-btn {
          background: #667eea;
          border: none;
          padding: 12px 16px;
          border-radius: 8px;
          cursor: pointer;
          transition: background 0.3s ease;
        }

        .search-btn:hover {
          background: #5a67d8;
        }

        .search-icon {
          font-size: 1.1rem;
          color: white;
        }

        .practice-modes {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 12px;
        }

        .mode-btn {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 14px 20px;
          border: 2px solid #e2e8f0;
          border-radius: 12px;
          background: white;
          color: #374151;
          font-size: 0.95rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .mode-btn:hover {
          border-color: #667eea;
          color: #667eea;
          transform: translateY(-2px);
        }

        .mode-btn.active {
          background: #667eea;
          border-color: #667eea;
          color: white;
        }

        .mode-icon {
          font-size: 1.2rem;
        }

        /* Progress Section */
        .progress-section {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .progress-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .progress-header h3 {
          margin: 0;
          color: #1e293b;
          font-size: 1.3rem;
          font-weight: 600;
        }

        .progress-stats {
          display: flex;
          gap: 30px;
        }

        .stat-item {
          text-align: center;
        }

        .stat-value {
          display: block;
          font-size: 2rem;
          font-weight: 700;
          color: #667eea;
          line-height: 1;
        }

        .stat-label {
          font-size: 0.9rem;
          color: #64748b;
          font-weight: 500;
          margin-top: 4px;
        }

        .progress-bar-container {
          width: 100%;
        }

        .progress-bar {
          height: 8px;
          background: #e2e8f0;
          border-radius: 4px;
          overflow: hidden;
        }

        .progress-fill {
          height: 100%;
          background: linear-gradient(135deg, #667eea, #764ba2);
          border-radius: 4px;
          transition: width 0.5s ease;
        }

        /* Flashcard Styles */
        .flashcard-section {
          display: flex;
          justify-content: center;
        }

        .flashcard {
          width: 100%;
          max-width: 800px;
          height: 600px;
          perspective: 1000px;
        }

        .flashcard.flipped .flashcard-inner {
          transform: rotateY(180deg);
        }

        .flashcard-inner {
          position: relative;
          width: 100%;
          height: 100%;
          text-align: center;
          transition: transform 0.6s;
          transform-style: preserve-3d;
        }

        .flashcard-front,
        .flashcard-back {
          position: absolute;
          width: 100%;
          height: 100%;
          -webkit-backface-visibility: hidden;
          backface-visibility: hidden;
          border-radius: 16px;
          padding: 30px;
          display: flex;
          flex-direction: column;
        }

        .flashcard-front {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          justify-content: space-between;
        }

        .flashcard-back {
          background: white;
          color: #1e293b;
          transform: rotateY(180deg);
          overflow-y: auto;
        }

        .flashcard-header {
          text-align: center;
        }

        .word-main h2 {
          font-size: 3rem;
          font-weight: 700;
          margin: 0 0 10px 0;
          text-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }

        .word-info {
          display: flex;
          justify-content: center;
          gap: 10px;
          margin-bottom: 20px;
        }

        .part-of-speech {
          background: rgba(255,255,255,0.2);
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 0.9rem;
          font-weight: 500;
        }

        .word-level-tag {
          background: rgba(255,255,255,0.2);
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 0.9rem;
          font-weight: 500;
        }

        .pronunciation-main {
          display: flex;
          justify-content: center;
          gap: 30px;
          margin-bottom: 30px;
        }

        .pronunciation-item {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }

        .pronunciation-type {
          font-size: 0.8rem;
          opacity: 0.8;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .phonetic {
          font-size: 1.1rem;
          font-weight: 600;
          font-family: 'Courier New', monospace;
        }

        .flashcard-preview {
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          gap: 20px;
        }

        .meaning-preview {
          font-size: 1.4rem;
          font-weight: 500;
          margin: 0;
          opacity: 0.9;
        }

        .preview-tags {
          display: flex;
          gap: 10px;
        }

        .preview-tag {
          padding: 8px 16px;
          border-radius: 20px;
          font-size: 0.85rem;
          font-weight: 600;
          background: rgba(255,255,255,0.2);
        }

        .flip-btn {
          background: rgba(255,255,255,0.2);
          border: 2px solid rgba(255,255,255,0.3);
          color: white;
          padding: 14px 28px;
          border-radius: 12px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 10px;
          justify-content: center;
          margin-top: auto;
        }

        .flip-btn:hover {
          background: rgba(255,255,255,0.3);
          transform: translateY(-2px);
        }

        .flip-icon {
          font-size: 1.1rem;
        }

        /* Word Card Styles */
        .word-card {
          display: flex;
          flex-direction: column;
          gap: 25px;
        }

        .word-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          border-bottom: 2px solid #e2e8f0;
          padding-bottom: 20px;
        }

        .word-title h2 {
          margin: 0 0 10px 0;
          font-size: 2.5rem;
          font-weight: 700;
          color: #1e293b;
        }

        .word-meta {
          display: flex;
          gap: 10px;
        }

        .ielts-band {
          background: #10b981;
          color: white;
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 0.8rem;
          font-weight: 600;
        }

        .word-level {
          background: #f59e0b;
          color: white;
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 0.8rem;
          font-weight: 600;
        }

        .pronunciation-section {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .pronunciation {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .pronunciation-label {
          font-size: 0.9rem;
          color: #64748b;
          font-weight: 500;
        }

        /* Meaning Section */
        .meaning-section h4,
        .examples-section h4,
        .word-forms h4,
        .synonyms-antonyms h4,
        .collocations-section h4 {
          margin: 0 0 15px 0;
          color: #1e293b;
          font-size: 1.2rem;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .meaning-levels {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .meaning-item {
          display: flex;
          gap: 15px;
          align-items: flex-start;
        }

        .meaning-label {
          background: #667eea;
          color: white;
          padding: 6px 12px;
          border-radius: 8px;
          font-size: 0.8rem;
          font-weight: 600;
          min-width: 80px;
          text-align: center;
        }

        .meaning-item p {
          margin: 0;
          flex: 1;
          line-height: 1.6;
          color: #374151;
        }

        .ielts-context {
          background: #f0f9ff;
          padding: 15px;
          border-radius: 8px;
          border-left: 4px solid #0ea5e9;
        }

        /* Examples Section */
        .example-levels {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .example-item {
          display: flex;
          gap: 15px;
          align-items: flex-start;
          padding: 15px;
          background: #f8fafc;
          border-radius: 8px;
          border-left: 4px solid #10b981;
        }

        .level-badge {
          padding: 4px 8px;
          border-radius: 6px;
          font-size: 0.7rem;
          font-weight: 700;
          color: white;
          min-width: 30px;
          text-align: center;
        }

        .level-badge.a2 { background: #10b981; }
        .level-badge.b2 { background: #f59e0b; }
        .level-badge.c1 { background: #ef4444; }

        .example-item p {
          margin: 0;
          flex: 1;
          line-height: 1.6;
          font-style: italic;
          color: #374151;
        }

        /* Word Forms */
        .forms-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 12px;
        }

        .form-item {
          display: flex;
          flex-direction: column;
          gap: 5px;
          padding: 12px;
          background: #f8fafc;
          border-radius: 8px;
          text-align: center;
        }

        .form-label {
          font-size: 0.8rem;
          color: #64748b;
          font-weight: 600;
          text-transform: capitalize;
        }

        .form-value {
          font-size: 1rem;
          color: #1e293b;
          font-weight: 600;
        }

        /* Synonyms & Antonyms */
        .synonyms-antonyms {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 30px;
        }

        .synonym-levels {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .synonym-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .level-label {
          font-size: 0.9rem;
          color: #64748b;
          font-weight: 600;
        }

        .tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .tag {
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 0.8rem;
          font-weight: 500;
        }

        .tag.synonym.simple { background: #d1fae5; color: #065f46; }
        .tag.synonym.advanced { background: #dbeafe; color: #1e40af; }
        .tag.synonym.academic { background: #f3e8ff; color: #7c3aed; }
        .tag.antonym { background: #fecaca; color: #dc2626; }
        .tag.collocation.common { background: #fef3c7; color: #92400e; }
        .tag.collocation.academic { background: #c7d2fe; color: #3730a3; }

        /* Collocations */
        .collocation-types {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .collocation-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .collocation-label {
          font-size: 0.9rem;
          color: #64748b;
          font-weight: 600;
        }

        /* Flashcard Actions */
        .flashcard-actions {
          display: flex;
          gap: 12px;
          margin-top: auto;
          padding-top: 20px;
          border-top: 1px solid #e2e8f0;
        }

        .save-btn, .flip-back-btn, .next-btn {
          flex: 1;
          padding: 12px 20px;
          border: none;
          border-radius: 8px;
          font-size: 0.9rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 8px;
          justify-content: center;
        }

        .save-btn {
          background: #f1f5f9;
          color: #374151;
        }

        .save-btn.saved {
          background: #fef3c7;
          color: #92400e;
        }

        .save-btn:hover {
          background: #e2e8f0;
        }

        .save-btn.saved:hover {
          background: #fde68a;
        }

        .flip-back-btn {
          background: #e2e8f0;
          color: #374151;
        }

        .flip-back-btn:hover {
          background: #d1d5db;
        }

        .next-btn {
          background: #667eea;
          color: white;
        }

        .next-btn:hover {
          background: #5a67d8;
        }

        /* Word List Styles */
        .word-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .word-list-item {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          padding: 20px;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          transition: all 0.3s ease;
        }

        .word-list-item:hover {
          border-color: #667eea;
          transform: translateY(-2px);
        }

        .word-list-item.saved {
          background: #fef3c7;
          border-color: #f59e0b;
        }

        .word-list-main {
          flex: 1;
        }

        .word-list-header {
          display: flex;
          align-items: center;
          gap: 15px;
          margin-bottom: 8px;
        }

        .word-list-header h4 {
          margin: 0;
          font-size: 1.3rem;
          font-weight: 600;
          color: #1e293b;
        }

        .word-list-meta {
          display: flex;
          gap: 8px;
          align-items: center;
        }

        .phonetic-small {
          font-size: 0.8rem;
          color: #64748b;
          font-family: 'Courier New', monospace;
        }

        .level-tag, .ielts-tag {
          padding: 2px 8px;
          border-radius: 12px;
          font-size: 0.7rem;
          font-weight: 600;
        }

        .level-tag {
          background: #dbeafe;
          color: #1e40af;
        }

        .ielts-tag {
          background: #d1fae5;
          color: #065f46;
        }

        .meaning-small {
          margin: 0 0 8px 0;
          color: #374151;
          line-height: 1.5;
        }

        .word-list-example p {
          margin: 0;
          color: #64748b;
          font-style: italic;
          font-size: 0.9rem;
        }

        .word-list-actions {
          display: flex;
          align-items: flex-start;
        }

        .save-btn-small {
          background: none;
          border: none;
          font-size: 1.2rem;
          cursor: pointer;
          padding: 8px;
          border-radius: 8px;
          transition: all 0.3s ease;
        }

        .save-btn-small:hover {
          background: #f1f5f9;
        }

        .save-btn-small.saved {
          color: #f59e0b;
        }

        /* Saved Words Section */
        .saved-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }

        .saved-header h3 {
          margin: 0;
          color: #1e293b;
          font-size: 1.4rem;
          font-weight: 600;
        }

        .saved-stats {
          color: #64748b;
          font-size: 0.9rem;
        }

        .empty-state {
          text-align: center;
          padding: 60px 40px;
          color: #6b7280;
          background: #f9fafb;
          border-radius: 12px;
        }

        .empty-icon {
          font-size: 3rem;
          margin-bottom: 20px;
          opacity: 0.5;
        }

        .empty-state p {
          margin: 0;
          font-size: 1.1rem;
        }

        /* Quiz Styles */
        .quiz-card {
          display: flex;
          flex-direction: column;
          gap: 25px;
        }

        .quiz-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 2px solid #e2e8f0;
          padding-bottom: 20px;
        }

        .quiz-header h3 {
          margin: 0;
          color: #1e293b;
          font-size: 1.4rem;
          font-weight: 600;
        }

        .quiz-progress {
          display: flex;
          flex-direction: column;
          gap: 8px;
          align-items: flex-end;
        }

        .quiz-progress-bar {
          width: 150px;
          height: 6px;
          background: #e2e8f0;
          border-radius: 3px;
          overflow: hidden;
        }

        .quiz-progress-fill {
          height: 100%;
          background: linear-gradient(135deg, #667eea, #764ba2);
          border-radius: 3px;
          transition: width 0.3s ease;
        }

        .quiz-question {
          background: #f8fafc;
          padding: 25px;
          border-radius: 12px;
          border-left: 4px solid #667eea;
        }

        .quiz-question p {
          margin: 0;
          font-size: 1.2rem;
          font-weight: 600;
          color: #1e293b;
          line-height: 1.5;
        }

        .quiz-options {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .quiz-option {
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 18px 20px;
          border: 2px solid #e2e8f0;
          border-radius: 12px;
          background: white;
          color: #374151;
          font-size: 1rem;
          cursor: pointer;
          transition: all 0.3s ease;
          text-align: left;
        }

        .quiz-option:hover {
          border-color: #667eea;
          background: #f0f9ff;
          transform: translateY(-2px);
        }

        .option-letter {
          width: 32px;
          height: 32px;
          background: #667eea;
          color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 0.9rem;
          flex-shrink: 0;
        }

        .option-text {
          flex: 1;
        }

        /* Quiz Results */
        .quiz-result {
          display: flex;
          flex-direction: column;
          gap: 25px;
          text-align: center;
        }

        .result-header h3 {
          margin: 0;
          color: #1e293b;
          font-size: 1.5rem;
          font-weight: 600;
        }

        .result-message {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 15px;
          padding: 20px;
          border-radius: 12px;
          font-size: 1.3rem;
          font-weight: 700;
        }

        .result-message.correct {
          background: #d1fae5;
          color: #065f46;
        }

        .result-message.incorrect {
          background: #fecaca;
          color: #dc2626;
        }

        .result-icon {
          font-size: 1.5rem;
        }

        .explanation {
          background: #f8fafc;
          padding: 20px;
          border-radius: 12px;
          border-left: 4px solid #f59e0b;
        }

        .explanation p {
          margin: 0;
          color: #374151;
          line-height: 1.6;
        }

        .next-question-btn,
        .restart-quiz-btn {
          background: #667eea;
          color: white;
          border: none;
          padding: 15px 30px;
          border-radius: 12px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 10px;
          justify-content: center;
        }

        .next-question-btn:hover,
        .restart-quiz-btn:hover {
          background: #5a67d8;
          transform: translateY(-2px);
        }

        .final-score {
          display: flex;
          flex-direction: column;
          gap: 15px;
          align-items: center;
        }

        .score-circle {
          display: flex;
          align-items: baseline;
          gap: 5px;
        }

        .score-value {
          font-size: 3rem;
          font-weight: 700;
          color: #667eea;
        }

        .score-total {
          font-size: 1.5rem;
          color: #64748b;
        }

        .final-score h2 {
          margin: 0;
          color: #1e293b;
          font-size: 1.5rem;
        }

        .final-score p {
          margin: 0;
          color: #64748b;
          font-size: 1.1rem;
        }

        /* Quiz Start */
        .quiz-start {
          display: flex;
          flex-direction: column;
          gap: 25px;
          text-align: center;
        }

        .quiz-welcome h3 {
          margin: 0 0 15px 0;
          color: #1e293b;
          font-size: 1.5rem;
          font-weight: 600;
        }

        .quiz-welcome p {
          margin: 0 0 25px 0;
          color: #64748b;
          font-size: 1.1rem;
          line-height: 1.6;
        }

        .quiz-info {
          display: flex;
          justify-content: center;
          gap: 30px;
        }

        .info-item {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #64748b;
          font-size: 0.9rem;
          font-weight: 500;
        }

        .info-icon {
          font-size: 1.1rem;
        }

        .start-quiz-btn {
          background: linear-gradient(135deg, #667eea, #764ba2);
          color: white;
          border: none;
          padding: 18px 40px;
          border-radius: 12px;
          font-size: 1.1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 12px;
          justify-content: center;
          margin: 0 auto;
        }

        .start-quiz-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(102, 126, 234, 0.3);
        }

        .start-icon {
          font-size: 1.2rem;
        }

        /* Study Tips */
        .tips-header h4 {
          margin: 0 0 25px 0;
          color: #1e293b;
          font-size: 1.3rem;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .tips-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 20px;
        }

        .tip-card {
          display: flex;
          gap: 15px;
          padding: 20px;
          background: #f8fafc;
          border-radius: 12px;
          border-left: 4px solid #667eea;
          transition: all 0.3s ease;
        }

        .tip-card:hover {
          background: #f0f9ff;
          transform: translateY(-2px);
        }

        .tip-icon {
          font-size: 1.5rem;
          flex-shrink: 0;
        }

        .tip-content h5 {
          margin: 0 0 8px 0;
          color: #1e293b;
          font-size: 1.1rem;
          font-weight: 600;
        }

        .tip-content p {
          margin: 0;
          color: #64748b;
          line-height: 1.5;
          font-size: 0.9rem;
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          .main-container {
            padding: 20px 15px 30px;
          }
          
          .section-card {
            padding: 20px;
          }
          
          .practice-modes {
            grid-template-columns: 1fr;
          }
          
          .progress-stats {
            gap: 20px;
          }
          
          .stat-value {
            font-size: 1.5rem;
          }
          
          .flashcard {
            height: 500px;
          }
          
          .word-main h2 {
            font-size: 2.5rem;
          }
          
          .synonyms-antonyms {
            grid-template-columns: 1fr;
          }
          
          .quiz-header {
            flex-direction: column;
            gap: 15px;
            align-items: flex-start;
          }
          
          .quiz-info {
            flex-direction: column;
            gap: 15px;
          }
          
          .flashcard-actions {
            flex-direction: column;
          }
        }

        @media (max-width: 480px) {
          .logo-text h1 {
            font-size: 1.8rem;
          }
          
          .logo-text p {
            font-size: 1rem;
          }
          
          .section-card {
            padding: 18px;
          }
          
          .word-main h2 {
            font-size: 2rem;
          }
          
          .pronunciation-main {
            flex-direction: column;
            gap: 15px;
          }
        }
      `}</style>
    </div>
  );
};

export default VocabularyHelper;


