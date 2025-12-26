import React, { useState } from 'react'
import { useAuth } from '../../contexts/AuthContext'

const RewardsShop = () => {
  const { user } = useAuth()
  const [activeCategory, setActiveCategory] = useState('all')
  const [userPoints, setUserPoints] = useState(1250)
  const [purchasedItems, setPurchasedItems] = useState([])

  const rewardCategories = [
    { id: 'all', name: 'Barchasi', icon: '🎁' },
    { id: 'premium', name: 'Premium', icon: '⭐' },
    { id: 'cosmetic', name: 'Dizayn', icon: '🎨' },
    { id: 'utility', name: 'Foydali', icon: '⚡' },
    { id: 'fun', name: 'Qiziqarli', icon: '😊' }
  ]

  const rewards = [
    {
      id: 1,
      name: 'Premium Profile Border',
      description: 'Profilingiz uchun ekskluziv ramka',
      price: 500,
      category: 'cosmetic',
      icon: '🖼️',
      rarity: 'rare',
      type: 'cosmetic'
    },
    {
      id: 2,
      name: 'AI Writing Analysis x5',
      description: '5 ta qoshimcha AI essay tahlili',
      price: 300,
      category: 'utility',
      icon: '🤖',
      rarity: 'common',
      type: 'utility'
    },
    {
      id: 3,
      name: 'Custom Username Color',
      description: 'Shaxsiy username rangini tanlash',
      price: 200,
      category: 'cosmetic',
      icon: '🎨',
      rarity: 'common',
      type: 'cosmetic'
    },
    {
      id: 4,
      name: 'Priority Support Access',
      description: '1 oy uchun prioritet qollab-quvvatlash',
      price: 400,
      category: 'premium',
      icon: '🚀',
      rarity: 'epic',
      type: 'utility'
    },
    {
      id: 5,
      name: 'Special Achievement Badge',
      description: 'Maxsus yutuq nishoni',
      price: 600,
      category: 'premium',
      icon: '🏆',
      rarity: 'legendary',
      type: 'cosmetic'
    },
    {
      id: 6,
      name: 'Extra Practice Tests x3',
      description: '3 ta qoshimcha amaliy test',
      price: 250,
      category: 'utility',
      icon: '🧪',
      rarity: 'common',
      type: 'utility'
    },
    {
      id: 7,
      name: 'Fun Avatar Frame',
      description: 'Qiziqarli profil avatar ramkasi',
      price: 150,
      category: 'fun',
      icon: '😄',
      rarity: 'common',
      type: 'cosmetic'
    },
    {
      id: 8,
      name: 'Vocabulary Pack',
      description: 'Maxsus IELTS lug\'at toplami',
      price: 350,
      category: 'utility',
      icon: '📚',
      rarity: 'rare',
      type: 'utility'
    }
  ]

  const filteredRewards = activeCategory === 'all' 
    ? rewards 
    : rewards.filter(reward => reward.category === activeCategory)

  const purchaseItem = (reward) => {
    if (userPoints >= reward.price && !purchasedItems.includes(reward.id)) {
      setUserPoints(prev => prev - reward.price)
      setPurchasedItems(prev => [...prev, reward.id])
      // Here you would typically make an API call to record the purchase
    }
  }

  const getRarityColor = (rarity) => {
    const colors = {
      common: '#6B7280',
      rare: '#3B82F6',
      epic: '#8B5CF6',
      legendary: '#F59E0B'
    }
    return colors[rarity]
  }

  const getRarityText = (rarity) => {
    const texts = {
      common: 'Oddiy',
      rare: 'Noyob',
      epic: 'Epik',
      legendary: 'Afsonaviy'
    }
    return texts[rarity]
  }

  return (
    <div className="rewards-shop">
      <div className="container">
        <div className="page-header">
          <h1>🏪 Mukofotlar Do'koni</h1>
          <p>IELTS tayyorgarligi davomida yig'gan ballaringiz evaziga mukofotlar sotib oling</p>
        </div>

        <div className="shop-overview">
          <div className="points-balance">
            <div className="balance-card">
              <div className="balance-icon">⭐</div>
              <div className="balance-content">
                <div className="balance-amount">{userPoints}</div>
                <div className="balance-label">Mavjud Ballar</div>
              </div>
            </div>
          </div>

          <div className="shop-stats">
            <div className="stat-card">
              <div className="stat-icon">🛒</div>
              <div className="stat-content">
                <div className="stat-value">{purchasedItems.length}</div>
                <div className="stat-label">Sotib Olingan</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">🎯</div>
              <div className="stat-content">
                <div className="stat-value">{rewards.length}</div>
                <div className="stat-label">Mavjud Mahsulot</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">💎</div>
              <div className="stat-content">
                <div className="stat-value">4</div>
                <div className="stat-label">Tur Darajalari</div>
              </div>
            </div>
          </div>
        </div>

        <div className="categories-section">
          <h3>Kategoriyalar</h3>
          <div className="categories-grid">
            {rewardCategories.map(category => (
              <button
                key={category.id}
                className={`category-btn ${activeCategory === category.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(category.id)}
              >
                <span className="category-icon">{category.icon}</span>
                <span className="category-name">{category.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="rewards-grid">
          <h3>Mavjud Mukofotlar</h3>
          <div className="rewards-list">
            {filteredRewards.map(reward => {
              const isPurchased = purchasedItems.includes(reward.id)
              const canAfford = userPoints >= reward.price
              
              return (
                <div 
                  key={reward.id}
                  className={`reward-card ${isPurchased ? 'purchased' : ''} ${!canAfford && !isPurchased ? 'unaffordable' : ''}`}
                >
                  <div 
                    className="rarity-badge"
                    style={{ backgroundColor: getRarityColor(reward.rarity) }}
                  >
                    {getRarityText(reward.rarity)}
                  </div>

                  <div className="reward-icon">
                    {reward.icon}
                  </div>

                  <div className="reward-content">
                    <h4>{reward.name}</h4>
                    <p>{reward.description}</p>
                    
                    <div className="reward-price">
                      <span className="price-amount">{reward.price}</span>
                      <span className="price-currency">⭐ ball</span>
                    </div>
                  </div>

                  <div className="reward-actions">
                    {isPurchased ? (
                      <button className="purchased-btn" disabled>
                        ✅ Sotib Olingan
                      </button>
                    ) : canAfford ? (
                      <button 
                        className="buy-btn"
                        onClick={() => purchaseItem(reward)}
                      >
                        🛒 Sotib Olish
                      </button>
                    ) : (
                      <button className="buy-btn disabled" disabled>
                        ❌ Ballar Yetarli Emas
                      </button>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="featured-rewards">
          <h3>🚀 Tavsiya Etilgan Mukofotlar</h3>
          <div className="featured-grid">
            <div className="featured-card premium">
              <div className="featured-badge">🔥 Mashhur</div>
              <div className="featured-icon">🤖</div>
              <div className="featured-content">
                <h4>AI Analysis Pack</h4>
                <p>10 ta qo'shimcha AI tahlili</p>
                <div className="featured-price">
                  <span className="old-price">600</span>
                  <span className="new-price">450 ⭐</span>
                </div>
                <button className="featured-buy-btn">Chegirmada Sotib Olish</button>
              </div>
            </div>

            <div className="featured-card new">
              <div className="featured-badge">🆕 Yangi</div>
              <div className="featured-icon">🎭</div>
              <div className="featured-content">
                <h4>Animated Avatar</h4>
                <p>Harakatlanuvchi profil rasmi</p>
                <div className="featured-price">700 ⭐</div>
                <button className="featured-buy-btn">Sotib Olish</button>
              </div>
            </div>
          </div>
        </div>

        <div className="earning-tips">
          <h3>💡 Ball Yig'ish Yo'llari</h3>
          <div className="tips-grid">
            <div className="tip-card">
              <div className="tip-icon">🔥</div>
              <div className="tip-content">
                <h4>Kunlik Streak</h4>
                <p>Har kuni tizimga kirish +10 ball</p>
                <span className="tip-points">7 kun: +25 ball</span>
              </div>
            </div>
            <div className="tip-card">
              <div className="tip-icon">✍️</div>
              <div className="tip-content">
                <h4>Testlar</h4>
                <p>Har bir test uchun +50 ball</p>
                <span className="tip-points">Writing: +75 ball</span>
              </div>
            </div>
            <div className="tip-card">
              <div className="tip-icon">👥</div>
              <div className="tip-content">
                <h4>Ijtimoiy</h4>
                <p>Peer review va guruhlar</p>
                <span className="tip-points">Review: +30 ball</span>
              </div>
            </div>
            <div className="tip-card">
              <div className="tip-icon">⭐</div>
              <div className="tip-content">
                <h4>Yutuqlar</h4>
                <p>Yutuqlarni ochish</p>
                <span className="tip-points">100-1000 ball</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RewardsShop