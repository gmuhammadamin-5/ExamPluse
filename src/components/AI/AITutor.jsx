import React, { useState, useRef, useEffect } from 'react';

const useMobile = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  return isMobile;
};

const AITutor = () => {
  const [conversation, setConversation] = useState([
    {
      type: 'ai',
      text: "🎯 **Welcome to Your Advanced IELTS AI Tutor!**\n\nI'm your comprehensive IELTS expert with deep knowledge across all test components. I can assist you with:\n\n📝 **Writing Mastery** - Essay structure, task response, vocabulary enhancement\n🎤 **Speaking Excellence** - Fluency, pronunciation, strategic responses  \n📖 **Reading Strategies** - Skimming, scanning, complex analysis\n👂 **Listening Skills** - Prediction, note-taking, accent adaptation\n📊 **Test Strategies** - Time management, band score improvement\n\nI'm here to provide detailed, personalized guidance for any IELTS-related question. What would you like to work on today? 🚀",
      timestamp: new Date(),
      id: Date.now()
    }
  ]);
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [userLevel, setUserLevel] = useState('intermediate');
  const [currentSkill, setCurrentSkill] = useState('');
  const messagesEndRef = useRef(null);
  const isMobile = useMobile();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [conversation]);

  const simulateTyping = async (text, callback) => {
    setIsTyping(true);
    const characters = text.split('');
    let currentText = '';
    
    for (let i = 0; i < characters.length; i++) {
      currentText += characters[i];
      callback(currentText);
      await new Promise(resolve => setTimeout(resolve, 3));
    }
    setIsTyping(false);
  };

  // Kengaytirilgan savol tahlili
  const analyzeQuestionComplexity = (question) => {
    const words = question.toLowerCase().split(' ');
    const complexIndicators = [
      'structure', 'coherence', 'cohesion', 'lexical', 'grammar',
      'band', 'criteria', 'template', 'framework', 'methodology',
      'advanced', 'complex', 'sophisticated', 'nuanced', 'technical'
    ];
    
    const complexityScore = complexIndicators.filter(indicator => 
      words.includes(indicator)
    ).length;
    
    return complexityScore >= 2 ? 'advanced' : complexityScore === 1 ? 'intermediate' : 'beginner';
  };

  // Writing Feedback funksiyasi
  const getWritingFeedback = (question, level) => {
    const complexity = analyzeQuestionComplexity(question);
    
    const responses = {
      beginner: {
        structure: `## 📝 Essay Structure Guide (Band 6-7)

### Basic 4-Paragraph Structure:
**Introduction (2-3 sentences)**
• Paraphrase the question
• State your opinion clearly

**Body Paragraph 1 (5-6 sentences)**
• Main idea + explanation
• Simple example
• Connect to your opinion

**Body Paragraph 2 (5-6 sentences)**
• Second main idea
• Another example
• Further explanation

**Conclusion (2-3 sentences)**
• Restate your opinion
• Summarize main points

💡 **Tip**: Practice this structure with different topics daily.`,

        vocabulary: `## 📚 Essential Vocabulary (Band 6)

### Academic Words for Essays:
**Instead of "good"**: beneficial, advantageous, positive
**Instead of "bad"**: detrimental, negative, disadvantageous
**Instead of "important"**: crucial, significant, vital
**Instead of "many"**: numerous, various, multiple

### Linking Words:
• **Addition**: furthermore, moreover, additionally
• **Contrast**: however, on the other hand, whereas
• **Result**: therefore, consequently, as a result

🎯 **Practice**: Learn 5 new words every day and use them in sentences.`,

        taskResponse: `## ✅ Task Achievement Guide

### Understanding Different Question Types:
**Opinion Essays**: "Do you agree or disagree?"
• Take a clear position
• Support with reasons

**Discussion Essays**: "Discuss both views and give your opinion"
• Present both sides fairly
• State your preferred view

**Problem-Solution**: "What problems and solutions?"
• Identify 2-3 problems
• Suggest practical solutions

**Two-part Questions**: Answer both parts completely`,

        advanced: `## 🚀 Advanced Writing Techniques

### Band 8+ Requirements:
**Complex Sentence Structures**:
• Use relative clauses: "The government, which is responsible for..."
• Conditional sentences: "Were this trend to continue..."
• Inversion: "Not only does this improve..., but it also..."

**Sophisticated Vocabulary**:
• **Instead of "increase"**: proliferate, escalate, surge
• **Instead of "decrease"**: diminish, dwindle, plummet
• **Instead of "important"**: paramount, imperative, indispensable

**Cohesive Devices**:
• "Notwithstanding these arguments,..."
• "In light of this evidence,..."
• "This phenomenon can be attributed to..."`
      },

      intermediate: {
        structure: `## 📝 Intermediate Essay Structure (Band 7)

### Refined 4-Paragraph Approach:
**Introduction**:
• General statement + paraphrased question
• Clear thesis statement with your position

**Body Paragraph 1**:
• Topic sentence with main idea
• Explanation and development
• Specific, relevant example
• Analysis linking to thesis

**Body Paragraph 2**:
• Alternative perspective or second main idea
• Detailed explanation
• Concrete example
• Critical analysis

**Conclusion**:
• Restate thesis in different words
• Summarize key arguments
• Final thought or recommendation

💡 **Pro Tip**: Spend 5 minutes planning before writing.`,

        vocabulary: `## 📚 Academic Vocabulary (Band 7)

### Advanced Lexical Resource:
**Economic terms**: sustainable development, economic prosperity, financial stability
**Social terms**: social cohesion, cultural diversity, societal norms
**Environmental terms**: ecological footprint, climate change, environmental degradation

### Collocations:
• **Make**: make progress, make arrangements, make decisions
• **Do**: do research, do homework, do business
• **Have**: have an impact, have access, have potential

🎯 **Exercise**: Create vocabulary maps for common IELTS topics.`,

        coherence: `## 🔗 Coherence & Cohesion (Band 7+)

### Paragraph Linking:
**Between paragraphs**:
• "Having considered X, it is also important to examine Y..."
• "While the previous paragraph discussed A, this section will explore B..."

**Within paragraphs**:
• "This is further evidenced by..."
• "A prime example of this can be seen in..."
• "Consequently, this leads to..."

### Reference Words**:
• "This phenomenon..." (referring back)
• "Such developments..." (connecting ideas)
• "The former... the latter..." (comparing points)`
      },

      advanced: {
        structure: `## 📝 Advanced Essay Architecture (Band 8+)

### Sophisticated Structure:
**Introduction**:
• Hook: Engaging opening statement
• Context: Background information
• Thesis: Nuanced position with scope

**Body Paragraph 1**:
• Complex topic sentence
• Multi-layered explanation
• Authoritative evidence/examples
• Critical analysis and synthesis

**Body Paragraph 2**:
• Counter-argument or alternative view
• Refutation or qualification
• Integrated examples
• Sophisticated analysis

**Body Paragraph 3** (optional):
• Additional perspective
• Further development
• Complex reasoning

**Conclusion**:
• Synthesized summary
• Broader implications
• Thought-provoking closing

💡 **Master Tip**: Vary sentence length and structure for rhythm.`,

        style: `## ✍️ Academic Style & Register

### Formal Academic Language:
**Avoid contractions**: do not → don't
**Formal vocabulary**: children → offspring, buy → purchase
**Impersonal constructions**: "It can be argued that..." rather than "I think"

### Hedging Language**:
• "The evidence suggests that..."
• "It could be inferred that..."
• "This appears to indicate..."

### Authoritative Tone**:
• "Research consistently demonstrates..."
• "Experts in the field maintain..."
• "Statistical evidence confirms..."`,

        analysis: `## 🔍 Critical Analysis Skills

### Developing Arguments:
**Depth over breadth**: Explore fewer points in greater detail
**Critical evaluation**: Question assumptions and evidence
**Synthesis**: Connect different ideas and perspectives

### Example Integration**:
• "A case in point is the implementation of..."
• "This is exemplified by the situation in..."
• "Statistical data from... substantiates this view"`
      }
    };

    // Determine which aspect of writing is being asked about
    if (question.includes('structure') || question.includes('paragraph') || question.includes('organize')) {
      return responses[level].structure;
    } else if (question.includes('vocabulary') || question.includes('word') || question.includes('lexical')) {
      return responses[level].vocabulary;
    } else if (question.includes('coherence') || question.includes('cohesion') || question.includes('link')) {
      return responses[level].coherence || responses[level].structure;
    } else if (question.includes('task') || question.includes('response') || question.includes('question')) {
      return responses[level].taskResponse || responses[level].structure;
    } else {
      return complexity === 'advanced' ? responses[level].advanced || responses[level].structure : responses[level].structure;
    }
  };

  // Speaking Guidance funksiyasi
  const getSpeakingGuidance = (question, level) => {
    const responses = {
      beginner: {
        fluency: `## 🎤 Speaking Fluency (Band 6)

### Building Basic Fluency:
**Practice Techniques**:
• Shadowing: Repeat after native speakers
• 1-minute monologues on simple topics
• Use filler phrases naturally: "Well, let me think...", "That's an interesting question"

**Common Topics to Master**:
• Family and friends
• Hobbies and interests
• Daily routines
• Favorite places

💡 **Tip**: Record yourself and identify hesitation points.`,

        part2: `## 🗣️ Part 2 Strategy (Band 6)

### 1-Minute Preparation:
**Quick Notes Structure**:
• Introduction: Main theme
• Point 1: First idea + example
• Point 2: Second idea + example
• Point 3: Personal experience
• Conclusion: Summary + feeling

### Speaking Framework**:
• "I'd like to talk about..."
• "The first thing that comes to mind is..."
• "Another aspect worth mentioning..."
• "To give you an example..."
• "All in all, this experience taught me..."`,

        pronunciation: `## 🔊 Clear Pronunciation

### Essential Sounds:
**Problem Areas for Many Learners**:
• **Th** sounds: think, there, mother
• **V** vs **W**: very vs. well
• **R** sounds: right, very, program

### Intonation Patterns**:
• Rise for lists: "I enjoy reading, writing, and swimming..."
• Fall for completion: "That's all I wanted to say."
• Stress key words in sentences`,

        advanced: `## 🚀 Advanced Speaking Techniques

### Band 7+ Features:
**Idiomatic Language**:
• "It was a turning point in my life..."
• "I was over the moon when..."
• "It cost an arm and a leg..."

**Complex Structures**:
• Conditionals: "Had I known earlier, I would have..."
• Inversion: "Not only did I learn..., but I also..."
• Relative clauses: "The person who influenced me most..."`
      },

      intermediate: {
        fluency: `## 🎤 Intermediate Fluency (Band 7)

### Advanced Fluency Techniques:
**Cohesive Devices in Speech**:
• "On that note,..."
• "Speaking of which,..."
• "This brings me to my next point..."

**Self-correction Strategies**:
• "What I mean to say is..."
• "To put it another way..."
• "Actually, let me rephrase that..."

💡 **Practice**: Do 2-minute impromptu speeches on random topics.`,

        part3: `## 💭 Part 3 Discussion (Band 7)

### Handling Abstract Questions:
**Answer Structure**:
• Direct answer to question
• Reason and explanation
• Example or evidence
• Broader implication

**Useful Phrases**:
• "From a broader perspective,..."
• "This issue can be viewed through multiple lenses..."
• "While some argue that..., others maintain..."`,

        vocabulary: `## 📚 Speaking Vocabulary

### Topic-Specific Language:
**Technology**: digital literacy, technological advancement, cyber security
**Education**: holistic education, academic achievement, lifelong learning
**Environment**: sustainable practices, carbon footprint, eco-friendly

### Expressing Opinions**:
• "I'm inclined to believe that..."
• "It stands to reason that..."
• "I'm convinced that..."`,

        style: `## ✨ Speaking Style Development

### Natural Features of Native Speech:
**Discourse Markers**:
• "You know what I mean?"
• "Actually,..."
• "Basically,..."

**Vague Language**:
• "and stuff like that"
• "or something"
• "kind of thing"`,

        advanced: `## 🚀 Advanced Speaking Mastery

### Band 8+ Techniques:
**Hypothetical Language**:
• "Were we to consider alternative approaches..."
• "Suppose this trend continues..."
• "Imagine a scenario where..."

**Nuanced Opinions**:
• "While I generally agree, I must qualify that..."
• "The issue is more nuanced than it initially appears..."
• "There are compelling arguments on both sides..."`,

        idioms: `## 🎯 Idiomatic Excellence

### Natural Idiom Usage:
**Success & Achievement**:
• "hit the ground running"
• "go the extra mile"
• "a stepping stone"

**Challenges & Problems**:
• "a blessing in disguise"
• "weather the storm"
• "back to the drawing board"

**Recommendation**: Learn 2-3 idioms per topic area.`
      },

      advanced: {
        sophistication: `## 🎤 Advanced Speaking Sophistication (Band 8+)

### Linguistic Range and Flexibility:
**Complex Sentence Structures**:
• Mixed conditionals: "If I had studied harder, I would be working there now."
• Inversion for emphasis: "Little did I know how important this would become."
• Cleft sentences: "What really matters is the long-term impact."

**Subtlety in Expression**:
• "I'm somewhat ambivalent about this issue because..."
• "There's a grain of truth in that, however..."
• "I'd tentatively suggest that..."`,

        interaction: `## 💬 Interactive Communication

### Natural Conversation Flow:
**Follow-up Questions**:
• "Would you like me to elaborate on that?"
• "Does that answer your question?"
• "Shall I give you an example?"

**Clarification Techniques**:
• "If I understand correctly, you're asking about..."
• "To make sure I'm addressing your point..."
• "Let me rephrase to ensure clarity..."`,

        cultural: `## 🌍 Cultural References

### Appropriate Cultural Context:
**International Examples**:
• "This reminds me of the education system in Finland where..."
• "The Japanese approach to this is quite different..."
• "In Scandinavian countries, they've successfully implemented..."

**Global Perspective**:
• "From an international standpoint..."
• "Cross-culturally speaking..."
• "In the global context..."`,

        analysis: `## 🔍 Analytical Depth

### Critical Thinking in Speech:
**Evaluating Different Perspectives**:
• "While the economic benefits are clear, the social costs cannot be ignored..."
• "This represents a paradigm shift in how we perceive..."
• "The implications extend far beyond the immediate context..."

**Future Projection**:
• "Looking ahead, we're likely to see..."
• "This trend shows no signs of abating..."
• "Future developments might include..."`,

        humor: `## 😊 Appropriate Humor and Personality

### Natural Personality Expression:
**Light-hearted Comments**:
• "That's a million-dollar question!"
• "You've really put me on the spot there!"
• "I must admit, I had to think twice about that one."

**Personal Anecdotes**:
• "This reminds me of a funny story..."
• "I learned this the hard way when..."
• "My own experience has taught me..."`
      }
    };

    if (question.includes('fluency') || question.includes('speak smoothly')) {
      return responses[level].fluency;
    } else if (question.includes('part 2') || question.includes('long turn')) {
      return responses[level].part2;
    } else if (question.includes('part 3') || question.includes('discussion')) {
      return responses[level].part3 || responses[level].advanced;
    } else if (question.includes('pronunciation')) {
      return responses.beginner.pronunciation;
    } else if (question.includes('vocabulary') || question.includes('words')) {
      return responses[level].vocabulary || responses[level].advanced;
    } else {
      return level === 'beginner' ? responses.beginner.part2 : 
             level === 'intermediate' ? responses.intermediate.advanced : 
             responses.advanced.sophistication;
    }
  };

  // Reading Strategies funksiyasi
  const getReadingStrategies = (question, level) => {
    const responses = {
      beginner: {
        skimming: `## 📖 Reading Strategy: Skimming (Band 6)

### Effective Skimming Technique:
**What to Look For**:
• First and last sentences of paragraphs
• Headings and subheadings
• Bold or italicized words
• Numbers and dates

**Practice Exercise**:
• Time yourself: 2 minutes to get main idea
• Don't read every word
• Focus on understanding structure

💡 **Tip**: Practice with newspaper articles daily.`,

        scanning: `## 🔍 Scanning for Specific Information

### Quick Location of Answers:
**Target Words**:
• Names, dates, numbers
• Technical terms
• Capitalized words
• Question keywords

**Systematic Approach**:
• Read questions first
• Identify key words in questions
• Scan for those exact words or synonyms
• Read around found words for context`,

        questionTypes: `## ❓ Common Question Types

### True/False/Not Given:
**True**: Information matches exactly
**False**: Information contradicts
**Not Given**: Information not found

### Matching Headings**:
• Read headings first
• Identify main idea of each paragraph
• Look for synonyms and parallel expressions

### Multiple Choice**:
• Eliminate obviously wrong answers
• Watch for distractors
• Check for qualifiers: always, never, sometimes`
      },

      intermediate: {
        timeManagement: `## ⏱️ Time Management (Band 7)

### 60-Minute Strategy:
**Passage 1**: 15 minutes (easiest)
**Passage 2**: 20 minutes (medium)
**Passage 3**: 25 minutes (hardest)

**Within Each Passage**:
• 2-3 minutes: Skim reading
• 12-15 minutes: Answer questions
• 2 minutes: Review difficult questions

💡 **Pro Tip**: Don't spend more than 1 minute on any question.`,

        vocabulary: `## 📚 Dealing with Unknown Vocabulary

### Context Clue Strategies:
**Definition Clues**:
• "X, which means Y..."
• "X is defined as Y..."

**Example Clues**:
• "such as X, Y, and Z"
• "for example, X..."

**Inference Clues**:
• Read the entire sentence
• Consider the paragraph context
• Look at word parts (prefixes, suffixes)`,

        complexQuestions: `## 🧩 Complex Question Types

### Summary Completion:
• Identify the part of speech needed
• Look for synonyms in the passage
• Check grammar and collocation

### Matching Features**:
• Create a mental map of information
• Use elimination method
• Double-check your matches`,

        advanced: `## 🚀 Advanced Reading Techniques

### Inference Skills:
**Reading Between the Lines**:
• What is implied but not stated?
• Author's attitude and tone
• Purpose of specific examples

**Critical Reading**:
• Evaluate arguments
• Identify bias
• Recognize persuasive techniques`
      },

      advanced: {
        analysis: `## 🔍 Advanced Text Analysis (Band 8+)

### Understanding Complex Texts:
**Academic Text Features**:
• Abstract concepts and theories
• Multiple viewpoints
• Sophisticated argument structure
• Technical terminology

**Analytical Approach**:
• Identify the thesis statement
• Map supporting arguments
• Recognize counter-arguments
• Understand the conclusion`,

        speed: `## ⚡ Reading Speed with Comprehension

### Advanced Skimming:
• Read first and last paragraph completely
• Read first sentence of each body paragraph
• Identify transition words and logical flow
• Note examples and evidence

**Target**: 400+ words per minute with good comprehension`,

        inference: `## 💭 Advanced Inference Skills

### Implied Meaning:
**Author's Purpose**:
• Is the author informing, persuading, or entertaining?
• What is the intended audience?
• What assumptions underlie the argument?

**Tone and Attitude**:
• Objective vs. subjective
• Positive vs. negative
• Certain vs. tentative`,

        synthesis: `## 🧠 Synthesizing Information

### Connecting Ideas Across Text:
**Comparative Analysis**:
• How do different sections relate?
• What patterns emerge?
• How does evidence support claims?

**Critical Evaluation**:
• Strength of arguments
• Quality of evidence
• Logical consistency`
      }
    };

    if (question.includes('skim') || question.includes('main idea')) {
      return responses[level].skimming;
    } else if (question.includes('scan') || question.includes('find information')) {
      return responses[level].scanning;
    } else if (question.includes('time') || question.includes('manage')) {
      return responses[level].timeManagement || responses[level].skimming;
    } else if (question.includes('vocabulary') || question.includes('word')) {
      return responses[level].vocabulary;
    } else if (question.includes('question type') || question.includes('true false')) {
      return responses.beginner.questionTypes;
    } else {
      return level === 'beginner' ? responses.beginner.skimming : 
             level === 'intermediate' ? responses.intermediate.advanced : 
             responses.advanced.analysis;
    }
  };

  // Listening Strategies funksiyasi
  const getListeningStrategies = (question, level) => {
    const responses = {
      beginner: {
        prediction: `## 👂 Listening Strategy: Prediction (Band 6)

### Before Listening:
**Read Questions Carefully**:
• Underline key words
• Predict possible answers
• Note question types

**Context Clues**:
• Who is speaking?
• What is the situation?
• What relationship between speakers?

💡 **Tip**: Use the 30-second preparation time wisely.`,

        noteTaking: `## 📝 Effective Note-Taking

### Simple Abbreviations:
• govt = government
• info = information
• diff = different
• imp = important

**Focus on**:
• Names, dates, numbers
• Main ideas
• Changes and comparisons
• Reasons and results`,

        distractors: `## 🎯 Dealing with Distractors

### Common Tricks:
**Information Change**:
• Speaker corrects themselves
• Multiple numbers/options mentioned
• Initial answer may be wrong

**Synonyms and Paraphrasing**:
• Answers use different words
• Same meaning, different expression
• Watch for parallel structures`
      },

      intermediate: {
        section1: `## 🏠 Section 1 Strategies

### Form Completion:
**Personal Information**:
• Spell names carefully
• Note numbers accurately
• Understand addresses and dates

**Common Topics**:
• Hotel bookings
• Course enrollment
• Club memberships
• Service requests`,

        section2: `## 🗺️ Section 2: Monologue

### Map/Diagram Labeling:
**Orientation Phrases**:
• "to your left/right"
• "north/south/east/west"
• "opposite", "next to", "between"

**Following Directions**:
• Start from reference point
• Track movement step by step
• Note landmarks mentioned`,

        section3: `## 👥 Section 3: Academic Discussion

### Multiple Speakers:
**Identifying Speakers**:
• Note voice characteristics
• Pay attention to opinions
• Track who says what

**Academic Vocabulary**:
• Research terms
• Study methods
• Academic processes`,

        section4: `## 🎓 Section 4: Academic Lecture

### Note-Taking System:
**Cornell Method**:
• Main ideas on left
• Details on right
• Summary at bottom

**Academic Language**:
• Lecture structure signals
• Technical terminology
• Examples and evidence`
      },

      advanced: {
        inference: `## 💭 Advanced Listening Inference (Band 8+)

### Understanding Implied Meaning:
**Speaker's Attitude**:
• Tone of voice
• Word choice
• Pace and emphasis

**Between the Lines**:
• What is not said directly
• Assumptions and implications
• Cultural references`,

        accent: `## 🌍 Dealing with Different Accents

### Common IELTS Accents:
**British Varieties**:
• RP (Received Pronunciation)
• Scottish
• Irish
• Welsh

**Other Varieties**:
• Australian
• American
• Canadian
• New Zealand

**Practice**: Listen to podcasts from different English-speaking countries.`,

        complex: `## 🧩 Complex Information Processing

### Multiple Tasks Simultaneously:
**While Listening**:
• Read questions ahead
• Take notes
• Identify answers
• Prepare for next section

**Memory Techniques**:
• Chunk information
• Create mental images
• Use association methods`,

        analysis: `## 🔍 Critical Listening

### Evaluating Content:
**Argument Analysis**:
• Main claim vs. supporting evidence
• Logical consistency
• Bias and perspective

**Purpose and Function**:
• Why is this information included?
• How does it serve the overall message?
• What is the intended effect?`
      }
    };

    if (question.includes('predict') || question.includes('before listen')) {
      return responses[level].prediction;
    } else if (question.includes('note') || question.includes('take note')) {
      return responses[level].noteTaking;
    } else if (question.includes('distractor')) {
      return responses.beginner.distractors;
    } else if (question.includes('section 1')) {
      return responses.intermediate.section1;
    } else if (question.includes('section 2')) {
      return responses.intermediate.section2;
    } else if (question.includes('section 3')) {
      return responses.intermediate.section3;
    } else if (question.includes('section 4')) {
      return responses.intermediate.section4;
    } else {
      return level === 'beginner' ? responses.beginner.prediction : 
             level === 'intermediate' ? responses.intermediate.section1 : 
             responses.advanced.inference;
    }
  };

  // Yangi: IELTS Test Format Knowledge
  const getTestFormatInfo = () => {
    return `## 📋 Complete IELTS Test Format

### 🕒 Total Test Duration: 2 hours 45 minutes

### 📝 Writing (60 minutes)
**Task 1** (20 minutes):
• Academic: Describe graph/chart/diagram (150+ words)
• General Training: Write a letter (150+ words)

**Task 2** (40 minutes):
• Essay writing (250+ words)
• Present solution/opinion/argument

### 🎤 Speaking (11-14 minutes)
**Part 1** (4-5 minutes): Introduction & interview
**Part 2** (3-4 minutes): Individual long turn
**Part 3** (4-5 minutes): Two-way discussion

### 📖 Reading (60 minutes)
• 3 reading passages
• 40 questions total
• Various question types

### 👂 Listening (30 minutes + 10 minutes transfer)
• 4 sections, 40 questions
• Monologues and conversations
• Various accents

💡 **Pro Tip**: Practice each section with proper timing!`;
  };

  // Yangi: Band Score Explanation
  const getBandScoreInfo = (level) => {
    const bandDetails = {
      beginner: `## 🎯 Band 5-6: Modest to Competent User

### Band 5 Key Characteristics:
• Partial command of the language
• Copes with overall meaning in most situations
• Likely to make many mistakes
• Should be able to handle basic communication

### Band 6 Key Characteristics:
• Generally effective command of the language
• Some inaccuracies and misunderstandings
• Can use and understand fairly complex language
• Particularly in familiar situations

🎯 **Focus Areas for Improvement**:
• Basic grammar accuracy
• Vocabulary expansion
• Sentence structure variety
• Time management`,

      intermediate: `## 🎯 Band 7: Good User

### Key Characteristics:
• Operational command of the language
• Occasional inaccuracies and inappropriate usage
• Handles complex language well
• Understands detailed reasoning

### Band 7 Requirements:
**Writing**: 
• Addresses all parts of the task
• Presents a clear position
• Logically organizes information
• Uses a sufficient range of vocabulary

**Speaking**:
• Speaks at length without noticeable effort
• Uses vocabulary resource flexibly
• Produces simple and complex structures
• Generally good pronunciation

🎯 **Next Level Strategies**:
• Advanced vocabulary acquisition
• Complex grammatical structures
• Nuanced argument development
• Sophisticated linking devices`,

      advanced: `## 🎯 Band 8-9: Very Good to Expert User

### Band 8 Key Characteristics:
• Fully operational command of the language
• Occasional unsystematic inaccuracies
• Handles complex detailed argumentation well

### Band 9 Key Characteristics:
• Expert user with complete command
• Accurate, fluent, and appropriate language
• Complete understanding in all contexts

### Excellence Markers:
**Writing Excellence**:
• Fully addresses all task requirements
• Presents a fully developed position
• Skillfully manages paragraphing
• Uses a wide range of vocabulary precisely

**Speaking Mastery**:
• Fluent and spontaneous speech
• Precise vocabulary usage
• Sophisticated grammatical control
• Natural pronunciation and intonation

🚀 **Elite Performance Tips**:
• Academic style and register mastery
• Critical analysis and evaluation
• Cultural and contextual awareness
• Professional communication skills`
    };

    return bandDetails[level] || bandDetails.intermediate;
  };

  // Yangi: Common Mistakes Analysis
  const getCommonMistakes = (skill) => {
    const mistakes = {
      writing: `## ❌ Common Writing Mistakes & Solutions

### 🚫 Task Response Errors:
• **Not answering all parts** of the question
• **Writing off-topic** or irrelevant content
• **Insufficient development** of ideas
• **Unclear position** or opinion

✅ **Solutions**:
• Analyze the question carefully (2-3 minutes)
• Plan your response with clear structure
• Ensure each paragraph has one main idea
• Use examples and evidence to support points

### 🚫 Coherence & Cohesion Issues:
• **Poor paragraph structure**
• **Inadequate linking words**
• **Illogical flow** of ideas
• **Repetitive language**

✅ **Solutions**:
• Use clear topic sentences
• Employ a variety of linking devices
• Create logical progression between paragraphs
• Use referencing words (this, that, these, those)

### 🚫 Lexical Resource Problems:
• **Repetitive vocabulary**
• **Inappropriate word choice**
• **Spelling errors**
• **Limited collocations**

✅ **Solutions**:
• Learn topic-specific vocabulary
• Practice using synonyms effectively
• Study common collocations
• Use a dictionary for accurate usage

### 🚫 Grammatical Range Issues:
• **Simple sentence structures only**
• **Frequent grammatical errors**
• **Incorrect tense usage**
• **Punctuation mistakes**

✅ **Solutions**:
• Practice complex sentence structures
• Focus on accuracy in common tenses
• Learn advanced grammatical structures
• Study punctuation rules`,

      speaking: `## ❌ Common Speaking Mistakes & Solutions

### 🚫 Fluency Issues:
• **Excessive hesitation** and pauses
• **Overuse of filler words** (um, uh, like)
• **Inconsistent pace** and rhythm
• **Incomplete sentences**

✅ **Solutions**:
• Practice thinking in English
• Use strategic pausing instead of fillers
• Record and analyze your speech
• Build confidence through regular practice

### 🚫 Pronunciation Problems:
• **Incorrect word stress**
• **Poor sentence intonation**
• **Unclear consonant sounds**
• **Lack of connected speech**

✅ **Solutions**:
• Practice word stress patterns
• Listen and imitate native speakers
• Focus on problem sounds (th, r, v/w)
• Learn linking and reduction patterns

### 🚫 Vocabulary Limitations:
• **Simple vocabulary only**
• **Inaccurate word usage**
• **Repetitive expressions**
• **Lack of idiomatic language**

✅ **Solutions**:
• Learn topic-specific vocabulary
• Study collocations and phrases
• Practice using new words in context
• Develop a personal vocabulary notebook

### 🚫 Grammatical Accuracy:
• **Tense confusion**
• **Subject-verb agreement errors**
• **Incorrect prepositions**
• **Article mistakes**

✅ **Solutions**:
• Focus on common grammar patterns
• Practice with grammar exercises
• Get feedback on your speaking
• Study typical error patterns`,

      reading: `## ❌ Common Reading Mistakes & Solutions

### 🚫 Time Management Issues:
• **Spending too long** on difficult questions
• **Not finishing** all questions
• **Poor question prioritization**
• **Inefficient reading strategies**

✅ **Solutions**:
• Practice with strict timing
• Learn to skip and return to difficult questions
• Develop efficient skimming and scanning
• Use the 20-20-20 rule (20 mins per passage)

### 🚫 Vocabulary Challenges:
• **Getting stuck on unknown words**
• **Misunderstanding key vocabulary**
• **Not recognizing synonyms**
• **Literal interpretation** of figurative language

✅ **Solutions**:
• Develop vocabulary inference skills
• Learn common academic vocabulary
• Practice recognizing paraphrasing
• Build vocabulary through extensive reading

### 🚫 Question Type Confusion:
• **Misunderstanding question requirements**
• **Not following instructions carefully**
• **Confusing similar question types**
• **Inadequate answer checking**

✅ **Solutions**:
• Study all question types thoroughly
• Read instructions carefully every time
• Practice specific strategies for each type
• Always double-check your answers`,

      listening: `## ❌ Common Listening Mistakes & Solutions

### 🚫 Concentration Issues:
• **Losing focus** during recordings
• **Missing key information**
• **Getting distracted** by accents
• **Panicking** when missing answers

✅ **Solutions**:
• Practice active listening daily
• Develop prediction skills
• Build concentration through longer recordings
• Learn to recover when you miss information

### 🚫 Spelling and Form Errors:
• **Incorrect spelling** of answers
• **Wrong word forms**
• **Not following word limit**
• **Illegible handwriting**

✅ **Solutions**:
• Practice spelling common IELTS words
• Check grammatical form of answers
• Always follow word count instructions
• Write clearly and neatly

### 🚫 Prediction Problems:
• **Not using preparation time effectively**
• **Poor keyword identification**
• **Missing contextual clues**
• **Inadequate note-taking**

✅ **Solutions**:
• Use preparation time to predict answers
• Identify question keywords
• Listen for contextual information
• Develop efficient note-taking symbols`
    };

    return mistakes[skill] || mistakes.writing;
  };

  // Yangi: Study Plan Generator
  const generateStudyPlan = (level, timeframe) => {
    const plans = {
      '1-week': {
        beginner: `## 📅 1-Week Intensive Crash Course (Beginner)

### Daily Schedule (3-4 hours):
**Morning (2 hours)**:
• 30 min: Vocabulary building (20 new words)
• 45 min: Writing practice (1 essay)
• 45 min: Reading practice (1 passage)

**Afternoon (1-2 hours)**:
• 30 min: Listening practice (2 sections)
• 30 min: Speaking practice (record yourself)
• 30 min: Error analysis and review

### Weekly Focus:
**Day 1-2**: Foundation building
**Day 3-4**: Skill development  
**Day 5-6**: Practice tests
**Day 7**: Review and strategy

🎯 **Goal**: Understand test format and basic strategies`,

        intermediate: `## 📅 1-Week Intensive Crash Course (Intermediate)

### Daily Schedule (4-5 hours):
**Morning (2.5 hours)**:
• 45 min: Advanced vocabulary
• 60 min: Writing tasks (both Task 1 & 2)
• 45 min: Reading strategies

**Afternoon (2 hours)**:
• 45 min: Listening with note-taking
• 45 min: Speaking with recording
• 30 min: Performance analysis

### Weekly Focus:
**Day 1**: Diagnostic test
**Day 2-3**: Weakness targeting
**Day 4-5**: Strength reinforcement
**Day 6**: Full mock test
**Day 7**: Strategy refinement

🎯 **Goal**: Improve band score by 0.5-1.0`,

        advanced: `## 📅 1-Week Intensive Crash Course (Advanced)

### Daily Schedule (5-6 hours):
**Morning (3 hours)**:
• 60 min: Sophisticated vocabulary
• 90 min: Advanced writing techniques
• 30 min: Critical reading

**Afternoon (2-3 hours)**:
• 60 min: Complex listening tasks
• 60 min: Speaking excellence practice
• 30-60 min: Performance optimization

### Weekly Focus:
**Day 1**: Advanced diagnostic
**Day 2-3**: Elite skill development
**Day 4-5**: Band 8+ strategies
**Day 6**: High-pressure simulation
**Day 7**: Final polish

🎯 **Goal**: Achieve Band 7.5+`
      },
      '1-month': {
        beginner: `## 📅 1-Month Comprehensive Plan (Beginner)

### Weekly Structure:
**Week 1**: Foundation & Basics
• Learn test format and requirements
• Build basic vocabulary (500+ words)
• Practice simple sentence structures

**Week 2**: Skill Development
• Develop writing structure skills
• Improve reading comprehension
• Enhance listening accuracy

**Week 3**: Practice & Application
• Regular timed practice
• Error pattern identification
• Strategy implementation

**Week 4**: Consolidation & Review
• Mock tests and analysis
• Weakness addressing
• Confidence building

### Daily Commitment: 2-3 hours
🎯 **Expected Improvement**: Band 5.5-6.5`,

        intermediate: `## 📅 1-Month Comprehensive Plan (Intermediate)

### Weekly Structure:
**Week 1**: Advanced Foundation
• Complex grammar structures
• Academic vocabulary expansion
• Sophisticated writing techniques

**Week 2**: Skill Refinement
• Nuanced speaking development
• Critical reading skills
• Advanced listening strategies

**Week 3**: Intensive Practice
• Daily full-section practice
• Performance analysis
• Strategy optimization

**Week 4**: Mastery & Excellence
• High-level mock tests
• Fine-tuning techniques
• Exam readiness

### Daily Commitment: 3-4 hours
🎯 **Expected Improvement**: Band 6.5-7.5`,

        advanced: `## 📅 1-Month Elite Preparation (Advanced)

### Weekly Structure:
**Week 1**: Elite Skills Development
• Band 8+ vocabulary and expressions
• Sophisticated writing styles
• Advanced analytical skills

**Week 2**: Perfection & Precision
• Error elimination
• Style refinement
• Speed and accuracy

**Week 3**: High-Pressure Simulation
• Challenging mock tests
• Time management under pressure
• Stress management techniques

**Week 4**: Peak Performance
• Final polish and review
• Confidence building
• Exam strategy mastery

### Daily Commitment: 4-5 hours
🎯 **Expected Improvement**: Band 7.5-8.5+`
      }
    };

    return plans[timeframe]?.[level] || plans['1-week'][level];
  };

  // Asosiy AI Response Generator - Kengaytirilgan
  const generateAIResponse = async (question, level) => {
    const lowerQuestion = question.toLowerCase();
    
    // Test format so'rovlari
    if (lowerQuestion.includes('format') || lowerQuestion.includes('structure') || lowerQuestion.includes('duration')) {
      return getTestFormatInfo();
    }

    // Band score so'rovlari
    if (lowerQuestion.includes('band') || lowerQuestion.includes('score') || lowerQuestion.includes('criteria')) {
      return getBandScoreInfo(level);
    }

    // Xatolar tahlili
    if (lowerQuestion.includes('mistake') || lowerQuestion.includes('error') || lowerQuestion.includes('problem')) {
      if (lowerQuestion.includes('writing')) return getCommonMistakes('writing');
      if (lowerQuestion.includes('speaking')) return getCommonMistakes('speaking');
      if (lowerQuestion.includes('reading')) return getCommonMistakes('reading');
      if (lowerQuestion.includes('listening')) return getCommonMistakes('listening');
      return getCommonMistakes('writing');
    }

    // O'quv rejasi
    if (lowerQuestion.includes('study plan') || lowerQuestion.includes('schedule') || lowerQuestion.includes('prepare')) {
      if (lowerQuestion.includes('week') || lowerQuestion.includes('7 day')) return generateStudyPlan(level, '1-week');
      if (lowerQuestion.includes('month') || lowerQuestion.includes('30 day')) return generateStudyPlan(level, '1-month');
      return generateStudyPlan(level, '1-week');
    }

    // Qolgan mavzular uchun avvalgi funksiyalar
    let skill = '';
    if (lowerQuestion.includes('writing') || lowerQuestion.includes('write') || lowerQuestion.includes('essay')) {
      skill = 'writing';
      setCurrentSkill('writing');
      return getWritingFeedback(question, level);
    } else if (lowerQuestion.includes('speaking') || lowerQuestion.includes('speak')) {
      skill = 'speaking';
      setCurrentSkill('speaking');
      return getSpeakingGuidance(question, level);
    } else if (lowerQuestion.includes('reading') || lowerQuestion.includes('read')) {
      skill = 'reading';
      setCurrentSkill('reading');
      return getReadingStrategies(question, level);
    } else if (lowerQuestion.includes('listening') || lowerQuestion.includes('listen')) {
      skill = 'listening';
      setCurrentSkill('listening');
      return getListeningStrategies(question, level);
    } else {
      // Umumiy IELTS maslahati
      return `## 🎯 Comprehensive IELTS Guidance

Based on your **${level}** level and question, here's my expert analysis:

### 📊 Current Level Analysis:
${level === 'beginner' ? 
  '• **Foundation Building Phase**\n• Focus on basic grammar and vocabulary\n• Understand test format thoroughly\n• Develop time management skills' :
level === 'intermediate' ?
  '• **Skill Development Phase**\n• Enhance complex sentence structures\n• Expand academic vocabulary\n• Refine test-taking strategies' :
  '• **Mastery Phase**\n• Perfect sophisticated language use\n• Develop critical analysis skills\n• Achieve consistency in high performance'
}

### 🎯 Immediate Action Plan:
1. **Diagnostic Assessment**: Identify specific weaknesses
2. **Targeted Practice**: Focus on 2-3 key areas weekly
3. **Regular Feedback**: Get professional evaluation
4. **Progressive Overload**: Gradually increase difficulty

### 💡 Pro Tips for ${level} Level:
• Practice with authentic IELTS materials
• Record and analyze your performance
• Focus on quality over quantity
• Develop a consistent study routine

**What specific area would you like me to elaborate on?** I can provide detailed strategies for any IELTS component! 🚀`;
    }
  };

  const handleSendMessage = async () => {
    if (!userInput.trim() || isLoading) return;

    const userMessage = { 
      type: 'user', 
      text: userInput,
      timestamp: new Date(),
      id: Date.now() + 1
    };
    
    setConversation(prev => [...prev, userMessage]);
    setUserInput('');
    setIsLoading(true);

    setTimeout(async () => {
      const aiResponse = await generateAIResponse(userInput, userLevel);
      
      const tempMessage = { 
        type: 'ai', 
        text: '',
        timestamp: new Date(),
        id: Date.now() + 2,
        isTyping: true
      };
      
      setConversation(prev => [...prev, tempMessage]);
      
      await simulateTyping(aiResponse, (currentText) => {
        setConversation(prev => {
          const newConv = [...prev];
          newConv[newConv.length - 1] = {
            ...newConv[newConv.length - 1],
            text: currentText,
            isTyping: true
          };
          return newConv;
        });
      });

      setConversation(prev => {
        const newConv = [...prev];
        newConv[newConv.length - 1] = {
          ...newConv[newConv.length - 1],
          text: aiResponse,
          isTyping: false
        };
        return newConv;
      });

      setIsLoading(false);
    }, 500);
  };

  const handleQuickAction = (prompt) => {
    setUserInput(prompt);
  };

  const quickActions = [
    {
      skill: 'writing',
      icon: '📝',
      title: 'Writing Analysis',
      description: 'Get detailed essay feedback',
      prompt: 'What are common writing mistakes and how to fix them?',
      color: '#3B82F6'
    },
    {
      skill: 'speaking',
      icon: '🎤',
      title: 'Speaking Evaluation', 
      description: 'Improve fluency and pronunciation',
      prompt: 'Common speaking errors and solutions',
      color: '#10B981'
    },
    {
      skill: 'reading',
      icon: '📖',
      title: 'Reading Strategies',
      description: 'Master time management',
      prompt: 'Reading mistakes and how to avoid them',
      color: '#F59E0B'
    },
    {
      skill: 'listening',
      icon: '👂',
      title: 'Listening Skills',
      description: 'Enhance comprehension',
      prompt: 'Common listening problems and solutions',
      color: '#8B5CF6'
    },
    {
      skill: 'band',
      icon: '🎯',
      title: 'Band Scores',
      description: 'Understand scoring criteria',
      prompt: 'Explain band scores and requirements',
      color: '#EF4444'
    },
    {
      skill: 'plan',
      icon: '📅',
      title: 'Study Plan',
      description: 'Get personalized schedule',
      prompt: 'Create a 1-week study plan for me',
      color: '#8B5CF6'
    }
  ];

  const levelOptions = [
    { code: 'beginner', name: 'Beginner (Band 5-6)' },
    { code: 'intermediate', name: 'Intermediate (Band 6-7)' },
    { code: 'advanced', name: 'Advanced (Band 7-9)' }
  ];

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <div className="ai-tutor" style={{ background: 'white' }}>
      {/* Header */}
      <div className="tutor-header" style={{ background: 'white', borderBottom: '1px solid #e5e7eb' }}>
        <div className="header-content">
          <div className="tutor-brand">
            <div className="brand-logo">
              <div className="logo-icon">🎓</div>
              <div className="brand-text">
                <h2 style={{ color: '#1f2937' }}>Advanced IELTS AI Tutor</h2>
                <p style={{ color: '#6b7280' }}>Comprehensive Expert Guidance</p>
              </div>
            </div>
          </div>
          
          <div className="tutor-controls">
            <div className="level-selector">
              <select 
                value={userLevel} 
                onChange={(e) => setUserLevel(e.target.value)}
                className="level-dropdown"
                style={{ background: 'white', border: '1px solid #d1d5db' }}
              >
                {levelOptions.map(level => (
                  <option key={level.code} value={level.code}>
                    {level.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="status-indicator">
              <div className="status-dot" style={{ background: '#10B981' }}></div>
              <span style={{ color: '#374151' }}>AI Expert Active</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="tutor-container">
        {/* Actions Panel */}
        {!isMobile && (
          <div className="actions-panel" style={{ background: 'white', borderRight: '1px solid #e5e7eb' }}>
            <div className="panel-header">
              <h3 style={{ color: '#1f2937' }}>Quick Expert Modules</h3>
              <div className="pulse-indicator" style={{ background: '#3B82F6' }}></div>
            </div>
            
            <div className="actions-grid">
              {quickActions.map((action, index) => (
                <div
                  key={index}
                  className="action-card"
                  onClick={() => handleQuickAction(action.prompt)}
                  style={{ 
                    '--accent-color': action.color,
                    background: 'white',
                    border: '1px solid #e5e7eb'
                  }}
                >
                  <div className="action-icon" style={{ background: action.color }}>
                    {action.icon}
                  </div>
                  <div className="action-content">
                    <h4 style={{ color: '#1f2937' }}>{action.title}</h4>
                    <p style={{ color: '#6b7280' }}>{action.description}</p>
                  </div>
                  <div className="action-arrow" style={{ color: action.color }}>→</div>
                </div>
              ))}
            </div>

            <div className="user-info-section">
              <div className="info-card" style={{ background: '#f8fafc', border: '1px solid #e5e7eb' }}>
                <h4 style={{ color: '#374151' }}>Your Level</h4>
                <p style={{ color: '#3B82F6', fontWeight: '600' }}>
                  {levelOptions.find(l => l.code === userLevel)?.name}
                </p>
              </div>
              <div className="info-card" style={{ background: '#f8fafc', border: '1px solid #e5e7eb' }}>
                <h4 style={{ color: '#374151' }}>Expert Focus</h4>
                <p style={{ color: '#3B82F6', fontWeight: '600' }}>
                  {currentSkill ? `${currentSkill.charAt(0).toUpperCase() + currentSkill.slice(1)} Mastery` : 'Comprehensive Skills'}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Chat Interface */}
        <div className="chat-interface" style={{ background: 'white' }}>
          <div className="messages-container">
            {conversation.map((msg) => (
              <div 
                key={msg.id} 
                className={`message ${msg.type} ${msg.isTyping ? 'typing' : ''}`}
              >
                <div className="message-avatar">
                  {msg.type === 'ai' ? (
                    <div className="ai-avatar" style={{ background: '#3B82F6' }}>AI</div>
                  ) : (
                    <div className="user-avatar" style={{ background: '#6b7280' }}>👤</div>
                  )}
                </div>
                
                <div className="message-content">
                  <div className="message-bubble" style={{ 
                    background: msg.type === 'ai' ? '#f8fafc' : '#3B82F6',
                    color: msg.type === 'ai' ? '#1f2937' : 'white'
                  }}>
                    <div className="message-text">
                      {msg.text.split('\n').map((line, i) => {
                        if (line.startsWith('## ')) {
                          return <h3 key={i} className="message-heading" style={{ color: msg.type === 'ai' ? '#1f2937' : 'white' }}>{line.replace('## ', '')}</h3>;
                        } else if (line.startsWith('### ')) {
                          return <h4 key={i} className="message-subheading" style={{ color: msg.type === 'ai' ? '#374151' : '#e5e7eb' }}>{line.replace('### ', '')}</h4>;
                        } else if (line.startsWith('• ')) {
                          return <p key={i} className="message-list-item" style={{ color: msg.type === 'ai' ? '#4b5563' : '#f3f4f6' }}>• {line.substring(2)}</p>;
                        } else if (line.startsWith('🎯 ') || line.startsWith('💡 ') || line.startsWith('📊 ') || line.startsWith('🌟 ') || line.startsWith('🚀 ') || line.startsWith('🎓 ') || line.startsWith('🔍 ') || line.startsWith('⚡ ')) {
                          return <p key={i} className="message-tip" style={{ color: msg.type === 'ai' ? '#059669' : '#a7f3d0' }}>{line}</p>;
                        } else if (line.trim() === '') {
                          return <br key={i} />;
                        } else {
                          return <p key={i} style={{ color: msg.type === 'ai' ? '#4b5563' : '#f3f4f6' }}>{line}</p>;
                        }
                      })}
                    </div>
                    
                    {msg.isTyping && (
                      <div className="typing-indicator">
                        <span style={{ background: msg.type === 'ai' ? '#6b7280' : 'white' }}></span>
                        <span style={{ background: msg.type === 'ai' ? '#6b7280' : 'white' }}></span>
                        <span style={{ background: msg.type === 'ai' ? '#6b7280' : 'white' }}></span>
                      </div>
                    )}
                  </div>
                  
                  <div className="message-meta">
                    <span className="message-time" style={{ color: '#6b7280' }}>{formatTime(msg.timestamp)}</span>
                    {msg.type === 'ai' && (
                      <span className="message-badge" style={{ background: '#3B82F6', color: 'white' }}>IELTS Expert</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
            
            {isLoading && (
              <div className="message ai typing">
                <div className="message-avatar">
                  <div className="ai-avatar" style={{ background: '#3B82F6' }}>AI</div>
                </div>
                <div className="message-content">
                  <div className="message-bubble" style={{ background: '#f8fafc' }}>
                    <div className="typing-indicator">
                      <span style={{ background: '#6b7280' }}></span>
                      <span style={{ background: '#6b7280' }}></span>
                      <span style={{ background: '#6b7280' }}></span>
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} className="scroll-anchor" />
          </div>

          {/* Input Area */}
          <div className="input-section" style={{ background: 'white', borderTop: '1px solid #e5e7eb' }}>
            <div className="input-container">
              <div className="input-wrapper">
                <input
                  type="text"
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                  placeholder="Ask any IELTS question - format, band scores, mistakes, study plans..."
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  disabled={isLoading}
                  className="message-input"
                  style={{ 
                    background: 'white', 
                    border: '1px solid #d1d5db',
                    color: '#1f2937'
                  }}
                />
                
                <button 
                  onClick={handleSendMessage}
                  disabled={!userInput.trim() || isLoading}
                  className={`send-button ${!userInput.trim() || isLoading ? 'disabled' : ''}`}
                  style={{ 
                    background: !userInput.trim() || isLoading ? '#9ca3af' : '#3B82F6',
                    color: 'white'
                  }}
                >
                  {isLoading ? (
                    <div className="loading-spinner"></div>
                  ) : (
                    <>
                      {!isMobile && <span className="send-text">Send</span>}
                      <span className="send-icon">↑</span>
                    </>
                  )}
                </button>
              </div>
              
              {!isMobile && (
                <div className="input-hint" style={{ color: '#6b7280' }}>
                  💡 I can help with band scores, common mistakes, study plans, test format, and all IELTS strategies!
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AITutor;  

