import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';

const WritingEvaluator = () => {
  const { user } = useAuth();
  const [essay, setEssay] = useState('');
  const [taskType, setTaskType] = useState('task2');
  const [evaluation, setEvaluation] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showMistakes, setShowMistakes] = useState(false);
  const [selectedMistake, setSelectedMistake] = useState(null);

  const getMistakeExamples = (correction, type) => {
    const examples = {
      grammar: {
        "I": [
          "Incorrect: i think this is important",
          "Correct: I think this is important"
        ],
        "their/there/they're": [
          "Incorrect: Their going to the store",
          "Correct: They're going to the store",
          "Incorrect: There house is beautiful", 
          "Correct: Their house is beautiful"
        ],
        "your/you're": [
          "Incorrect: Your going to love this",
          "Correct: You're going to love this",
          "Incorrect: Is this you're book?",
          "Correct: Is this your book?"
        ]
      },
      spelling: {
        "receive": [
          "Incorrect: I will recieve the package",
          "Correct: I will receive the package"
        ],
        "definitely": [
          "Incorrect: I will definately come",
          "Correct: I will definitely come"
        ]
      },
      vocabulary: {
        "excellent": [
          "Basic: This is very good",
          "Advanced: This is excellent"
        ],
        "numerous": [
          "Basic: There are a lot of reasons",
          "Advanced: There are numerous reasons"
        ]
      }
    };

    return examples[type]?.[correction] || ["No examples available"];
  };

  const analyzeEssay = (text) => {
    const words = text.split(/\s+/).filter(word => word.length > 0);
    const wordCount = words.length;
    
    // Enhanced mistake detection with detailed analysis
    const commonMistakes = {
      grammar: [
        { 
          pattern: /\b(i)\b/g, 
          correction: 'I', 
          description: 'Capitalize personal pronoun "I"',
          solution: 'Always capitalize the pronoun "I" when referring to yourself',
          examples: ["Incorrect: i think this is important", "Correct: I think this is important"]
        },
        { 
          pattern: /\b(their|there|they're)\b/gi, 
          correction: 'their/there/they\'re', 
          description: 'Their/There/They\'re confusion',
          solution: 'Their (possession), There (location), They\'re (they are)',
          examples: [
            "Incorrect: Their going to the store → Correct: They're going to the store",
            "Incorrect: There house is beautiful → Correct: Their house is beautiful",
            "Incorrect: They're over their → Correct: They're over there"
          ]
        }
      ],
      spelling: [
        { 
          pattern: /\b(recieve)\b/gi, 
          correction: 'receive', 
          description: 'Spelling mistake - "i before e except after c"',
          solution: 'Remember the rule: "i before e except after c"',
          examples: ["Incorrect: I will recieve the package", "Correct: I will receive the package"]
        },
        { 
          pattern: /\b(seperate)\b/gi, 
          correction: 'separate', 
          description: 'Spelling mistake',
          solution: 'Remember there is "a rat" in separate',
          examples: ["Incorrect: Please seperate the items", "Correct: Please separate the items"]
        }
      ],
      vocabulary: [
        { 
          pattern: /\b(very good)\b/gi, 
          correction: 'excellent', 
          description: 'Use more sophisticated vocabulary',
          solution: 'Replace basic adjectives with more academic alternatives',
          examples: [
            "Basic: This is very good → Advanced: This is excellent/outstanding/superb",
            "Basic: very bad → Advanced: terrible/awful/dreadful"
          ]
        }
      ]
    };

    const mistakes = [];

    // Check for mistakes
    Object.keys(commonMistakes).forEach(category => {
      commonMistakes[category].forEach(mistake => {
        const matches = text.match(mistake.pattern);
        if (matches) {
          matches.forEach(match => {
            mistakes.push({
              type: category,
              word: match,
              correction: mistake.correction,
              description: mistake.description,
              solution: mistake.solution,
              examples: mistake.examples
            });
          });
        }
      });
    });

    // Enhanced vocabulary analysis
    const academicWords = text.match(/\b(however|furthermore|moreover|consequently|therefore|nevertheless|notwithstanding|subsequently|additionally|significantly|conversely|accordingly)\b/gi) || [];
    
    // Vocabulary richness analysis
    const basicWords = text.match(/\b(very|good|bad|get|thing|stuff|a lot|big|small)\b/gi) || [];
    const vocabularyScore = Math.min(9, 5 + (academicWords.length * 0.5) - (basicWords.length * 0.2));

    // Sentence structure analysis
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
    const avgSentenceLength = sentences.length > 0 ? words.length / sentences.length : 0;

    // Task Response Analysis
    let taskResponse = 6;
    if (taskType === 'task2') {
      if (wordCount >= 250) taskResponse = 7;
      if (wordCount >= 300 && sentences.length >= 5) taskResponse = 8;
    } else {
      if (wordCount >= 150) taskResponse = 7;
      if (wordCount >= 200) taskResponse = 8;
    }

    // Coherence & Cohesion Analysis
    const linkingWords = text.match(/\b(firstly|secondly|finally|in conclusion|to sum up|on the one hand|on the other hand|in contrast|similarly|furthermore|moreover|however|nevertheless|consequently|therefore)\b/gi) || [];
    const paragraphCount = (text.match(/\n\s*\n/g) || []).length + 1;
    
    let coherence = 6;
    if (linkingWords.length >= 3) coherence = 7;
    if (linkingWords.length >= 5 && paragraphCount >= 3) coherence = 8;

    // Grammar Accuracy Analysis
    const grammarMistakes = mistakes.filter(m => m.type === 'grammar').length;
    const grammarScore = Math.max(4, 9 - (grammarMistakes * 0.5));

    // Overall score calculation
    const overallScore = ((taskResponse + coherence + vocabularyScore + grammarScore) / 4).toFixed(1);

    return {
      wordCount,
      mistakes,
      scores: {
        overall: parseFloat(overallScore),
        taskResponse,
        coherence: Math.round(coherence),
        lexicalResource: Math.round(vocabularyScore),
        grammar: Math.round(grammarScore)
      },
      statistics: {
        sentences: sentences.length,
        avgSentenceLength: avgSentenceLength.toFixed(1),
        academicWords: academicWords.length,
        basicWords: basicWords.length,
        uniqueWords: new Set(words.map(w => w.toLowerCase())).size,
        linkingWords: linkingWords.length,
        paragraphCount
      },
      band: getBandDescription(parseFloat(overallScore))
    };
  };

  const getBandDescription = (score) => {
    const bands = {
      9: { 
        title: 'Expert User', 
        description: 'Fully operational command of the language',
        color: '#10b981'
      },
      8: { 
        title: 'Very Good User', 
        description: 'Fully operational command with occasional inaccuracies',
        color: '#3b82f6'
      },
      7: { 
        title: 'Good User', 
        description: 'Operational command with occasional inaccuracies',
        color: '#8b5cf6'
      },
      6: { 
        title: 'Competent User', 
        description: 'Generally effective command despite some inaccuracies',
        color: '#f59e0b'
      },
      5: { 
        title: 'Modest User', 
        description: 'Partial command of the language',
        color: '#f97316'
      },
      4: { 
        title: 'Limited User', 
        description: 'Basic competence limited to familiar situations',
        color: '#ef4444'
      }
    };
    
    const bandLevel = Math.floor(score);
    return bands[bandLevel] || bands[4];
  };

  const evaluateEssay = async () => {
    if (!essay.trim()) return;
    
    setIsLoading(true);
    
    setTimeout(() => {
      const analysis = analyzeEssay(essay);
      setEvaluation(analysis);
      setIsLoading(false);
    }, 1500);
  };

  const getMistakeHighlightedText = () => {
    if (!evaluation || !showMistakes) return essay;

    let highlightedText = essay;
    evaluation.mistakes.forEach(mistake => {
      const regex = new RegExp(`\\b${mistake.word}\\b`, 'gi');
      highlightedText = highlightedText.replace(regex, 
        `<span class="mistake-highlight ${mistake.type}" title="${mistake.description}">${mistake.word}</span>`
      );
    });
    
    return { __html: highlightedText };
  };

  const MistakeDetailModal = ({ mistake, onClose }) => {
    if (!mistake) return null;

    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
          <div className="modal-header">
            <h3>Mistake Analysis</h3>
            <button className="close-button" onClick={onClose}>×</button>
          </div>
          <div className="mistake-detail">
            <div className={`mistake-type-badge ${mistake.type}`}>
              {mistake.type.toUpperCase()}
            </div>
            <div className="mistake-comparison">
              <div className="incorrect-section">
                <h4>Incorrect:</h4>
                <p className="incorrect-text">{mistake.word}</p>
              </div>
              <div className="arrow">→</div>
              <div className="correct-section">
                <h4>Correct:</h4>
                <p className="correct-text">{mistake.correction}</p>
              </div>
            </div>
            <div className="solution-section">
              <h4>Solution:</h4>
              <p>{mistake.solution}</p>
            </div>
            <div className="examples-section">
              <h4>Examples:</h4>
              <div className="examples-list">
                {mistake.examples.map((example, index) => (
                  <div key={index} className="example-item">
                    {example}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="writing-evaluator">
      {/* Header */}
      <div className="app-header">
        <div className="header-container">
          <div className="header-content">
            <div className="logo-section">
              <div className="logo-icon">✍️</div>
              <div className="logo-text">
                <h1>Writing Evaluator</h1>
                <p>AI-powered essay analysis with detailed feedback</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="main-container">
        <div className="content-grid">
          {/* Input Section */}
          <div className="input-section">
            <div className="section-card">
              <div className="card-header">
                <div className="card-title">
                  <span className="card-icon">📝</span>
                  <h2>Write Your Essay</h2>
                </div>
                <div className="task-controls">
                  <div className="task-selector">
                    <label>Task Type:</label>
                    <select value={taskType} onChange={(e) => setTaskType(e.target.value)}>
                      <option value="task1">Writing Task 1</option>
                      <option value="task2">Writing Task 2</option>
                    </select>
                  </div>
                  <div className="word-target">
                    {taskType === 'task2' ? '🎯 250+ words' : '🎯 150+ words'}
                  </div>
                </div>
              </div>

              <div className="essay-input-container">
                <textarea
                  value={essay}
                  onChange={(e) => setEssay(e.target.value)}
                  placeholder={
                    taskType === 'task1' 
                      ? 'Describe the graph, chart, or diagram in detail...' 
                      : 'Write your essay on the given topic. Include introduction, body paragraphs, and conclusion...'
                  }
                  rows="16"
                  className="essay-textarea"
                  style={{ 
                    fontFamily: "'Georgia', 'Times New Roman', serif",
                    fontSize: '16px',
                    lineHeight: '1.7'
                  }}
                />
                <div className="input-footer">
                  <div className="word-count">
                    <span className="count">{essay.split(/\s+/).filter(word => word.length > 0).length}</span>
                    <span className="label">words</span>
                  </div>
                  {taskType === 'task2' && (
                    <div className={`target-status ${essay.split(/\s+/).filter(word => word.length > 0).length >= 250 ? 'met' : 'missed'}`}>
                      {essay.split(/\s+/).filter(word => word.length > 0).length >= 250 ? '✅ Target met' : '⚠️ Need more words'}
                    </div>
                  )}
                </div>
              </div>

              <div className="action-buttons">
                <button 
                  onClick={evaluateEssay} 
                  disabled={isLoading || !essay.trim()}
                  className={`evaluate-btn ${isLoading ? 'loading' : ''}`}
                >
                  {isLoading ? (
                    <>
                      <div className="loading-spinner"></div>
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <span className="btn-icon">📊</span>
                      Evaluate Essay
                    </>
                  )}
                </button>

                {evaluation && (
                  <button 
                    onClick={() => setShowMistakes(!showMistakes)}
                    className="mistakes-toggle-btn"
                  >
                    <span className="btn-icon">{showMistakes ? '📋' : '🔍'}</span>
                    {showMistakes ? 'Hide Mistakes' : 'Show Mistakes'}
                  </button>
                )}
              </div>

              {evaluation && showMistakes && (
                <div className="highlighted-section">
                  <div className="section-title">
                    <span className="title-icon">🔍</span>
                    <h3>Essay with Highlighted Mistakes</h3>
                  </div>
                  <div 
                    className="highlighted-text"
                    dangerouslySetInnerHTML={getMistakeHighlightedText()}
                    style={{ 
                      fontFamily: "'Georgia', 'Times New Roman', serif",
                      fontSize: '16px',
                      lineHeight: '1.7'
                    }}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Results Section */}
          {evaluation && (
            <div className="results-section">
              {/* Overall Score */}
              <div className="section-card score-card">
                <div className="score-header">
                  <div className="score-display">
                    <div 
                      className="score-circle"
                      style={{ borderColor: evaluation.band.color }}
                    >
                      <span className="score-main">{evaluation.scores.overall}</span>
                      <span className="score-max">/9</span>
                    </div>
                    <div className="score-info">
                      <h3 style={{ color: evaluation.band.color }}>{evaluation.band.title}</h3>
                      <p>{evaluation.band.description}</p>
                      <div className="score-meta">
                        <span className="word-count-badge">
                          📝 {evaluation.wordCount} words
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Detailed Scores */}
              <div className="section-card">
                <div className="section-title">
                  <span className="title-icon">📈</span>
                  <h3>Detailed Scores</h3>
                </div>
                <div className="scores-grid">
                  <div className="score-item">
                    <div className="score-label">
                      <span className="score-icon">🎯</span>
                      Task Response
                    </div>
                    <div className="score-value">{evaluation.scores.taskResponse}/9</div>
                    <div className="score-bar">
                      <div 
                        className="score-progress"
                        style={{ 
                          width: `${(evaluation.scores.taskResponse/9)*100}%`,
                          backgroundColor: evaluation.band.color
                        }}
                      ></div>
                    </div>
                  </div>

                  <div className="score-item">
                    <div className="score-label">
                      <span className="score-icon">🔗</span>
                      Coherence & Cohesion
                    </div>
                    <div className="score-value">{evaluation.scores.coherence}/9</div>
                    <div className="score-bar">
                      <div 
                        className="score-progress"
                        style={{ 
                          width: `${(evaluation.scores.coherence/9)*100}%`,
                          backgroundColor: evaluation.band.color
                        }}
                      ></div>
                    </div>
                  </div>

                  <div className="score-item">
                    <div className="score-label">
                      <span className="score-icon">📚</span>
                      Lexical Resource
                    </div>
                    <div className="score-value">{evaluation.scores.lexicalResource}/9</div>
                    <div className="score-bar">
                      <div 
                        className="score-progress"
                        style={{ 
                          width: `${(evaluation.scores.lexicalResource/9)*100}%`,
                          backgroundColor: evaluation.band.color
                        }}
                      ></div>
                    </div>
                  </div>

                  <div className="score-item">
                    <div className="score-label">
                      <span className="score-icon">📝</span>
                      Grammar
                    </div>
                    <div className="score-value">{evaluation.scores.grammar}/9</div>
                    <div className="score-bar">
                      <div 
                        className="score-progress"
                        style={{ 
                          width: `${(evaluation.scores.grammar/9)*100}%`,
                          backgroundColor: evaluation.band.color
                        }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Statistics */}
              <div className="section-card">
                <div className="section-title">
                  <span className="title-icon">📊</span>
                  <h3>Essay Statistics</h3>
                </div>
                <div className="stats-grid">
                  <div className="stat-card">
                    <div className="stat-icon" style={{ color: '#667eea' }}>📄</div>
                    <div className="stat-value">{evaluation.statistics.sentences}</div>
                    <div className="stat-label">Sentences</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-icon" style={{ color: '#764ba2' }}>📏</div>
                    <div className="stat-value">{evaluation.statistics.avgSentenceLength}</div>
                    <div className="stat-label">Avg. Length</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-icon" style={{ color: '#f093fb' }}>🎓</div>
                    <div className="stat-value">{evaluation.statistics.academicWords}</div>
                    <div className="stat-label">Academic Words</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-icon" style={{ color: '#f5576c' }}>✨</div>
                    <div className="stat-value">{evaluation.statistics.uniqueWords}</div>
                    <div className="stat-label">Unique Words</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-icon" style={{ color: '#4facfe' }}>🔗</div>
                    <div className="stat-value">{evaluation.statistics.linkingWords}</div>
                    <div className="stat-label">Linking Words</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-icon" style={{ color: '#00f2fe' }}>📑</div>
                    <div className="stat-value">{evaluation.statistics.paragraphCount}</div>
                    <div className="stat-label">Paragraphs</div>
                  </div>
                </div>
              </div>

              {/* Mistakes */}
              {evaluation.mistakes.length > 0 && (
                <div className="section-card mistakes-card">
                  <div className="section-title">
                    <span className="title-icon">❌</span>
                    <h3>Found Mistakes ({evaluation.mistakes.length})</h3>
                  </div>
                  <div className="mistakes-list">
                    {evaluation.mistakes.map((mistake, index) => (
                      <div 
                        key={index} 
                        className="mistake-item"
                        onClick={() => setSelectedMistake(mistake)}
                      >
                        <div className={`mistake-type ${mistake.type}`}>
                          {mistake.type.toUpperCase()}
                        </div>
                        <div className="mistake-content">
                          <span className="incorrect-word">{mistake.word}</span>
                          <span className="correction-arrow">→</span>
                          <span className="correct-word">{mistake.correction}</span>
                        </div>
                        <div className="mistake-description">{mistake.description}</div>
                        <div className="view-details">Click for details →</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Improvement Tips */}
              <div className="section-card tips-card">
                <div className="section-title">
                  <span className="title-icon">💡</span>
                  <h3>Improvement Tips</h3>
                </div>
                <div className="tips-list">
                  {evaluation.scores.taskResponse < 7 && (
                    <div className="tip-item">
                      <div className="tip-icon">🎯</div>
                      <div className="tip-content">
                        <h4>Task Response</h4>
                        <p>Ensure you fully address all parts of the question and provide relevant examples.</p>
                      </div>
                    </div>
                  )}
                  {evaluation.scores.coherence < 7 && (
                    <div className="tip-item">
                      <div className="tip-icon">🔗</div>
                      <div className="tip-content">
                        <h4>Coherence & Cohesion</h4>
                        <p>Use more linking words and ensure logical flow between paragraphs.</p>
                      </div>
                    </div>
                  )}
                  {evaluation.scores.lexicalResource < 7 && (
                    <div className="tip-item">
                      <div className="tip-icon">📚</div>
                      <div className="tip-content">
                        <h4>Lexical Resource</h4>
                        <p>Incorporate more academic vocabulary and avoid repetition of basic words.</p>
                      </div>
                    </div>
                  )}
                  {evaluation.scores.grammar < 7 && (
                    <div className="tip-item">
                      <div className="tip-icon">📝</div>
                      <div className="tip-content">
                        <h4>Grammar</h4>
                        <p>Review sentence structures and pay attention to common grammar mistakes.</p>
                      </div>
                    </div>
                  )}
                  {evaluation.scores.overall >= 7 && (
                    <div className="tip-item">
                      <div className="tip-icon">⭐</div>
                      <div className="tip-content">
                        <h4>Great Work!</h4>
                        <p>Continue practicing with more complex sentence structures and advanced vocabulary.</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mistake Detail Modal */}
      <MistakeDetailModal 
        mistake={selectedMistake} 
        onClose={() => setSelectedMistake(null)} 
      />

      <style jsx>{`
        .writing-evaluator {
          min-height: 100vh;
          background: #ffffff;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }

        /* Header Styles */
        .app-header {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 30px 0;
          margin-bottom: 0;
          position: relative;
          overflow: hidden;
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
          font-size: 3rem;
          background: rgba(255, 255, 255, 0.15);
          padding: 18px;
          border-radius: 18px;
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .logo-text h1 {
          margin: 0;
          font-size: 2.2rem;
          font-weight: 700;
          letter-spacing: -0.5px;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }

        .logo-text p {
          margin: 8px 0 0 0;
          font-size: 1.1rem;
          opacity: 0.95;
          font-weight: 400;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
        }

        /* Main Container */
        .main-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 30px 20px 40px;
        }

        .content-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 30px;
          align-items: start;
        }

        /* Section Cards */
        .section-card {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          padding: 28px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
        }

        .section-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 3px;
          background: linear-gradient(135deg, #667eea, #764ba2);
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .section-card:hover {
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.08);
          transform: translateY(-2px);
        }

        .section-card:hover::before {
          opacity: 1;
        }

        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 25px;
        }

        .card-title {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .card-icon {
          font-size: 1.6rem;
          background: linear-gradient(135deg, #667eea, #764ba2);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .card-title h2 {
          margin: 0;
          font-size: 1.5rem;
          font-weight: 650;
          color: #1a202c;
          letter-spacing: -0.2px;
        }

        .task-controls {
          display: flex;
          flex-direction: column;
          gap: 12px;
          align-items: flex-end;
        }

        .task-selector {
          display: flex;
          align-items: center;
          gap: 12px;
          background: #f8fafc;
          padding: 10px 16px;
          border-radius: 12px;
          border: 1px solid #e2e8f0;
        }

        .task-selector label {
          font-size: 0.9rem;
          font-weight: 550;
          color: #4a5568;
        }

        .task-selector select {
          background: white;
          border: 1px solid #d1d5db;
          border-radius: 8px;
          padding: 6px 12px;
          font-size: 0.9rem;
          cursor: pointer;
          outline: none;
          transition: border-color 0.2s;
          font-weight: 500;
        }

        .task-selector select:focus {
          border-color: #667eea;
          box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
        }

        .word-target {
          background: linear-gradient(135deg, #667eea, #764ba2);
          color: white;
          padding: 8px 16px;
          border-radius: 20px;
          font-size: 0.9rem;
          font-weight: 600;
          box-shadow: 0 2px 8px rgba(102, 126, 234, 0.3);
        }

        /* Essay Input */
        .essay-input-container {
          margin-bottom: 25px;
        }

        .essay-textarea {
          width: 100%;
          border: 2px solid #e2e8f0;
          border-radius: 12px;
          padding: 22px;
          font-size: 16px;
          line-height: 1.7;
          resize: vertical;
          transition: all 0.3s ease;
          background: #fdfdfd;
          font-family: 'Georgia', 'Times New Roman', serif;
          color: #2d3748;
        }

        .essay-textarea:focus {
          outline: none;
          border-color: #667eea;
          background: white;
          box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.1);
          transform: translateY(-1px);
        }

        .input-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 16px;
        }

        .word-count {
          display: flex;
          align-items: center;
          gap: 10px;
          background: #f1f5f9;
          padding: 8px 16px;
          border-radius: 20px;
          border: 1px solid #e2e8f0;
          font-weight: 550;
        }

        .word-count .count {
          font-weight: 700;
          color: #1a202c;
          font-size: 1.1rem;
        }

        .word-count .label {
          color: #64748b;
          font-size: 0.9rem;
        }

        .target-status {
          font-size: 0.9rem;
          font-weight: 600;
          padding: 8px 16px;
          border-radius: 20px;
          border: 1px solid;
        }

        .target-status.met {
          background: #dcfce7;
          color: #166534;
          border-color: #bbf7d0;
        }

        .target-status.missed {
          background: #fef3c7;
          color: #92400e;
          border-color: #fde68a;
        }

        /* Action Buttons */
        .action-buttons {
          display: flex;
          gap: 16px;
        }

        .evaluate-btn {
          flex: 1;
          background: linear-gradient(135deg, #667eea, #764ba2);
          color: white;
          border: none;
          padding: 16px 24px;
          border-radius: 12px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          position: relative;
          overflow: hidden;
        }

        .evaluate-btn::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
          transition: left 0.5s;
        }

        .evaluate-btn:hover::before {
          left: 100%;
        }

        .evaluate-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
        }

        .evaluate-btn:active {
          transform: translateY(0);
        }

        .evaluate-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
          transform: none;
        }

        .evaluate-btn.loading {
          background: linear-gradient(135deg, #9ca3af, #6b7280);
        }

        .loading-spinner {
          width: 20px;
          height: 20px;
          border: 2px solid transparent;
          border-top: 2px solid white;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }

        .mistakes-toggle-btn {
          background: white;
          color: #4b5563;
          border: 2px solid #e5e7eb;
          padding: 16px 24px;
          border-radius: 12px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 10px;
          position: relative;
          overflow: hidden;
        }

        .mistakes-toggle-btn::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, #667eea, #764ba2);
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .mistakes-toggle-btn:hover {
          border-color: #667eea;
          color: #667eea;
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(102, 126, 234, 0.15);
        }

        .mistakes-toggle-btn:hover::before {
          opacity: 0.05;
        }

        .btn-icon {
          font-size: 1.2rem;
          position: relative;
          z-index: 1;
        }

        /* Results Section */
        .results-section {
          display: flex;
          flex-direction: column;
          gap: 28px;
        }

        .score-card {
          background: linear-gradient(135deg, #f8fafc, #f1f5f9);
          border: none;
          position: relative;
        }

        .score-card::before {
          opacity: 1;
          background: linear-gradient(135deg, #667eea, #764ba2);
        }

        .score-header {
          text-align: center;
        }

        .score-display {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 32px;
        }

        .score-circle {
          width: 130px;
          height: 130px;
          border: 6px solid;
          border-radius: 50%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: white;
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.12);
          transition: all 0.3s ease;
          position: relative;
        }

        .score-circle:hover {
          transform: scale(1.05);
          box-shadow: 0 12px 35px rgba(0, 0, 0, 0.15);
        }

        .score-main {
          font-size: 2.8rem;
          font-weight: 750;
          line-height: 1;
          background: linear-gradient(135deg, #1a202c, #4a5568);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .score-max {
          font-size: 1.1rem;
          font-weight: 650;
          opacity: 0.7;
          color: #64748b;
        }

        .score-info h3 {
          margin: 0 0 10px 0;
          font-size: 1.6rem;
          font-weight: 700;
          letter-spacing: -0.3px;
        }

        .score-info p {
          margin: 0 0 18px 0;
          color: #64748b;
          line-height: 1.6;
          font-size: 1.05rem;
          max-width: 300px;
        }

        .score-meta {
          display: flex;
          gap: 12px;
          justify-content: center;
        }

        .word-count-badge {
          background: #e2e8f0;
          color: #475569;
          padding: 8px 16px;
          border-radius: 20px;
          font-size: 0.9rem;
          font-weight: 600;
          border: 1px solid #cbd5e1;
        }

        /* Section Titles */
        .section-title {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 22px;
          padding-bottom: 16px;
          border-bottom: 2px solid #f1f5f9;
        }

        .title-icon {
          font-size: 1.6rem;
          background: linear-gradient(135deg, #667eea, #764ba2);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .section-title h3 {
          margin: 0;
          font-size: 1.3rem;
          font-weight: 650;
          color: #1e293b;
          letter-spacing: -0.2px;
        }

        /* Scores Grid */
        .scores-grid {
          display: flex;
          flex-direction: column;
          gap: 22px;
        }

        .score-item {
          display: flex;
          flex-direction: column;
          gap: 10px;
          padding: 16px;
          background: #f8fafc;
          border-radius: 12px;
          border: 1px solid #e2e8f0;
          transition: all 0.3s ease;
        }

        .score-item:hover {
          background: white;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
          transform: translateY(-1px);
        }

        .score-label {
          display: flex;
          align-items: center;
          gap: 12px;
          font-weight: 600;
          color: #374151;
          font-size: 1.05rem;
        }

        .score-icon {
          font-size: 1.3rem;
          background: linear-gradient(135deg, #667eea, #764ba2);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .score-value {
          font-weight: 700;
          color: #1f2937;
          font-size: 1.15rem;
        }

        .score-bar {
          height: 10px;
          background: #e2e8f0;
          border-radius: 6px;
          overflow: hidden;
          position: relative;
        }

        .score-progress {
          height: 100%;
          border-radius: 6px;
          transition: all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1);
          position: relative;
        }

        .score-progress::after {
          content: '';
          position: absolute;
          top: 0;
          right: 0;
          bottom: 0;
          width: 20px;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4));
          animation: shimmer 2s infinite;
        }

        /* Statistics Grid */
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
        }

        .stat-card {
          background: linear-gradient(135deg, #f8fafc, #f1f5f9);
          padding: 22px 16px;
          border-radius: 14px;
          text-align: center;
          border: 1px solid #e2e8f0;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .stat-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 3px;
          background: linear-gradient(135deg, #667eea, #764ba2);
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .stat-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
          background: white;
        }

        .stat-card:hover::before {
          opacity: 1;
        }

        .stat-icon {
          font-size: 2rem;
          margin-bottom: 12px;
          display: block;
          transition: all 0.3s ease;
        }

        .stat-card:hover .stat-icon {
          transform: scale(1.1);
        }

        .stat-value {
          font-size: 1.8rem;
          font-weight: 750;
          color: #1e293b;
          margin-bottom: 6px;
          letter-spacing: -0.5px;
        }

        .stat-label {
          font-size: 0.9rem;
          color: #64748b;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        /* Mistakes */
        .mistakes-card {
          border-left: 4px solid #ef4444;
        }

        .mistakes-list {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .mistake-item {
          background: #fef2f2;
          padding: 20px;
          border-radius: 12px;
          border: 1px solid #fecaca;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
        }

        .mistake-item::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(239, 68, 68, 0.05), transparent);
          transition: left 0.6s;
        }

        .mistake-item:hover::before {
          left: 100%;
        }

        .mistake-item:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(239, 68, 68, 0.15);
          border-color: #ef4444;
        }

        .mistake-type {
          display: inline-block;
          padding: 6px 14px;
          border-radius: 20px;
          font-size: 0.8rem;
          font-weight: 700;
          margin-bottom: 12px;
          letter-spacing: 0.5px;
        }

        .mistake-type.grammar { 
          background: linear-gradient(135deg, #fef3c7, #fde68a); 
          color: #92400e; 
          border: 1px solid #fcd34d;
        }
        .mistake-type.spelling { 
          background: linear-gradient(135deg, #fecaca, #fca5a5); 
          color: #dc2626; 
          border: 1px solid #f87171;
        }
        .mistake-type.vocabulary { 
          background: linear-gradient(135deg, #c7d2fe, #a5b4fc); 
          color: #3730a3; 
          border: 1px solid #818cf8;
        }

        .mistake-content {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 10px;
          font-size: 16px;
          font-weight: 550;
        }

        .incorrect-word {
          color: #dc2626;
          font-weight: 650;
          background: #fee2e2;
          padding: 4px 8px;
          border-radius: 6px;
          border: 1px dashed #fca5a5;
        }

        .correct-word {
          color: #059669;
          font-weight: 650;
          background: #d1fae5;
          padding: 4px 8px;
          border-radius: 6px;
          border: 1px dashed #34d399;
        }

        .correction-arrow {
          color: #9ca3af;
          font-weight: 700;
        }

        .mistake-description {
          color: #6b7280;
          font-size: 0.9rem;
          margin-bottom: 10px;
          line-height: 1.5;
        }

        .view-details {
          color: #667eea;
          font-size: 0.9rem;
          font-weight: 650;
          display: flex;
          align-items: center;
          gap: 4px;
          transition: all 0.3s ease;
        }

        .mistake-item:hover .view-details {
          color: #764ba2;
          transform: translateX(4px);
        }

        /* Tips */
        .tips-card {
          border-left: 4px solid #10b981;
        }

        .tips-list {
          display: flex;
          flex-direction: column;
          gap: 22px;
        }

        .tip-item {
          display: flex;
          gap: 18px;
          align-items: flex-start;
          padding: 18px;
          background: #f0fdf4;
          border-radius: 12px;
          border: 1px solid #bbf7d0;
          transition: all 0.3s ease;
        }

        .tip-item:hover {
          background: white;
          box-shadow: 0 4px 12px rgba(16, 185, 129, 0.1);
          transform: translateY(-1px);
        }

        .tip-icon {
          font-size: 1.8rem;
          flex-shrink: 0;
          background: linear-gradient(135deg, #10b981, #059669);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .tip-content h4 {
          margin: 0 0 8px 0;
          font-size: 1.1rem;
          font-weight: 650;
          color: #065f46;
        }

        .tip-content p {
          margin: 0;
          color: #047857;
          line-height: 1.6;
          font-size: 0.95rem;
        }

        /* Highlighted Text */
        .highlighted-section {
          margin-top: 25px;
          padding: 22px;
          background: #f8fafc;
          border-radius: 12px;
          border: 1px solid #e2e8f0;
        }

        .highlighted-text {
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          padding: 22px;
          line-height: 1.7;
          white-space: pre-wrap;
          font-family: 'Georgia', 'Times New Roman', serif;
          max-height: 400px;
          overflow-y: auto;
          color: #374151;
          font-size: 16px;
        }

        .mistake-highlight {
          background-color: #fee2e2;
          border-bottom: 2px wavy #dc2626;
          padding: 2px 6px;
          border-radius: 4px;
          cursor: help;
          transition: all 0.3s ease;
          font-weight: 600;
          position: relative;
        }

        .mistake-highlight:hover {
          background-color: #fecaca;
          transform: translateY(-1px);
          box-shadow: 0 2px 8px rgba(220, 38, 38, 0.2);
        }

        .mistake-highlight.grammar {
          background-color: #fef3c7;
          border-bottom-color: #d97706;
        }

        .mistake-highlight.grammar:hover {
          background-color: #fde68a;
        }

        .mistake-highlight.spelling {
          background-color: #fee2e2;
          border-bottom-color: #dc2626;
        }

        .mistake-highlight.spelling:hover {
          background-color: #fecaca;
        }

        .mistake-highlight.vocabulary {
          background-color: #e0e7ff;
          border-bottom-color: #4f46e5;
        }

        .mistake-highlight.vocabulary:hover {
          background-color: #c7d2fe;
        }

        /* Modal Styles */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0,0,0,0.6);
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
          animation: modalSlideIn 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        @keyframes modalSlideIn {
          from {
            opacity: 0;
            transform: scale(0.9) translateY(-20px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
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

        .mistake-detail {
          padding: 30px;
        }

        .mistake-type-badge {
          display: inline-block;
          padding: 10px 18px;
          border-radius: 20px;
          font-size: 0.9rem;
          font-weight: 700;
          margin-bottom: 25px;
          letter-spacing: 0.5px;
        }

        .mistake-type-badge.grammar { 
          background: linear-gradient(135deg, #fef3c7, #fde68a); 
          color: #92400e; 
          border: 1px solid #fcd34d;
        }
        .mistake-type-badge.spelling { 
          background: linear-gradient(135deg, #fecaca, #fca5a5); 
          color: #dc2626; 
          border: 1px solid #f87171;
        }
        .mistake-type-badge.vocabulary { 
          background: linear-gradient(135deg, #c7d2fe, #a5b4fc); 
          color: #3730a3; 
          border: 1px solid #818cf8;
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
          font-size: 1.3rem;
          font-weight: 700;
          background: #fee2e2;
          padding: 18px;
          border-radius: 10px;
          border: 2px dashed #fca5a5;
          font-family: 'Courier New', monospace;
        }

        .correct-text {
          color: #059669;
          font-size: 1.3rem;
          font-weight: 700;
          background: #d1fae5;
          padding: 18px;
          border-radius: 10px;
          border: 2px dashed #34d399;
          font-family: 'Courier New', monospace;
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
          transition: all 0.3s ease;
        }

        .example-item:hover {
          background: #f8fafc;
          transform: translateX(4px);
        }

        /* Animations */
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }

        /* Responsive Design */
        @media (max-width: 1024px) {
          .content-grid {
            grid-template-columns: 1fr;
            gap: 24px;
          }
          
          .score-display {
            flex-direction: column;
            text-align: center;
            gap: 24px;
          }
          
          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .app-header {
            padding: 25px 0;
          }
          
          .logo-section {
            flex-direction: column;
            text-align: center;
            gap: 16px;
          }
          
          .logo-text h1 {
            font-size: 2rem;
          }
          
          .main-container {
            padding: 25px 15px 30px;
          }
          
          .section-card {
            padding: 22px;
          }
          
          .card-header {
            flex-direction: column;
            gap: 16px;
            align-items: stretch;
          }
          
          .task-controls {
            align-items: stretch;
          }
          
          .task-selector {
            justify-content: space-between;
          }
          
          .action-buttons {
            flex-direction: column;
          }
          
          .stats-grid {
            grid-template-columns: 1fr;
          }
          
          .mistake-comparison {
            grid-template-columns: 1fr;
            text-align: center;
            gap: 16px;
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
          
          .score-circle {
            width: 110px;
            height: 110px;
          }
          
          .score-main {
            font-size: 2.4rem;
          }
        }
      `}</style>
    </div>
  );
};

export default WritingEvaluator;