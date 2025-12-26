import React, { useState, useEffect } from 'react'
import { useAuth } from '../../contexts/AuthContext'

const StreakCounter = () => {
  const { user } = useAuth()
  const [currentStreak, setCurrentStreak] = useState(12)
  const [longestStreak, setLongestStreak] = useState(15)
  const [streakHistory, setStreakHistory] = useState([])
  const [todayCompleted, setTodayCompleted] = useState(false)

  useEffect(() => {
    // Simulate streak history
    const history = []
    const today = new Date()
    
    for (let i = 29; i >= 0; i--) {
      const date = new Date(today)
      date.setDate(date.getDate() - i)
      
      history.push({
        date: date.toISOString().split('T')[0],
        completed: i < currentStreak,
        points: i < currentStreak ? 10 + Math.min(i, 7) * 5 : 0
      })
    }
    
    setStreakHistory(history)
  }, [currentStreak])

  const completeToday = () => {
    if (!todayCompleted) {
      setCurrentStreak(prev => prev + 1)
      setTodayCompleted(true)
      if (currentStreak + 1 > longestStreak) {
        setLongestStreak(currentStreak + 1)
      }
    }
  }

  const getStreakBonus = (streakLength) => {
    if (streakLength >= 7) return 50
    if (streakLength >= 3) return 25
    return 10
  }

  const getAchievementLevel = (streak) => {
    if (streak >= 30) return { level: 'Master', icon: '👑', color: '#F59E0B' }
    if (streak >= 15) return { level: 'Expert', icon: '💎', color: '#8B5CF6' }
    if (streak >= 7) return { level: 'Advanced', icon: '🚀', color: '#10B981' }
    if (streak >= 3) return { level: 'Intermediate', icon: '⭐', color: '#3B82F6' }
    return { level: 'Beginner', icon: '🌱', color: '#6B7280' }
  }

  const achievement = getAchievementLevel(currentStreak)

  const upcomingMilestones = [
    { days: 15, reward: '🔥 15-Day Streak Badge', current: currentStreak >= 15 },
    { days: 30, reward: '👑 30-Day Streak Master', current: currentStreak >= 30 },
    { days: 60, reward: '🏆 60-Day Legend', current: currentStreak >= 60 },
    { days: 90, reward: '💫 90-Day Marathon', current: currentStreak >= 90 }
  ]

  return (
    <div className="streak-counter">
      <div className="container">
        <div className="page-header">
          <h1>🔥 Ketma-ketlik Hisoblagichi</h1>
          <p>Har kuni IELTS tayyorgarligi qiling va ketma-ketlikni saqlang</p>
        </div>

        <div className="streak-overview">
          <div className="main-streak-card">
            <div className="streak-display">
              <div className="current-streak">
                <span className="streak-number">{currentStreak}</span>
                <span className="streak-label">kun</span>
              </div>
              <div className="streak-info">
                <div 
                  className="achievement-badge"
                  style={{ backgroundColor: achievement.color }}
                >
                  <span className="achievement-icon">{achievement.icon}</span>
                  <span className="achievement-level">{achievement.level}</span>
                </div>
                <div className="bonus-points">
                  +{getStreakBonus(currentStreak)} ball kunlik
                </div>
              </div>
            </div>

            {!todayCompleted && (
              <button 
                className="complete-today-btn"
                onClick={completeToday}
              >
                ✅ Bugungi Sessiyani Yakunlash
              </button>
            )}

            {todayCompleted && (
              <div className="today-completed">
                <span className="completed-icon">🎉</span>
                <span>Bugun yakunlandi! +{getStreakBonus(currentStreak)} ball</span>
              </div>
            )}
          </div>

          <div className="streak-stats">
            <div className="stat-card">
              <div className="stat-icon">📊</div>
              <div className="stat-content">
                <div className="stat-value">{longestStreak}</div>
                <div className="stat-label">Eng Uzun</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">⭐</div>
              <div className="stat-content">
                <div className="stat-value">
                  {streakHistory.filter(day => day.completed).length}
                </div>
                <div className="stat-label">Faol Kunlar</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">🏆</div>
              <div className="stat-content">
                <div className="stat-value">
                  {streakHistory.reduce((sum, day) => sum + day.points, 0)}
                </div>
                <div className="stat-label">Jami Ballar</div>
              </div>
            </div>
          </div>
        </div>

        <div className="streak-calendar">
          <h3>📅 30 Kunlik Kalendar</h3>
          <div className="calendar-grid">
            {streakHistory.map((day, index) => (
              <div 
                key={index}
                className={`calendar-day ${day.completed ? 'completed' : 'missed'} ${
                  index === streakHistory.length - 1 ? 'today' : ''
                }`}
                title={`${day.date}: ${day.completed ? 'Yakunlangan' : 'Otkazib yuborilgan'}`}
              >
                <div className="day-number">
                  {new Date(day.date).getDate()}
                </div>
                <div className="day-status">
                  {day.completed ? '🔥' : index === streakHistory.length - 1 ? '🎯' : '○'}
                </div>
                {day.points > 0 && (
                  <div className="day-points">+{day.points}</div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="milestones-section">
          <h3>🎯 Kelgusi Bosqichlar</h3>
          <div className="milestones-grid">
            {upcomingMilestones.map((milestone, index) => (
              <div 
                key={index}
                className={`milestone-card ${milestone.current ? 'achieved' : 'upcoming'}`}
              >
                <div className="milestone-icon">
                  {milestone.current ? '✅' : '🎯'}
                </div>
                <div className="milestone-content">
                  <h4>{milestone.days} Kun</h4>
                  <p>{milestone.reward}</p>
                  {!milestone.current && (
                    <div className="progress-to-go">
                      {milestone.days - currentStreak} kun qoldi
                    </div>
                  )}
                </div>
                {milestone.current && (
                  <div className="achieved-badge">Yakunlangan</div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="streak-benefits">
          <h3>💎 Ketma-ketlik Afzalliklari</h3>
          <div className="benefits-grid">
            <div className="benefit-card">
              <div className="benefit-icon">📈</div>
              <div className="benefit-content">
                <h4>Progress Tezligi</h4>
                <p>Ketma-ket o'qish progressni 3 barobar oshiradi</p>
              </div>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">🎁</div>
              <div className="benefit-content">
                <h4>Maxsus Mukofotlar</h4>
                <p>Har 7 kunda maxsus badge va bonus ballar</p>
              </div>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">👑</div>
              <div className="benefit-content">
                <h4>Ekskluziv Status</h4>
                <p>Yuqori streak darajalari uchun maxsus status</p>
              </div>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">⚡</div>
              <div className="benefit-content">
                <h4>Qo'shimcha Imkoniyatlar</h4>
                <p>Streak asosida qo'shimcha funksiyalarga kirish</p>
              </div>
            </div>
          </div>
        </div>

        <div className="motivation-section">
          <div className="motivation-card">
            <div className="motivation-icon">💪</div>
            <div className="motivation-content">
              <h3>Davom eting, {user?.name}!</h3>
              <p>
                Siz {currentStreak} kun davomida ajoyib ish qilyapsiz. 
                {currentStreak < 7 ? ' 7 kunlik streak ga yetishingizga ' + (7 - currentStreak) + ' kun qoldi!' :
                 currentStreak < 15 ? ' 15 kunlik ekspert darajasiga yetishingizga ' + (15 - currentStreak) + ' kun qoldi!' :
                 ' Siz allaqachon streak master hisoblanasiz!'}
              </p>
              <div className="encouragement">
                🎯 Har kuni kichik qadamlar katta natijalarga olib keladi!
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StreakCounter