import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { AIProvider } from './contexts/AIContext'
import { GamificationProvider } from './contexts/GamificationContext'
import { ProgressProvider } from './contexts/ProgressContext'
import { CollaborationProvider } from './contexts/CollaborationContext'

// Layout Components
import Header from './components/Layout/Header'
import Footer from './components/Layout/Footer'
import Loading from './components/Layout/Loading'

// Section Components
import Hero from './components/Sections/Hero'
import Features from './components/Sections/Features'
import HowItworks from './components/Sections/HowItworks'
import TestExamples from './components/Sections/TestExamples'
import Testimonials from './components/Sections/Testimonials'
import TestsSection from './components/Sections/TestsSection'

// Auth Components
import AuthModal from './components/Auth/AuthModal'

// Dashboard Components
import UserDashboard from './components/Dashboard/UserDashboard'
import TestResults from './components/Dashboard/TestResults'
import StudyPlan from './components/Dashboard/StudyPlan'
import Leaderboard from './components/Dashboard/Leaderboard'
import ProfileSettings from './components/Dashboard/ProfileSettings'

// AI Components
import AITutor from './components/AI/AITutor'
import WritingEvaluator from './components/AI/WritingEvaluator'
import SpeakingEvaluator from './components/AI/SpeakingEvaluator'
import VocabularyHelper from './components/AI/VocabularyHelper'

// Collaboration Components
import StudyGroups from './components/Collaboration/StudyGroups'
import LiveSessions from './components/Collaboration/LiveSessions'
import GroupChat from './components/Collaboration/GroupChat'
import PeerReview from './components/Collaboration/PeerReview'

// Analytics Components
import ProgressCharts from './components/Analytics/ProgressCharts'
import PerformanceStats from './components/Analytics/PerformanceStats'
import WeaknessAnalysis from './components/Analytics/WeaknessAnalysis'
import GoalTracker from './components/Analytics/GoalTracker'

// Gamification Components
import AchievementSystem from './components/Gamification/AchievementSystem'
import PointsSystem from './components/Gamification/PointsSystem'
import StreakCounter from './components/Gamification/StreakCounter'
import RewardsShop from './components/Gamification/RewardsShop'

// Practice Components
import VocabularyBuilder from './components/Practice/VocabularyBuilder'
import GrammarExercises from './components/Practice/GrammarExercises'
import PronunciationLab from './components/Practice/PronunciationLab'
import QuickDrills from './components/Practice/QuickDrills'

// Mobile Components
import MobileNav from './components/Mobile/MobileNav'
import OfflineManager from './components/Mobile/OfflineManager'
import PWAInstaller from './components/Mobile/PWAInstaller'

import './styles/App.css'
import ReadingEvaluator from './components/AI/ReadingEvaluator'
import ListeningEvaluator from './components/AI/ListeningEvaluator'
import TestDashboard from './components/Tests/TestDashboard'
import { TestProvider } from './components/Tests/TestContext'

import Login from "./components/Auth/Login"


function App() {
  const [loading, setLoading] = useState(true)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)
    }, 2000)

    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }

    checkMobile()
    window.addEventListener('resize', checkMobile)

    return () => {
      clearTimeout(timer)
      window.removeEventListener('resize', checkMobile)
    }
  }, [])

  if (loading) {
    return <Loading />
  }

  return (
    <AuthProvider>
      <AIProvider>
        <GamificationProvider>
          <ProgressProvider>
            <CollaborationProvider>
              <TestProvider>

                <Router>
                  <div className="App">
                    <Header />
                    {isMobile && <MobileNav />}
                    <main>
                      <Routes>
                        {/* Public Routes */}
                        <Route path="/" element={
                          <>
                            <Hero />
                            <Features />
                            <HowItworks />
                            <TestExamples />
                            <Testimonials />
                          </>
                        } />

                        {/* Test Routes */}
                        <Route path="/tests" element={<TestsSection />} />
                        // Routes qo'shing


                        // Route'larni qo'shing
                        <Route path="/ai-tutor" element={<AITutor />} />
                        <Route path="/writing-evaluator" element={<WritingEvaluator />} />
                        <Route path="/speaking-evaluator" element={<SpeakingEvaluator />} />
                        <Route path="/vocabulary-helper" element={<VocabularyHelper />} />
                        <Route path="/reading-evaluator" element={<ReadingEvaluator />} />
                        <Route path="/listening-evaluator" element={<ListeningEvaluator />} />
                        <Route path="/login" element={<Login />} />


                        {/* Dashboard Routes */}
                        <Route path="/dashboard" element={<UserDashboard />} />
                        <Route path="/results" element={<TestResults />} />
                        <Route path="/study-plan" element={<StudyPlan />} />
                        <Route path="/leaderboard" element={<Leaderboard />} />
                        <Route path="/profile" element={<ProfileSettings />} />

                        {/* AI Routes */}
                        <Route path="/ai-tutor" element={<AITutor />} />
                        <Route path="/writing-evaluator" element={<WritingEvaluator />} />
                        <Route path="/speaking-evaluator" element={<SpeakingEvaluator />} />
                        <Route path="/vocabulary-helper" element={<VocabularyHelper />} />

                        {/* Community Routes */}
                        <Route path="/study-groups" element={<StudyGroups />} />
                        <Route path="/live-sessions" element={<LiveSessions />} />
                        <Route path="/group-chat" element={<GroupChat />} />
                        <Route path="/peer-review" element={<PeerReview />} />

                        {/* Analytics Routes */}
                        <Route path="/progress-charts" element={<ProgressCharts />} />
                        <Route path="/performance-stats" element={<PerformanceStats />} />
                        <Route path="/weakness-analysis" element={<WeaknessAnalysis />} />
                        <Route path="/goal-tracker" element={<GoalTracker />} />

                        {/* Gamification Routes */}
                        <Route path="/achievements" element={<AchievementSystem />} />
                        <Route path="/points" element={<PointsSystem />} />
                        <Route path="/streak" element={<StreakCounter />} />
                        <Route path="/rewards" element={<RewardsShop />} />

                        {/* Practice Routes */}
                        <Route path="/vocabulary" element={<VocabularyBuilder />} />
                        <Route path="/grammar" element={<GrammarExercises />} />
                        <Route path="/pronunciation" element={<PronunciationLab />} />
                        <Route path="/quick-drills" element={<QuickDrills />} />
                        <Route path="/test-mock" element={<TestDashboard />} />
                        <Route path="/testprovider" element={<TestProvider />} />


                        {/* 404 Route */}
                        <Route path="*" element={
                          <div className="not-found">
                            <h1>404 - Page Not Found</h1>
                            <p>The page you're looking for doesn't exist.</p>
                          </div>
                        } />
                      </Routes>
                    </main>
                    <Footer />
                    {/*<AuthModal />}
                    {/* <OfflineManager /> */}
                    {/* <PWAInstaller /> */}
                  </div>
                </Router>
              </TestProvider>
            </CollaborationProvider>
          </ProgressProvider>
        </GamificationProvider>
      </AIProvider>
    </AuthProvider>
  )
}

export default App