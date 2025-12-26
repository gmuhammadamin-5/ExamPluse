import React, { useState } from 'react'
import { useAuth } from '../../contexts/AuthContext'

const PointsSystem = () => {
  const { user } = useAuth()
  const [pointsHistory, setPointsHistory] = useState([
    { id: 1, action: 'Writing Test Completed', points: 50, date: '2024-01-20', type: 'test' },
    { id: 2, action: '7-Day Streak', points: 100, date: '2024-01-19', type: 'streak' },
    { id: 3, action: 'Vocabulary Learned', points: 25, date: '2024-01-18', type: 'learning' },
    { id: 4, action: 'Peer Review Given', points: 30, date: '2024-01-17', type: 'social' },
    { id: 5, action: 'Speaking Practice', points: 40, date: '2024-01-16', type: 'practice' }
  ])

  const pointsData = {
    total: 1250,
    level: 3,
    nextLevel: 2000,
    dailyEarned: 175,
    weeklyEarned: 845,
    rank: 'Intermediate Learner'
  }

  const pointActions = [
    { action: 'Complete Writing Test', points: 50, icon: '✍️' },
    { action: 'Complete Speaking Practice', points: 40, icon: '🎤' },
    { action: 'Learn 10 New Words', points: 25, icon: '📚' },
    { action: '7-Day Streak', points: 100, icon: '🔥' },
    { action: 'Give Peer Review', points: 30, icon: '👥' },
    { action: 'Join Study Group', points: 20, icon: '💬' },
    { action: 'Achieve Personal Best', points: 75, icon: '⭐' },
    { action: 'Complete Full Test', points: 80, icon: '🧪' }
  ]

  const getLevelProgress = () => {
    return (pointsData.total / pointsData.nextLevel) * 100
  }

  const getRankIcon = (rank) => {
    const icons = {
      'Beginner': '🌱',
      'Learner': '📚',
      'Intermediate Learner': '🚀',
      'Advanced': '🏆',
      'Expert': '💎',
      'Master': '👑'
    }
    return icons[rank] || '🎯'
  }

  return (
    <div className="points-system">
      <div className="container">
        <div className="page-header">
          <h1>⭐ Ballar Tizimi</h1>
          <p>IELTS tayyorgarligingiz uchun ballar yig'ing va mukofotlarga ega bo'ling</p>
        </div>

        <div className="points-overview">
          <div className="main-points-card">
            <div className="points-display">
              <div className="total-points">
                <span className="points-value">{pointsData.total}</span>
                <span className="points-label">Jami Ballar</span>
              </div>
              <div className="points-rank">
                <span className="rank-icon">{getRankIcon(pointsData.rank)}</span>
                <span className="rank-name">{pointsData.rank}</span>
              </div>
            </div>

            <div className="level-progress">
              <div className="level-info">
                <span>Level {pointsData.level}</span>
                <span>{pointsData.total}/{pointsData.nextLevel}</span>
              </div>
              <div className="progress-bar">
                <div 
                  className="progress-fill"
                  style={{ width: `${getLevelProgress()}%` }}
                ></div>
              </div>
              <div className="next-level">
                Keyingi level: {pointsData.nextLevel - pointsData.total} ball qoldi
              </div>
            </div>
          </div>

          <div className="points-stats">
            <div className="stat-card">
              <div className="stat-icon">📅</div>
              <div className="stat-content">
                <div className="stat-value">{pointsData.dailyEarned}</div>
                <div className="stat-label">Bugungi Ballar</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">📊</div>
              <div className="stat-content">
                <div className="stat-value">{pointsData.weeklyEarned}</div>
                <div className="stat-label">Haftalik Ballar</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">🎯</div>
              <div className="stat-content">
                <div className="stat-value">{pointActions.length}</div>
                <div className="stat-label">Ball Olish Yo'llari</div>
              </div>
            </div>
          </div>
        </div>

        <div className="points-actions">
          <h3>🎯 Ball Olish Yo'llari</h3>
          <div className="actions-grid">
            {pointActions.map((action, index) => (
              <div key={index} className="action-card">
                <div className="action-icon">{action.icon}</div>
                <div className="action-info">
                  <h4>{action.action}</h4>
                  <div className="points-reward">
                    <span className="points-value">+{action.points}</span>
                    <span className="points-text">ball</span>
                  </div>
                </div>
                <button className="action-btn">Boshlash</button>
              </div>
            ))}
          </div>
        </div>

        <div className="points-history">
          <h3>📈 Ballar Tarixi</h3>
          <div className="history-list">
            {pointsHistory.map(record => (
              <div key={record.id} className="history-item">
                <div className="history-icon">
                  {record.type === 'test' && '🧪'}
                  {record.type === 'streak' && '🔥'}
                  {record.type === 'learning' && '📚'}
                  {record.type === 'social' && '👥'}
                  {record.type === 'practice' && '🎯'}
                </div>
                <div className="history-content">
                  <div className="action-name">{record.action}</div>
                  <div className="action-date">{record.date}</div>
                </div>
                <div className="points-earned">
                  +{record.points}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="leaderboard-preview">
          <h3>🏆 Reyting Ko'rinishi</h3>
          <div className="leaderboard-cards">
            <div className="rank-card your-rank">
              <div className="rank-position">#1247</div>
              <div className="rank-info">
                <div className="rank-icon">{getRankIcon(pointsData.rank)}</div>
                <div className="rank-details">
                  <div className="rank-name">Siz</div>
                  <div className="rank-points">{pointsData.total} ball</div>
                </div>
              </div>
            </div>

            <div className="top-ranks">
              <div className="rank-card top-1">
                <div className="rank-position">🥇 #1</div>
                <div className="rank-info">
                  <div className="rank-icon">👑</div>
                  <div className="rank-details">
                    <div className="rank-name">IELTS Master</div>
                    <div className="rank-points">15,847 ball</div>
                  </div>
                </div>
              </div>

              <div className="rank-card top-2">
                <div className="rank-position">🥈 #2</div>
                <div className="rank-info">
                  <div className="rank-icon">💎</div>
                  <div className="rank-details">
                    <div className="rank-name">English Pro</div>
                    <div className="rank-points">12,956 ball</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <button className="view-leaderboard-btn">
            To'liq Reytingni Ko'rish
          </button>
        </div>
      </div>
    </div>
  )
}

export default PointsSystem