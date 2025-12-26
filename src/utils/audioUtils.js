// Audio recording and processing utilities
export class AudioRecorder {
    constructor() {
      this.mediaRecorder = null;
      this.audioChunks = [];
      this.stream = null;
      this.isRecording = false;
      this.recordingStartTime = null;
    }
  
    // Check if browser supports audio recording
    static isSupported() {
      return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
    }
  
    // Get available audio devices
    static async getAudioDevices() {
      try {
        await navigator.mediaDevices.getUserMedia({ audio: true });
        const devices = await navigator.mediaDevices.enumerateDevices();
        return devices.filter(device => device.kind === 'audioinput');
      } catch (error) {
        console.error('Error getting audio devices:', error);
        return [];
      }
    }
  
    // Start audio recording
    async startRecording(constraints = {}) {
      try {
        const defaultConstraints = {
          audio: {
            channelCount: 1,
            sampleRate: 44100,
            sampleSize: 16,
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true
          },
          ...constraints
        };
  
        this.stream = await navigator.mediaDevices.getUserMedia(defaultConstraints);
        this.mediaRecorder = new MediaRecorder(this.stream);
        this.audioChunks = [];
        this.isRecording = true;
        this.recordingStartTime = Date.now();
  
        this.mediaRecorder.ondataavailable = (event) => {
          if (event.data.size > 0) {
            this.audioChunks.push(event.data);
          }
        };
  
        this.mediaRecorder.start(1000); // Collect data every second
        
        return true;
      } catch (error) {
        console.error('Error starting recording:', error);
        throw new Error(`Recording failed: ${error.message}`);
      }
    }
  
    // Stop audio recording
    async stopRecording() {
      return new Promise((resolve, reject) => {
        if (!this.mediaRecorder || !this.isRecording) {
          reject(new Error('No active recording'));
          return;
        }
  
        this.mediaRecorder.onstop = () => {
          const recordingDuration = Date.now() - this.recordingStartTime;
          const audioBlob = new Blob(this.audioChunks, { type: 'audio/wav' });
          
          this.cleanup();
          
          resolve({
            blob: audioBlob,
            duration: recordingDuration,
            url: URL.createObjectURL(audioBlob)
          });
        };
  
        this.mediaRecorder.onerror = (event) => {
          this.cleanup();
          reject(new Error(`Recording error: ${event.error}`));
        };
  
        this.mediaRecorder.stop();
        this.isRecording = false;
      });
    }
  
    // Pause recording
    pauseRecording() {
      if (this.mediaRecorder && this.isRecording && this.mediaRecorder.state === 'recording') {
        this.mediaRecorder.pause();
      }
    }
  
    // Resume recording
    resumeRecording() {
      if (this.mediaRecorder && this.isRecording && this.mediaRecorder.state === 'paused') {
        this.mediaRecorder.resume();
      }
    }
  
    // Cleanup resources
    cleanup() {
      if (this.stream) {
        this.stream.getTracks().forEach(track => track.stop());
        this.stream = null;
      }
      
      this.mediaRecorder = null;
      this.audioChunks = [];
      this.isRecording = false;
      this.recordingStartTime = null;
    }
  
