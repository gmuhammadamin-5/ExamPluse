import React, { useState, useEffect } from 'react'
import { useAuth } from '../../contexts/AuthContext'

const OfflineManager = () => {
  const { user } = useAuth()
  const [isOnline, setIsOnline] = useState(true)
  const [offlineContent, setOfflineContent] = useState([])
  const [syncStatus, setSyncStatus] = useState('up-to-date')
  const [storageUsage, setStorageUsage] = useState({ used: 7.5, total: 50 })
  const [autoDownload, setAutoDownload] = useState(false)

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true)
      if (syncStatus === 'outdated') {
        syncData()
      }
    }
    
    const handleOffline = () => setIsOnline(false)

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    const savedContent = localStorage.getItem('offlineContent')
    if (savedContent) {
      setOfflineContent(JSON.parse(savedContent))
    } else {
      const initialContent = [
        { 
          id: 1, 
          type: 'test', 
          title: 'Writing Practice Test', 
          size: '2.4', 
          downloaded: true,
          lastAccessed: '2024-01-15'
        },
        { 
          id: 2, 
          type: 'vocabulary', 
          title: 'Academic Word List', 
          size: '1.2', 
          downloaded: true,
          lastAccessed: '2024-01-14'
        },
        { 
          id: 3, 
          type: 'lesson', 
          title: 'Speaking Strategies', 
          size: '3.1', 
          downloaded: false,
          lastAccessed: null
        },
        { 
          id: 4, 
          type: 'exercise', 
          title: 'Grammar Practice', 
          size: '0.8', 
          downloaded: true,
          lastAccessed: '2024-01-13'
        }
      ]
      setOfflineContent(initialContent)
    }

    const lastSync = localStorage.getItem('lastSync')
    if (!lastSync || Date.now() - parseInt(lastSync) > 24 * 60 * 60 * 1000) {
      setSyncStatus('outdated')
    }

    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  const downloadContent = async (contentId) => {
    if (!isOnline) {
      alert('Connect to internet to download content')
      return
    }

    const content = offlineContent.find(item => item.id === contentId)
    if (content && !content.downloaded) {
      setOfflineContent(prev => 
        prev.map(item => 
          item.id === contentId 
            ? { 
                ...item, 
                downloaded: true, 
                lastAccessed: new Date().toISOString().split('T')[0]
              } 
            : item
        )
      )
      
      const size = parseFloat(content.size)
      setStorageUsage(prev => ({
        ...prev,
        used: prev.used + size
      }))

      localStorage.setItem('offlineContent', JSON.stringify(
        offlineContent.map(item => 
          item.id === contentId 
            ? { ...item, downloaded: true }
            : item
        )
      ))
    }
  }

  const deleteContent = (contentId) => {
    const content = offlineContent.find(item => item.id === contentId)
    if (content && content.downloaded) {
      setOfflineContent(prev => 
        prev.map(item => 
          item.id === contentId 
            ? { ...item, downloaded: false, lastAccessed: null }
            : item
        )
      )
      
      const size = parseFloat(content.size)
      setStorageUsage(prev => ({
        ...prev,
        used: Math.max(0, prev.used - size)
      }))

      localStorage.setItem('offlineContent', JSON.stringify(
        offlineContent.map(item => 
          item.id === contentId 
            ? { ...item, downloaded: false }
            : item
        )
      ))
    }
  }

  const syncData = async () => {
    if (!isOnline) {
      alert('Connect to internet to sync data')
      return
    }

    setSyncStatus('syncing')
    
    try {
      await new Promise(resolve => setTimeout(resolve, 2000))
      localStorage.setItem('lastSync', Date.now().toString())
      setSyncStatus('up-to-date')
    } catch (error) {
      setSyncStatus('outdated')
    }
  }

  const clearCache = () => {
    const confirmed = window.confirm('All offline content will be deleted. Continue?')
    if (confirmed) {
      setOfflineContent(prev => 
        prev.map(item => ({ ...item, downloaded: false, lastAccessed: null }))
      )
      setStorageUsage(prev => ({ ...prev, used: 0 }))
      localStorage.removeItem('offlineContent')
    }
  }

  const downloadAllAvailable = () => {
    if (!isOnline) {
      alert('Connect to internet to download all content')
      return
    }

    const availableContent = offlineContent.filter(item => !item.downloaded)
    if (availableContent.length === 0) return

    availableContent.forEach(item => {
      downloadContent(item.id)
    })
  }

  const toggleAutoDownload = () => {
    setAutoDownload(!autoDownload)
  }

  const getContentIcon = (type) => {
    const icons = {
      test: '📝',
      vocabulary: '📚',
      lesson: '🎓',
      exercise: '✍️'
    }
    return icons[type] || '📄'
  }

  const storagePercentage = (storageUsage.used / storageUsage.total) * 100
  const downloadedCount = offlineContent.filter(item => item.downloaded).length
  const totalCount = offlineContent.length

  return (
    <div className="offline-manager">
      <div className="container">
        {/* Header */}
        <div className="page-header">
          <h1>Offline Mode</h1>
          <p>Continue your IELTS preparation without internet connection</p>
        </div>

        {/* Stats Row */}
        <div className="stats-row">
          <div className="stat-card">
            <div className="stat-icon online">📶</div>
            <div className="stat-info">
              <div className="stat-value">{isOnline ? 'Online' : 'Offline'}</div>
              <div className="stat-label">Connection Status</div>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon storage">💾</div>
            <div className="stat-info">
              <div className="stat-value">{storageUsage.used}MB / {storageUsage.total}MB</div>
              <div className="stat-label">Storage Used</div>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon content">📥</div>
            <div className="stat-info">
              <div className="stat-value">{downloadedCount}/{totalCount}</div>
              <div className="stat-label">Content Downloaded</div>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="content-section">
          <div className="section-header">
            <h2>Downloaded Content</h2>
            <div className="section-actions">
              <button 
                className="btn btn-outline"
                onClick={downloadAllAvailable}
                disabled={!isOnline}
              >
                Download All
              </button>
            </div>
          </div>

          <div className="content-grid">
            {offlineContent.map(item => (
              <div key={item.id} className="content-card">
                <div className="card-header">
                  <div className="content-icon">
                    {getContentIcon(item.type)}
                  </div>
                  <div className={`status-badge ${item.downloaded ? 'downloaded' : 'available'}`}>
                    {item.downloaded ? 'Downloaded' : 'Available'}
                  </div>
                </div>
                
                <div className="card-content">
                  <h3>{item.title}</h3>
                  <div className="content-meta">
                    <span className="file-size">{item.size} MB</span>
                    {item.lastAccessed && (
                      <span className="last-access">Last used: {item.lastAccessed}</span>
                    )}
                  </div>
                </div>

                <div className="card-actions">
                  {item.downloaded ? (
                    <button 
                      className="btn btn-danger"
                      onClick={() => deleteContent(item.id)}
                    >
                      Delete
                    </button>
                  ) : (
                    <button 
                      className="btn btn-primary"
                      onClick={() => downloadContent(item.id)}
                      disabled={!isOnline}
                    >
                      Download
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sync Section */}
        <div className="sync-section">
          <div className="section-header">
            <h2>Data Sync</h2>
          </div>
          <div className="sync-card">
            <div className="sync-status">
              <div className={`status-indicator ${syncStatus}`}>
                <div className="status-dot"></div>
                <span className="status-text">
                  {syncStatus === 'up-to-date' && 'Up to date'}
                  {syncStatus === 'syncing' && 'Syncing...'}
                  {syncStatus === 'outdated' && 'Sync required'}
                </span>
              </div>
              <div className="last-sync">
                Last sync: {localStorage.getItem('lastSync') 
                  ? new Date(parseInt(localStorage.getItem('lastSync'))).toLocaleDateString() 
                  : 'Never'}
              </div>
            </div>
            <button 
              className="btn btn-primary sync-btn"
              onClick={syncData}
              disabled={syncStatus === 'syncing' || !isOnline}
            >
              {syncStatus === 'syncing' ? 'Syncing...' : 'Sync Now'}
            </button>
          </div>
        </div>

        {/* Features Section */}
        <div className="features-section">
          <div className="section-header">
            <h2>Offline Features</h2>
          </div>
          <div className="features-grid">
            <div className="feature-item">
              <div className="feature-icon">📝</div>
              <h3>Writing Practice</h3>
              <p>Complete writing tasks and essays offline</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">📚</div>
              <h3>Vocabulary</h3>
              <p>Access word lists and practice exercises</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">🎧</div>
              <h3>Listening</h3>
              <p>Downloaded audio materials for practice</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">📖</div>
              <h3>Reading</h3>
              <p>Practice with offline reading passages</p>
            </div>
          </div>
        </div>

        {/* Management Section */}
        <div className="management-section">
          <div className="section-header">
            <h2>Storage Management</h2>
          </div>
          <div className="management-actions">
            <button 
              className="btn btn-secondary"
              onClick={clearCache}
            >
              Clear All Downloads
            </button>
            <button 
              className={`btn ${autoDownload ? 'btn-success' : 'btn-outline'}`}
              onClick={toggleAutoDownload}
            >
              {autoDownload ? 'Auto Download: ON' : 'Auto Download: OFF'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default OfflineManager