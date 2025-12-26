import React, { useState } from 'react'
import { useTests } from './TestContext'
import { motion } from 'framer-motion'

const ResultsDashboard = ({ testId }) => {
    const { userResults, tests, getOverallScore } = useTests()
    const [selectedSection, setSelectedSection] = useState('overall')

    const testResults = userResults.filter(r => r.testId === testId)
    const overallScore = getOverallScore(testId)
    const test = tests.find(t => t.id === testId)

    const getBandDescription = (score) => {
        const bands = {
            9: 'Expert User',
            8.5: 'Very Good User',
            8: 'Very Good User',
            7.5: 'Good User',
            7: 'Good User',
            6.5: 'Competent User',
            6: 'Competent User',
            5.5: 'Modest User',
            5: 'Modest User',
            4.5: 'Limited User',
            4: 'Limited User',
            3.5: 'Extremely Limited User',
            3: 'Extremely Limited User',
            2.5: 'Intermittent User'
        }
        return bands[Math.floor(score * 2) / 2] || 'Non User'
    }

    const calculateAccuracy = (correct, total) => {
        return ((correct / total) * 100).toFixed(1)
    }

    return (
        <div style={styles.container}>
            <h2 style={styles.title}>Test Results - Test #{testId}</h2>

            {/* Overall Score Card */}
            <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                style={styles.overallCard}
            >
                <div style={styles.overallScore}>
                    <div style={styles.bandScore}>
                        <div style={styles.bandNumber}>{overallScore?.overall || 'N/A'}</div>
                        <div style={styles.bandLabel}>OVERALL BAND SCORE</div>
                    </div>
                    <div style={styles.bandDescription}>
                        {getBandDescription(parseFloat(overallScore?.overall || 0))}
                    </div>
                </div>
            </motion.div>

            {/* Section Scores */}
            <div style={styles.sectionScores}>
                {['listening', 'reading', 'writing', 'speaking'].map(section => {
                    const result = testResults.find(r => r.section === section)
                    return (
                        <motion.div
                            key={section}
                            whileHover={{ y: -5 }}
                            style={styles.scoreCard}
                            onClick={() => setSelectedSection(section)}
                        >
                            <h3 style={styles.sectionTitle}>
                                {section.charAt(0).toUpperCase() + section.slice(1)}
                            </h3>
                            <div style={styles.sectionScore}>
                                {result?.score || 'N/A'}
                            </div>
                            {result && (
                                <div style={styles.accuracy}>
                                    Accuracy: {calculateAccuracy(result.correctAnswers, result.totalQuestions)}%
                                </div>
                            )}
                        </motion.div>
                    )
                })}
            </div>

            {/* Detailed Results */}
            <div style={styles.detailedResults}>
                <h3>Detailed Analysis</h3>

                {selectedSection === 'overall' ? (
                    <div style={styles.analysis}>
                        <h4>Test Performance Summary</h4>
                        <div style={styles.progressBars}>
                            {testResults.map(result => (
                                <div key={result.section} style={styles.progressItem}>
                                    <div style={styles.progressLabel}>
                                        {result.section}: {result.score} band
                                    </div>
                                    <div style={styles.progressBar}>
                                        <div style={{
                                            width: `${(result.score / 9) * 100}%`,
                                            ...styles.progressFill
                                        }} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ) : (
                    <div style={styles.sectionAnalysis}>
                        <h4>{selectedSection.toUpperCase()} Analysis</h4>
                        <div style={styles.mistakesList}>
                            <h5>Mistakes and Corrections:</h5>
                            {test.questions[selectedSection].map((q, idx) => {
                                const userAnswer = testResults
                                    .find(r => r.section === selectedSection)
                                    ?.answers?.[q.id]
                                const isCorrect = userAnswer === q.correctAnswer

                                if (!isCorrect && userAnswer !== undefined) {
                                    return (
                                        <div key={q.id} style={styles.mistakeItem}>
                                            <div style={styles.questionInfo}>
                                                <strong>Question {q.id}:</strong> {q.question}
                                            </div>
                                            <div style={styles.answerComparison}>
                                                <div style={styles.wrongAnswer}>
                                                    ❌ Your answer: {q.options[userAnswer]}
                                                </div>
                                                <div style={styles.correctAnswer}>
                                                    ✅ Correct answer: {q.options[q.correctAnswer]}
                                                </div>
                                            </div>
                                            {q.explanation && (
                                                <div style={styles.explanation}>
                                                    💡 Explanation: {q.explanation}
                                                </div>
                                            )}
                                        </div>
                                    )
                                }
                                return null
                            })}
                        </div>
                    </div>
                )}
            </div>

            {/* Recommendations */}
            <div style={styles.recommendations}>
                <h3>Recommendations for Improvement</h3>
                <div style={styles.recommendationList}>
                    {overallScore && overallScore.overall < 6.5 && (
                        <div style={styles.recommendation}>
                            <strong>📚 Vocabulary Building:</strong> Focus on learning academic vocabulary
                        </div>
                    )}
                    {overallScore && overallScore.listening < 6.5 && (
                        <div style={styles.recommendation}>
                            <strong>🎧 Listening Practice:</strong> Practice with different accents daily
                        </div>
                    )}
                    {overallScore && overallScore.writing < 6.5 && (
                        <div style={styles.recommendation}>
                            <strong>✍️ Writing Structure:</strong> Work on essay structure and coherence
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

const styles = {
    container: {
        padding: '30px',
        background: '#f8f9fa',
        minHeight: '100vh'
    },
    overallCard: {
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderRadius: '15px',
        padding: '40px',
        marginBottom: '30px',
        color: 'white',
        textAlign: 'center'
    },
    bandScore: {
        fontSize: '4rem',
        fontWeight: 'bold'
    },
    bandLabel: {
        fontSize: '1.2rem',
        opacity: 0.9
    }
    // ... qolgan style'lar
}

export default ResultsDashboard