    // Get recording state
    getRecordingState() {
      return {
        isRecording: this.isRecording,
        duration: this.recordingStartTime ? Date.now() - this.recordingStartTime : 0,
        state: this.mediaRecorder?.state || 'inactive'
      };
    }
  }
  
  // Audio analysis utilities
  export const audioAnalysisUtils = {
    // Calculate audio volume level
    calculateVolume(audioBuffer, sampleRate) {
      const buffer = audioBuffer.getChannelData(0);
      let sum = 0;
      
      for (let i = 0; i < buffer.length; i++) {
        sum += buffer[i] * buffer[i];
      }
      
      const rms = Math.sqrt(sum / buffer.length);
      const volume = Math.max(0, Math.min(1, rms * Math.sqrt(2)));
      
      return volume;
    },
  
    // Detect speech segments in audio
    detectSpeechSegments(audioBuffer, threshold = 0.01, minSilenceDuration = 500) {
      const buffer = audioBuffer.getChannelData(0);
      const sampleRate = audioBuffer.sampleRate;
      const minSilenceSamples = (minSilenceDuration / 1000) * sampleRate;
      
      const segments = [];
      let inSpeech = false;
      let speechStart = 0;
      
      for (let i = 0; i < buffer.length; i++) {
        const amplitude = Math.abs(buffer[i]);
        
        if (amplitude > threshold && !inSpeech) {
          inSpeech = true;
          speechStart = i;
        } else if (amplitude <= threshold && inSpeech) {
          // Check if this is a significant silence
          let silenceCount = 0;
          for (let j = i; j < Math.min(i + minSilenceSamples, buffer.length); j++) {
            if (Math.abs(buffer[j]) <= threshold) {
              silenceCount++;
            } else {
              break;
            }
          }
          
          if (silenceCount >= minSilenceSamples) {
            inSpeech = false;
            segments.push({
              start: speechStart / sampleRate,
              end: i / sampleRate,
              duration: (i - speechStart) / sampleRate
            });
          }
        }
      }
      
      // Handle case where speech continues until end
      if (inSpeech) {
        segments.push({
          start: speechStart / sampleRate,
          end: buffer.length / sampleRate,
          duration: (buffer.length - speechStart) / sampleRate
        });
      }
      
      return segments;
    },
  
    // Calculate speaking rate (words per minute)
    calculateSpeakingRate(transcript, audioDuration) {
      const wordCount = transcript.trim().split(/\s+/).length;
      const minutes = audioDuration / 60;
      return minutes > 0 ? Math.round(wordCount / minutes) : 0;
    },
  
    // Detect filler words
    detectFillerWords(transcript, fillerWords = ['um', 'uh', 'like', 'you know', 'actually']) {
      const words = transcript.toLowerCase().split(/\s+/);
      const fillerCount = {};
      
      fillerWords.forEach(filler => {
        const count = words.filter(word => word === filler.toLowerCase()).length;
        if (count > 0) {
          fillerCount[filler] = count;
        }
      });
      
      return fillerCount;
    },
  
    // Analyze pronunciation clarity (basic implementation)
    analyzePronunciation(audioBuffer, expectedWords) {
      // This is a simplified implementation
      // In a real app, this would use speech recognition and comparison
      const segments = this.detectSpeechSegments(audioBuffer);
      const clarityScore = Math.min(1, segments.length / expectedWords.length);
      
      return {
        score: clarityScore,
        segments: segments.length,
        recommendation: clarityScore > 0.7 ? 
          'Good pronunciation clarity' : 
          'Try to speak more clearly and distinctly'
      };
    }
  };
  
  // Audio playback utilities
  export class AudioPlayer {
    constructor() {
      this.audioContext = null;
      this.audioBuffer = null;
      this.source = null;
      this.isPlaying = false;
      this.startTime = 0;
      this.pauseTime = 0;
      this.onPlayCallback = null;
      this.onPauseCallback = null;
      this.onEndCallback = null;
      this.onTimeUpdateCallback = null;
    }
  
    // Initialize audio context
    async init() {
      if (!this.audioContext) {
        this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
      }
      return this.audioContext;
    }
  
    // Load audio from blob or URL
    async loadAudio(audioSource) {
      await this.init();
      
      try {
        let arrayBuffer;
        
        if (audioSource instanceof Blob) {
          arrayBuffer = await audioSource.arrayBuffer();
        } else if (typeof audioSource === 'string') {
          const response = await fetch(audioSource);
          arrayBuffer = await response.arrayBuffer();
        } else {
          throw new Error('Unsupported audio source');
        }
        
        this.audioBuffer = await this.audioContext.decodeAudioData(arrayBuffer);
        return this.audioBuffer;
      } catch (error) {
        console.error('Error loading audio:', error);
        throw error;
      }
    }
  
    // Play audio
    async play() {
      if (!this.audioBuffer) {
        throw new Error('No audio loaded');
      }
  
      await this.init();
      
      if (this.audioContext.state === 'suspended') {
        await this.audioContext.resume();
      }
  
      this.source = this.audioContext.createBufferSource();
      this.source.buffer = this.audioBuffer;
      this.source.connect(this.audioContext.destination);
  
      this.source.onended = () => {
        this.isPlaying = false;
        this.startTime = 0;
        this.pauseTime = 0;
        if (this.onEndCallback) this.onEndCallback();
      };
  
      const startOffset = this.pauseTime;
      this.source.start(0, startOffset);
      this.startTime = this.audioContext.currentTime - startOffset;
      this.isPlaying = true;
  
      if (this.onPlayCallback) this.onPlayCallback();
  
      // Start time updates
      this.startTimeUpdates();
    }
  
    // Pause audio
    pause() {
      if (this.source && this.isPlaying) {
        this.source.stop();
        this.pauseTime = this.audioContext.currentTime - this.startTime;
        this.isPlaying = false;
        
        if (this.onPauseCallback) this.onPauseCallback();
        this.stopTimeUpdates();
      }
    }
  
    // Stop audio
    stop() {
      if (this.source) {
        this.source.stop();
      }
      
      this.isPlaying = false;
      this.startTime = 0;
      this.pauseTime = 0;
      
      this.stopTimeUpdates();
    }
  
    // Seek to specific time
    seek(time) {
      const wasPlaying = this.isPlaying;
      
      if (wasPlaying) {
        this.pause();
      }
      
      this.pauseTime = time;
      
      if (wasPlaying) {
        this.play();
      }
    }
  
    // Get current time
    getCurrentTime() {
      if (this.isPlaying && this.audioContext) {
        return this.audioContext.currentTime - this.startTime;
      }
      return this.pauseTime;
    }
  
    // Get duration
    getDuration() {
      return this.audioBuffer ? this.audioBuffer.duration : 0;
    }
  
    // Start time update interval
    startTimeUpdates() {
      this.stopTimeUpdates();
      
      this.timeUpdateInterval = setInterval(() => {
        if (this.onTimeUpdateCallback) {
          this.onTimeUpdateCallback(this.getCurrentTime(), this.getDuration());
        }
      }, 100);
    }
  
    // Stop time update interval
    stopTimeUpdates() {
      if (this.timeUpdateInterval) {
        clearInterval(this.timeUpdateInterval);
        this.timeUpdateInterval = null;
      }
    }
  
    // Set callbacks
    onPlay(callback) {
      this.onPlayCallback = callback;
    }
  
    onPause(callback) {
      this.onPauseCallback = callback;
    }
  
    onEnd(callback) {
      this.onEndCallback = callback;
    }
  
    onTimeUpdate(callback) {
      this.onTimeUpdateCallback = callback;
    }
  
    // Cleanup
    cleanup() {
      this.stop();
      this.stopTimeUpdates();
      
      if (this.audioContext) {
        this.audioContext.close();
        this.audioContext = null;
      }
      
      this.audioBuffer = null;
      this.source = null;
    }
  }
  
  // Audio visualization utilities
  export const audioVisualizationUtils = {
    // Create waveform visualization
    createWaveform(canvas, audioBuffer, options = {}) {
      const ctx = canvas.getContext('2d');
      const width = canvas.width;
      const height = canvas.height;
      
      const {
        foregroundColor = '#4F46E5',
        backgroundColor = '#F3F4F6',
        progressColor = '#818CF8'
      } = options;
  
      // Clear canvas
      ctx.fillStyle = backgroundColor;
      ctx.fillRect(0, 0, width, height);
  
      if (!audioBuffer) return;
  
      const data = audioBuffer.getChannelData(0);
      const step = Math.ceil(data.length / width);
      const amp = height / 2;
  
      // Draw waveform
      ctx.beginPath();
      ctx.moveTo(0, amp);
      
      for (let i = 0; i < width; i++) {
        let min = 1.0;
        let max = -1.0;
  
        for (let j = 0; j < step; j++) {
          const datum = data[(i * step) + j];
          if (datum < min) min = datum;
          if (datum > max) max = datum;
        }
  
        ctx.lineTo(i, (1 + min) * amp);
        ctx.lineTo(i, (1 + max) * amp);
      }
  
      ctx.strokeStyle = foregroundColor;
      ctx.lineWidth = 1;
      ctx.stroke();
    },
  
    // Create frequency spectrum visualization
    createFrequencySpectrum(analyser, canvas, options = {}) {
      const ctx = canvas.getContext('2d');
      const width = canvas.width;
      const height = canvas.height;
      
      const {
        gradientColors = ['#00FF00', '#FFFF00', '#FF0000'],
        barWidth = 2,
        barSpacing = 1
      } = options;
  
      const bufferLength = analyser.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);
      
      function draw() {
        requestAnimationFrame(draw);
        
        analyser.getByteFrequencyData(dataArray);
  
        ctx.fillStyle = 'rgb(0, 0, 0)';
        ctx.fillRect(0, 0, width, height);
  
        const barCount = Math.floor(width / (barWidth + barSpacing));
        const barStep = Math.floor(bufferLength / barCount);
  
        for (let i = 0; i < barCount; i++) {
          const value = dataArray[i * barStep];
          const barHeight = (value / 255) * height;
  
          // Create gradient
          const gradient = ctx.createLinearGradient(0, height - barHeight, 0, height);
          gradientColors.forEach((color, index) => {
            gradient.addColorStop(index / (gradientColors.length - 1), color);
          });
  
          ctx.fillStyle = gradient;
          ctx.fillRect(
            i * (barWidth + barSpacing),
            height - barHeight,
            barWidth,
            barHeight
          );
        }
      }
  
      draw();
    }
  };
  
  // Export main utilities
  export default {
    AudioRecorder,
    AudioPlayer,
    audioAnalysisUtils,
    audioVisualizationUtils
  };