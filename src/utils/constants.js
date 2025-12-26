// API Endpoints
export const API_ENDPOINTS = {
    // AI Services
    WRITING_EVALUATION: '/writing/evaluate',
    SPEAKING_EVALUATION: '/speaking/evaluate',
    VOCABULARY_HELPER: '/vocabulary/suggestions',
    PRACTICE_QUESTIONS: '/questions/generate',
    
    // Collaboration
    STUDY_GROUPS: '/study-groups',
    JOIN_SESSION: '/sessions/join',
    PEER_REVIEW: '/peer-review/start',
    SUBMIT_REVIEW: '/peer-review/submit',
    
    // Analytics
    PROGRESS_ANALYTICS: '/analytics/progress',
    WEAKNESS_ANALYSIS: '/analytics/weaknesses',
    STUDY_PATTERNS: '/analytics/patterns',
    BATCH_TRACKING: '/analytics/batch',
    
    // User Management
    USER_PROFILE: '/users/profile',
    USER_PROGRESS: '/users/progress'
  };
  
  // IELTS Band Scores
  export const BAND_SCORES = {
    MIN: 0,
    MAX: 9,
    INCREMENT: 0.5,
    DESCRIPTIONS: {
      9: 'Expert User',
      8: 'Very Good User',
      7: 'Good User',
      6: 'Competent User',
      5: 'Modest User',
      4: 'Limited User',
      3: 'Extremely Limited User',
      2: 'Intermittent User',
      1: 'Non-User',
      0: 'Did not attempt the test'
    }
  };
  
  // Exercise Types
  export const EXERCISE_TYPES = {
    LISTENING: {
      MULTIPLE_CHOICE: 'multiple_choice',
      FORM_COMPLETION: 'form_completion',
      MAP_LABELING: 'map_labeling',
      NOTE_COMPLETION: 'note_completion'
    },
    READING: {
      TRUE_FALSE_NOT_GIVEN: 'true_false_not_given',
      MATCHING_HEADINGS: 'matching_headings',
      SENTENCE_COMPLETION: 'sentence_completion',
      SUMMARY_COMPLETION: 'summary_completion'
    },
    WRITING: {
      TASK_1_ACADEMIC: 'writing_task_1_academic',
      TASK_1_GENERAL: 'writing_task_1_general',
      TASK_2: 'writing_task_2'
    },
    SPEAKING: {
      PART_1: 'speaking_part_1',
      PART_2: 'speaking_part_2',
      PART_3: 'speaking_part_3'
    }
  };
  
  // Difficulty Levels
  export const DIFFICULTY = {
    BEGINNER: { level: 1, label: 'Beginner', minScore: 4.0, maxScore: 5.0 },
    INTERMEDIATE: { level: 2, label: 'Intermediate', minScore: 5.0, maxScore: 6.5 },
    ADVANCED: { level: 3, label: 'Advanced', minScore: 6.5, maxScore: 8.0 },
    EXPERT: { level: 4, label: 'Expert', minScore: 8.0, maxScore: 9.0 }
  };
  
  // Question Types
  export const QUESTION_TYPES = {
    MULTIPLE_CHOICE: 'multiple_choice',
    TRUE_FALSE: 'true_false',
    SHORT_ANSWER: 'short_answer',
    ESSAY: 'essay',
    AUDIO_RESPONSE: 'audio_response'
  };
  
  // Time Limits (in seconds)
  export const TIME_LIMITS = {
    LISTENING_SECTION: 1800, // 30 minutes
    READING_SECTION: 3600,   // 60 minutes
    WRITING_TASK_1: 1200,    // 20 minutes
    WRITING_TASK_2: 2400,    // 40 minutes
    SPEAKING_PART_1: 300,    // 5 minutes
    SPEAKING_PART_2: 180,    // 3 minutes preparation + 2 minutes speaking
    SPEAKING_PART_3: 300     // 5 minutes
  };
  
  // Scoring Criteria
  export const WRITING_CRITERIA = {
    TASK_ACHIEVEMENT: {
      name: 'Task Achievement',
      weight: 0.25,
      descriptors: [
        'Fully addresses all parts of the task',
        'Presents a fully developed position',
        'Relevant, fully extended and well supported ideas'
      ]
    },
    COHERENCE_COHESION: {
      name: 'Coherence and Cohesion',
      weight: 0.25,
      descriptors: [
        'Sequences information and ideas logically',
        'Manages all aspects of cohesion well',
        'Uses paragraphing sufficiently and appropriately'
      ]
    },
    LEXICAL_RESOURCE: {
      name: 'Lexical Resource',
      weight: 0.25,
      descriptors: [
        'Uses a wide range of vocabulary',
        'Uses less common lexical items with awareness of style',
        'Produces rare errors in spelling and word formation'
      ]
    },
    GRAMMATICAL_RANGE: {
      name: 'Grammatical Range and Accuracy',
      weight: 0.25,
      descriptors: [
        'Uses a wide range of structures',
        'Produces frequent error-free sentences',
        'Has good control of grammar and punctuation'
      ]
    }
  };
  
  export const SPEAKING_CRITERIA = {
    FLUENCY_COHERENCE: {
      name: 'Fluency and Coherence',
      weight: 0.25,
      descriptors: [
        'Speaks fluently with only rare repetition',
        'Speech is coherent and context appropriate',
        'Uses a range of connectives and discourse markers'
      ]
    },
    LEXICAL_RESOURCE: {
      name: 'Lexical Resource',
      weight: 0.25,
      descriptors: [
        'Uses vocabulary with flexibility and precision',
        'Uses idiomatic language naturally',
        'Paraphrases effectively'
      ]
    },
    GRAMMATICAL_RANGE: {
      name: 'Grammatical Range and Accuracy',
      weight: 0.25,
      descriptors: [
        'Uses a range of complex structures',
        'Produces error-free sentences',
        'Demonstrates good grammatical control'
      ]
    },
    PRONUNCIATION: {
      name: 'Pronunciation',
      weight: 0.25,
      descriptors: [
        'Uses a range of pronunciation features',
        'Is easy to understand throughout',
        'Accent has minimal effect on clarity'
      ]
    }
  };
  
  // Error Messages
  export const ERROR_MESSAGES = {
    NETWORK_ERROR: 'Network connection failed. Please check your internet connection.',
    AI_SERVICE_UNAVAILABLE: 'AI evaluation service is temporarily unavailable.',
    SUBMISSION_FAILED: 'Failed to submit your response. Please try again.',
    AUDIO_RECORDING_FAILED: 'Audio recording failed. Please check your microphone permissions.',
    FILE_UPLOAD_FAILED: 'File upload failed. Please try again.',
    SESSION_EXPIRED: 'Your session has expired. Please log in again.',
    INVALID_CREDENTIALS: 'Invalid email or password.',
    EMAIL_ALREADY_EXISTS: 'An account with this email already exists.'
  };
  
  // Success Messages
  export const SUCCESS_MESSAGES = {
    SUBMISSION_SUCCESS: 'Your response has been submitted successfully!',
    PROFILE_UPDATED: 'Profile updated successfully!',
    PASSWORD_CHANGED: 'Password changed successfully!',
    EXERCISE_COMPLETED: 'Exercise completed! Great job!',
    ACHIEVEMENT_UNLOCKED: 'New achievement unlocked!'
  };
  
  // Local Storage Keys
  export const STORAGE_KEYS = {
    USER_DATA: 'exampulse_user_data',
    AUTH_TOKEN: 'exampulse_auth_token',
    PROGRESS_DATA: 'exampulse_progress_data',
    SETTINGS: 'exampulse_settings',
    OFFLINE_DATA: 'exampulse_offline_data'
  };
  
  // App Configuration
  export const APP_CONFIG = {
    MAX_FILE_SIZE: 10 * 1024 * 1024, // 10MB
    SUPPORTED_AUDIO_FORMATS: ['audio/wav', 'audio/mp3', 'audio/m4a'],
    SUPPORTED_IMAGE_FORMATS: ['image/jpeg', 'image/png', 'image/gif'],
    MAX_GROUP_MEMBERS: 10,
    SESSION_TIMEOUT: 30 * 60 * 1000, // 30 minutes
    AUTO_SAVE_INTERVAL: 30 * 1000, // 30 seconds
    MAX_OFFLINE_STORAGE: 50 * 1024 * 1024 // 50MB
  };
  
  // Feature Flags
  export const FEATURE_FLAGS = {
    AI_EVALUATION: true,
    COLLABORATION: true,
    GAMIFICATION: true,
    OFFLINE_MODE: true,
    PROGRESS_ANALYTICS: true,
    PREMIUM_FEATURES: false
  };
  
  export default {
    API_ENDPOINTS,
    BAND_SCORES,
    EXERCISE_TYPES,
    DIFFICULTY,
    QUESTION_TYPES,
    TIME_LIMITS,
    WRITING_CRITERIA,
    SPEAKING_CRITERIA,
    ERROR_MESSAGES,
    SUCCESS_MESSAGES,
    STORAGE_KEYS,
    APP_CONFIG,
    FEATURE_FLAGS
  };