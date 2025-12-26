// Achievement definitions
export const ACHIEVEMENTS = {
    FIRST_STEPS: {
      id: 'first_steps',
      name: 'First Steps',
      description: 'Complete your first exercise',
      points: 50,
      icon: '🎯',
      condition: (stats) => stats.completedExercises >= 1
    },
    STREAK_MASTER: {
      id: 'streak_master',
      name: 'Streak Master',
      description: 'Maintain a 7-day study streak',
      points: 100,
      icon: '🔥',
      condition: (stats) => stats.currentStreak >= 7
    },
    PERFECT_SCORE: {
      id: 'perfect_score',
      name: 'Perfect Score',
      description: 'Get a perfect score on any exercise',
      points: 200,
      icon: '⭐',
      condition: (stats) => stats.perfectScores >= 1
    },
    VOCAB_BUILDER: {
      id: 'vocab_builder',
      name: 'Vocabulary Builder',
      description: 'Learn 100 new words',
      points: 150,
      icon: '📚',
      condition: (stats) => stats.vocabularyLearned >= 100
    },
    MARATHON_RUNNER: {
      id: 'marathon_runner',
      name: 'Marathon Runner',
      description: 'Study for 10 hours total',
      points: 300,
      icon: '🏃‍♂️',
      condition: (stats) => stats.totalStudyTime >= 36000 // 10 hours in seconds
    },
    SOCIAL_BUTTERFLY: {
      id: 'social_butterfly',
      name: 'Social Butterfly',
      description: 'Join 3 study groups',
      points: 120,
      icon: '🦋',
      condition: (stats) => stats.studyGroupsJoined >= 3
    },
    FEEDBACK_GURU: {
      id: 'feedback_guru',
      name: 'Feedback Guru',
      description: 'Complete 5 peer reviews',
      points: 180,
      icon: '💬',
      condition: (stats) => stats.peerReviewsCompleted >= 5
    }
  };
  
  // Level system
  export const LEVELS = [
    { level: 1, pointsRequired: 0, title: 'Beginner' },
    { level: 2, pointsRequired: 100, title: 'Learner' },
    { level: 3, pointsRequired: 300, title: 'Student' },
    { level: 4, pointsRequired: 600, title: 'Scholar' },
    { level: 5, pointsRequired: 1000, title: 'Expert' },
    { level: 6, pointsRequired: 1500, title: 'Master' },
    { level: 7, pointsRequired: 2100, title: 'Grand Master' },
    { level: 8, pointsRequired: 2800, title: 'Legend' },
    { level: 9, pointsRequired: 3600, title: 'Mythic' },
    { level: 10, pointsRequired: 4500, title: 'IELTS Guru' }
  ];
  
  // Streak achievements
  export const STREAK_ACHIEVEMENTS = {
    3: {
      id: 'streak_3',
      name: 'Getting Started',
      description: '3-day study streak',
      points: 50,
      icon: '🔥'
    },
    7: {
      id: 'streak_7',
      name: 'Weekly Warrior',
      description: '7-day study streak',
      points: 100,
      icon: '🔥🔥'
    },
    14: {
      id: 'streak_14',
      name: 'Dedicated Learner',
      description: '14-day study streak',
      points: 200,
      icon: '🔥🔥🔥'
    },
    30: {
      id: 'streak_30',
      name: 'Study Machine',
      description: '30-day study streak',
      points: 500,
      icon: '🔥🔥🔥🔥'
    }
  };
  
  export const gamificationUtils = {
    calculateLevel(points) {
      const level = LEVELS.findIndex(lvl => points < lvl.pointsRequired);
      return level > 0 ? level : LEVELS.length;
    },
  
    getNextLevelRequirements(points) {
      const currentLevel = this.calculateLevel(points);
      if (currentLevel >= LEVELS.length) {
        return { level: currentLevel, pointsRequired: 0, pointsNeeded: 0 };
      }
      
      const nextLevel = LEVELS[currentLevel];
      return {
        level: nextLevel.level,
        pointsRequired: nextLevel.pointsRequired,
        pointsNeeded: nextLevel.pointsRequired - points,
        title: nextLevel.title
      };
    },
  
    checkEligibleAchievements(userStats, unlockedAchievements) {
      const eligible = [];
      const unlockedIds = unlockedAchievements.map(a => a.id);
  
      Object.values(ACHIEVEMENTS).forEach(achievement => {
        if (!unlockedIds.includes(achievement.id) && achievement.condition(userStats)) {
          eligible.push(achievement);
        }
      });
  
      return eligible;
    },
  
    getStreakAchievements(streak) {
      const achievements = [];
      Object.entries(STREAK_ACHIEVEMENTS).forEach(([days, achievement]) => {
        if (streak >= parseInt(days)) {
          achievements.push(achievement);
        }
      });
      return achievements;
    },
  
    calculatePerformanceMultiplier(score, maxScore = 9.0) {
      const percentage = (score / maxScore) * 100;
      
      if (percentage >= 90) return 1.5; // Excellent performance
      if (percentage >= 80) return 1.2; // Good performance
      if (percentage >= 70) return 1.0; // Average performance
      if (percentage >= 60) return 0.8; // Below average
      return 0.5; // Needs improvement
    },
  
    generateEncouragement(performance, streak) {
      const encouragements = {
        excellent: [
          "Outstanding work! You're crushing it! 🎉",
          "Perfect score! You're an IELTS superstar! 🌟",
          "Amazing! Your hard work is paying off! 💪"
        ],
        good: [
          "Great job! Keep up the good work! 👏",
          "Well done! You're making excellent progress! 📈",
          "Nice work! You're getting better every day! 🚀"
        ],
        average: [
          "Good effort! Practice makes perfect! 💫",
          "You're on the right track! Keep going! 👍",
          "Solid work! Every practice session counts! 📚"
        ],
        streak: [
          `🔥 ${streak} day streak! You're unstoppable!`,
          `Amazing consistency! ${streak} days in a row! 🏆`,
          `Keep the streak alive! ${streak} days strong! 💥`
        ]
      };
  
      if (streak >= 3) {
        return encouragements.streak[Math.floor(Math.random() * encouragements.streak.length)];
      }
  
      let category = 'average';
      if (performance >= 1.2) category = 'good';
      if (performance >= 1.5) category = 'excellent';
  
      const messages = encouragements[category];
      return messages[Math.floor(Math.random() * messages.length)];
    },
  
    formatPoints(points) {
      if (points >= 1000) {
        return (points / 1000).toFixed(1) + 'k';
      }
      return points.toString();
    }
  };