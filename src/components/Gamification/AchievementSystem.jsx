import React from 'react'
import { useAuth } from '../../contexts/AuthContext'

const AchievementSystem = () => {
  const { user } = useAuth()

  const achievements = [
    {
      id: 1,
      name: "Birinchi Qadam",
      description: "Birinchi testni topshiring",
      icon: "🚀",
      points: 100,
      unlocked: true,
      unlockedDate: "2024-01-15",
      progress: 100
    },
    {
      id: 2,
      name: "Ketma-ket O'quvchi",
      description: "7 kun ketma-ket o'qing",
      icon: "🔥",
      points: 250,
      unlocked: true,
      unlockedDate: "2024-01-20",
      progress: 100
    },
    {
      id: 3,
      name: "Writing Ustasi",
      description: "Writing testdan 7.5+ ball oling",
      icon: "✍️",
      points: 500,
      unlocked: false,
      progress: 75
    },
    {
      id: 4,
      name: "Social Butterfly",
      description: "3 ta study groupga qo'shiling",
      icon: "👥",
      points: 300,
      unlocked: false,
      progress: 66
    },
    {
      id: 5,
      name: "Vocabulary Master",
      description: "100 ta yangi so'z o'rganing",
      icon: "📚",
      points: 400,
      unlocked: false,
      progress: 45
    },
    {
      id: 6,
      name: "Marathon Runner",
      description: "30 kun ketma-ket mashq qiling",
      icon: "🏃‍♂️",
      points: 1000,
      unlocked: false,
      progress: 23
    }
  ]

  const unlockedCount = achievements.filter(a => a.unlocked).length
  const totalPoints = achievements.filter(a => a.unlocked).reduce((sum, a) => sum + a.points, 0)

  return (
    <div className="achievement-system">
      <div className="container">
        <div className="page-header">
          <h1>🏆 Yutuqlar</h1>
          <p>IELTS tayyorgarligingiz davomida yutuqlarni oching va mukofotlar yuting</p>
        </div>

        <div className="achievement-stats">
          <div className="stat-card large">
            <div className="stat-icon">🎯</div>
            <div className="stat-content">
              <div className="stat-value">{unlockedCount}/{achievements.length}</div>
              <div className="stat-label">Ochilgan Yutuqlar</div>
            </div>
          </div>
          <div className="stat-card large">
            <div className="stat-icon">⭐</div>
            <div className="stat-content">
              <div className="stat-value">{totalPoints}</div>
              <div className="stat-label">Jami Ball</div>
            </div>
          </div>
          <div className="stat-card large">
            <div className="stat-icon">📈</div>
            <div className="stat-content">
              <div className="stat-value">{Math.round((unlockedCount/achievements.length)*100)}%</div>
              <div className="stat-label">Progress</div>
            </div>
          </div>
        </div>

        <div className="achievements-grid">
          {achievements.map(achievement => (
            <div key={achievement.id} className={`achievement-card ${achievement.unlocked ? 'unlocked' : 'locked'}`}>
              <div className="achievement-icon">
                {achievement.icon}
                {achievement.unlocked && <span className="unlocked-badge">✓</span>}
              </div>
              
              <div className="achievement-content">
                <h3>{achievement.name}</h3>
                <p>{achievement.description}</p>
                
                <div className="achievement-meta">
                  <span className="points">⭐ {achievement.points} ball</span>
                  {achievement.unlocked ? (
                    <span className="unlocked-date">Ochilgan: {achievement.unlockedDate}</span>
                  ) : (
                    <span className="progress-text">Progress: {achievement.progress}%</span>
                  )}
                </div>

                {!achievement.unlocked && (
                  <div className="progress-bar">
                    <div 
                      className="progress-fill" 
                      style={{width: `${achievement.progress}%`}}
                    ></div>
                  </div>
                )}
              </div>

              <div className="achievement-status">
                {achievement.unlocked ? (
                  <div className="status-badge unlocked">Ochilgan</div>
                ) : (
                  <div className="status-badge locked">🔒</div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="achievement-categories">
          <h3>Yutuq Turlari</h3>
          <div className="categories-grid">
            <div className="category-card">
              <div className="category-icon">📚</div>
              <h4>O'qish</h4>
              <p>Testlar va mashqlar</p>
              <span className="category-count">3/8 yutuq</span>
            </div>
            <div className="category-card">
              <div className="category-icon">👥</div>
              <h4>Ijtimoiy</h4>
              <p>Hamkorlik va community</p>
              <span className="category-count">1/5 yutuq</span>
            </div>
            <div className="category-card">
              <div className="category-icon">⚡</div>
              <h4>Tezkor</h4>
              <p>Kunlik va haftalik</p>
              <span className="category-count">2/4 yutuq</span>
            </div>
            <div className="category-card">
              <div className="category-icon">🎯</div>
              <h4>Maxsus</h4>
              <p>No'yob yutuqlar</p>
              <span className="category-count">0/3 yutuq</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AchievementSystem