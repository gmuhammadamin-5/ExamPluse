// Supported languages
export const SUPPORTED_LANGUAGES = {
    EN: { code: 'en', name: 'English', nativeName: 'English', flag: '🇺🇸' },
    UZ: { code: 'uz', name: 'Uzbek', nativeName: 'Oʻzbekcha', flag: '🇺🇿' },
    RU: { code: 'ru', name: 'Russian', nativeName: 'Русский', flag: '🇷🇺' },
    ES: { code: 'es', name: 'Spanish', nativeName: 'Español', flag: '🇪🇸' },
    FR: { code: 'fr', name: 'French', nativeName: 'Français', flag: '🇫🇷' },
    DE: { code: 'de', name: 'German', nativeName: 'Deutsch', flag: '🇩🇪' },
    ZH: { code: 'zh', name: 'Chinese', nativeName: '中文', flag: '🇨🇳' },
    AR: { code: 'ar', name: 'Arabic', nativeName: 'العربية', flag: '🇸🇦' }
  };
  
  // English translations (base language)
  export const TRANSLATIONS = {
    en: {
      // Navigation
      nav: {
        home: 'Home',
        practice: 'Practice',
        mockTests: 'Mock Tests',
        studyGroups: 'Study Groups',
        progress: 'Progress',
        profile: 'Profile'
      },
      
      // Common
      common: {
        loading: 'Loading...',
        saving: 'Saving...',
        submitting: 'Submitting...',
        error: 'Error',
        success: 'Success',
        warning: 'Warning',
        retry: 'Retry',
        cancel: 'Cancel',
        confirm: 'Confirm',
        delete: 'Delete',
        edit: 'Edit',
        save: 'Save',
        next: 'Next',
        previous: 'Previous',
        finish: 'Finish',
        start: 'Start',
        pause: 'Pause',
        resume: 'Resume',
        skip: 'Skip'
      },
      
      // Auth
      auth: {
        login: 'Login',
        logout: 'Logout',
        register: 'Register',
        email: 'Email',
        password: 'Password',
        confirmPassword: 'Confirm Password',
        forgotPassword: 'Forgot Password?',
        noAccount: "Don't have an account?",
        hasAccount: 'Already have an account?',
        loginSuccess: 'Logged in successfully!',
        logoutSuccess: 'Logged out successfully!',
        registerSuccess: 'Account created successfully!'
      },
      
      // Practice Sections
      sections: {
        listening: 'Listening',
        reading: 'Reading',
        writing: 'Writing',
        speaking: 'Speaking',
        vocabulary: 'Vocabulary',
        grammar: 'Grammar'
      },
      
      // Exercise Types
      exerciseTypes: {
        multiple_choice: 'Multiple Choice',
        form_completion: 'Form Completion',
        map_labeling: 'Map Labeling',
        note_completion: 'Note Completion',
        true_false_not_given: 'True/False/Not Given',
        matching_headings: 'Matching Headings',
        sentence_completion: 'Sentence Completion',
        summary_completion: 'Summary Completion',
        essay: 'Essay',
        letter: 'Letter',
        report: 'Report'
      },
      
      // Instructions
      instructions: {
        listening: 'Listen to the audio and answer the questions below.',
        reading: 'Read the passage and answer the questions below.',
        writing_task_1: 'Write at least 150 words describing the visual information.',
        writing_task_2: 'Write at least 250 words discussing the topic.',
        speaking_part_1: 'Answer the questions about yourself.',
        speaking_part_2: 'Speak for 1-2 minutes on the topic card.',
        speaking_part_3: 'Discuss the topic in more depth.'
      },
      
      // Feedback
      feedback: {
        excellent: 'Excellent!',
        good: 'Good job!',
        average: 'Not bad!',
        needs_improvement: 'Needs improvement',
        strengths: 'Strengths',
        weaknesses: 'Areas for improvement',
        suggestions: 'Suggestions',
        band_score: 'Band Score',
        time_spent: 'Time Spent',
        words_written: 'Words Written'
      },
      
      // Progress
      progress: {
        overall: 'Overall Progress',
        listening: 'Listening Progress',
        reading: 'Reading Progress',
        writing: 'Writing Progress',
        speaking: 'Speaking Progress',
        current_level: 'Current Level',
        target_score: 'Target Score',
        study_time: 'Study Time',
        exercises_completed: 'Exercises Completed',
        streak: 'Day Streak'
      },
      
      // Gamification
      gamification: {
        points: 'Points',
        achievements: 'Achievements',
        rewards: 'Rewards',
        level: 'Level',
        streak: 'Streak',
        unlock_achievement: 'Achievement Unlocked!',
        earn_points: 'You earned {{points}} points!',
        daily_login: 'Daily Login Bonus'
      },
      
      // Collaboration
      collaboration: {
        study_groups: 'Study Groups',
        live_sessions: 'Live Sessions',
        group_chat: 'Group Chat',
        peer_review: 'Peer Review',
        create_group: 'Create Group',
        join_group: 'Join Group',
        invite_friends: 'Invite Friends',
        share_progress: 'Share Progress'
      },
      
      // Settings
      settings: {
        language: 'Language',
        notifications: 'Notifications',
        privacy: 'Privacy',
        help: 'Help',
        about: 'About',
        dark_mode: 'Dark Mode',
        auto_save: 'Auto Save',
        offline_mode: 'Offline Mode'
      },
      
      // Error Messages
      errors: {
        network: 'Network connection failed. Please check your internet connection.',
        submission: 'Failed to submit your response. Please try again.',
        audio: 'Audio recording failed. Please check your microphone permissions.',
        file_size: 'File size too large. Maximum size is {{size}}MB.',
        invalid_email: 'Please enter a valid email address.',
        weak_password: 'Password must be at least 8 characters long.',
        password_mismatch: 'Passwords do not match.'
      }
    },
    
    // Uzbek translations
    uz: {
      nav: {
        home: 'Bosh Sahifa',
        practice: 'Mashqlar',
        mockTests: 'Mock Testlar',
        studyGroups: 'Oʻrganish Guruhlari',
        progress: 'Rivojlanish',
        profile: 'Profil'
      },
      
      common: {
        loading: 'Yuklanmoqda...',
        saving: 'Saqlanmoqda...',
        submitting: 'Yuborilmoqda...',
        error: 'Xato',
        success: 'Muvaffaqiyat',
        warning: 'Ogohlantirish',
        retry: 'Qayta urinish',
        cancel: 'Bekor qilish',
        confirm: 'Tasdiqlash',
        delete: 'Oʻchirish',
        edit: 'Tahrirlash',
        save: 'Saqlash',
        next: 'Keyingi',
        previous: 'Oldingi',
        finish: 'Tugatish',
        start: 'Boshlash',
        pause: 'Pauza',
        resume: 'Davom etish',
        skip: 'Oʻtkazib yuborish'
      },
      
      auth: {
        login: 'Kirish',
        logout: 'Chiqish',
        register: 'Roʻyxatdan oʻtish',
        email: 'Elektron pochta',
        password: 'Parol',
        confirmPassword: 'Parolni tasdiqlash',
        forgotPassword: 'Parolni unutdingizmi?',
        noAccount: "Hisobingiz yoʻqmi?",
        hasAccount: 'Hisobingiz bormi?',
        loginSuccess: 'Muvaffaqiyatli kirdingiz!',
        logoutSuccess: 'Muvaffaqiyatli chiqdingiz!',
        registerSuccess: 'Hisob muvaffaqiyatli yaratildi!'
      },
      
      sections: {
        listening: 'Listening',
        reading: 'Reading',
        writing: 'Writing',
        speaking: 'Speaking',
        vocabulary: 'Vocabulary',
        grammar: 'Grammar'
      },
      
      exerciseTypes: {
        multiple_choice: 'Koʻp tanlov',
        form_completion: 'Formani toʻldirish',
        map_labeling: 'Xaritani belgilash',
        note_completion: 'Eslatmani toʻldirish',
        true_false_not_given: 'Rost/Yolgʻiz/Berilmagan',
        matching_headings: 'Sarlavhalarni moslashtirish',
        sentence_completion: 'Gapni toʻldirish',
        summary_completion: 'Xulosani toʻldirish',
        essay: 'Insho',
        letter: 'Xat',
        report: 'Hisobot'
      },
      
      instructions: {
        listening: 'Audioni tinglang va quyidagi savollarga javob bering.',
        reading: 'Matnni oʻqing va quyidagi savollarga javob bering.',
        writing_task_1: 'Vizual maʼlumotni tasvirlab berish uchun kamida 150 soʻzdan yozing.',
        writing_task_2: 'Mavzuni muhokama qilish uchun kamida 250 soʻzdan yozing.',
        speaking_part_1: 'Oʻzingiz haqingizdagi savollarga javob bering.',
        speaking_part_2: 'Mavzu kartasiga koʻra 1-2 daqiqa davomida gapiring.',
        speaking_part_3: 'Mavzuni chuqurroq muhokama qiling.'
      },
      
      feedback: {
        excellent: 'Aʼlo!',
        good: 'Yaxshi ish!',
        average: 'Yomon emas!',
        needs_improvement: 'Yaxshilash kerak',
        strengths: 'Kuchli tomonlari',
        weaknesses: 'Yaxshilanishi kerak boʻlgan joylari',
        suggestions: 'Takliflar',
        band_score: 'Band Ball',
        time_spent: 'Sarflangan Vaqt',
        words_written: 'Yozilgan Soʻzlar'
      },
      
      progress: {
        overall: 'Umumiy Rivojlanish',
        listening: 'Listening Rivojlanishi',
        reading: 'Reading Rivojlanishi',
        writing: 'Writing Rivojlanishi',
        speaking: 'Speaking Rivojlanishi',
        current_level: 'Joriy Daraja',
        target_score: 'Maqsadli Ball',
        study_time: 'Oʻqish Vaqti',
        exercises_completed: 'Bajarilgan Mashqlar',
        streak: 'Kunlar Ketma-ketligi'
      },
      
      gamification: {
        points: 'Ballar',
        achievements: 'Yutuqlar',
        rewards: 'Mukofotlar',
        level: 'Daraja',
        streak: 'Ketma-ketlik',
        unlock_achievement: 'Yutuq ochildi!',
        earn_points: 'Siz {{points}} ball qoʻlga kiritdingiz!',
        daily_login: 'Kunlik Kirish Bonus'
      },
      
      collaboration: {
        study_groups: 'Oʻrganish Guruhlari',
        live_sessions: 'Jonli Sessiyalar',
        group_chat: 'Guruh Chat',
        peer_review: 'Tenglar Koʻrib Chiqishi',
        create_group: 'Guruh Yaratish',
        join_group: 'Guruhga Qoʻshilish',
        invite_friends: 'Doʻstlarni Taklif Qilish',
        share_progress: 'Rivojlanishni Ulashish'
      },
      
      settings: {
        language: 'Til',
        notifications: 'Bildirishnomalar',
        privacy: 'Maxfiylik',
        help: 'Yordam',
        about: 'Dastur Haqida',
        dark_mode: 'Qorongʻu Rejim',
        auto_save: 'Avto Saqlash',
        offline_mode: 'Oflayn Rejim'
      },
      
      errors: {
        network: 'Internet aloqasi mavjud emas. Iltimos, internetingizni tekshiring.',
        submission: 'Javobingizni yuborish muvaffaqiyatsiz tugadi. Iltimos, qayta urinib koʻring.',
        audio: 'Audio yozib olish muvaffaqiyatsiz tugadi. Iltimos, mikrofoningiz ruxsatlarini tekshiring.',
        file_size: 'Fayl hajmi juda katta. Maksimal hajm {{size}}MB.',
        invalid_email: 'Iltimos, toʻgʻri elektron pochta manzilini kiriting.',
        weak_password: 'Parol kamida 8 ta belgidan iborat boʻlishi kerak.',
        password_mismatch: 'Parollar mos kelmadi.'
      }
    }
  };
  
  // Localization utility functions
  export const localizationUtils = {
    // Get current language from localStorage or browser
    getCurrentLanguage() {
      const saved = localStorage.getItem('exampulse_language');
      if (saved && SUPPORTED_LANGUAGES[saved.toUpperCase()]) {
        return saved;
      }
      
      const browserLang = navigator.language.split('-')[0];
      return SUPPORTED_LANGUAGES[browserLang.toUpperCase()] ? browserLang : 'en';
    },
    
    // Set current language
    setCurrentLanguage(languageCode) {
      if (SUPPORTED_LANGUAGES[languageCode.toUpperCase()]) {
        localStorage.setItem('exampulse_language', languageCode);
        window.location.reload(); // Refresh to apply language changes
      }
    },
    
    // Get translation for key
    t(key, variables = {}) {
      const lang = this.getCurrentLanguage();
      const keys = key.split('.');
      let value = TRANSLATIONS[lang] || TRANSLATIONS.en;
      
      for (const k of keys) {
        value = value[k];
        if (value === undefined) {
          // Fallback to English
          value = TRANSLATIONS.en;
          for (const k of keys) {
            value = value[k];
            if (value === undefined) return key;
          }
          break;
        }
      }
      
      // Replace variables in string
      if (typeof value === 'string') {
        return value.replace(/\{\{(\w+)\}\}/g, (match, variable) => {
          return variables[variable] !== undefined ? variables[variable] : match;
        });
      }
      
      return value || key;
    },
    
    // Format numbers based on locale
    formatNumber(number) {
      const lang = this.getCurrentLanguage();
      return new Intl.NumberFormat(lang).format(number);
    },
    
    // Format dates based on locale
    formatDate(date, options = {}) {
      const lang = this.getCurrentLanguage();
      const defaultOptions = {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      };
      
      return new Intl.DateTimeFormat(lang, { ...defaultOptions, ...options }).format(new Date(date));
    },
    
    // Format time based on locale
    formatTime(time, options = {}) {
      const lang = this.getCurrentLanguage();
      const defaultOptions = {
        hour: '2-digit',
        minute: '2-digit'
      };
      
      return new Intl.DateTimeFormat(lang, { ...defaultOptions, ...options }).format(new Date(time));
    },
    
    // Get direction for language (LTR/RTL)
    getTextDirection() {
      const lang = this.getCurrentLanguage();
      return ['ar', 'he'].includes(lang) ? 'rtl' : 'ltr';
    }
  };
  
  // React hook for localization (to be used in components)
  export const useLocalization = () => {
    return {
      t: localizationUtils.t,
      currentLanguage: localizationUtils.getCurrentLanguage(),
      setLanguage: localizationUtils.setCurrentLanguage,
      supportedLanguages: SUPPORTED_LANGUAGES,
      formatNumber: localizationUtils.formatNumber,
      formatDate: localizationUtils.formatDate,
      formatTime: localizationUtils.formatTime,
      direction: localizationUtils.getTextDirection()
    };
  };
  
  export default localizationUtils;