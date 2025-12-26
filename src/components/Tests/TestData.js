// TestData.js
export const generateMockTests = () => {
    const tests = []
    
    for (let testNumber = 1; testNumber <= 20; testNumber++) {
      tests.push({
        id: testNumber,
        title: `IELTS Academic Mock Test ${testNumber}`,
        date: new Date(Date.now() + testNumber * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        difficulty: ['Easy', 'Medium', 'Hard'][testNumber % 3],
        
        sections: {
          listening: {
            duration: 30,
            questions: 40,
            audioFile: `/audio/test${testNumber}/listening.mp3`,
            accents: ['British RP', 'Australian', 'American', 'Canadian'],
            sections: 4
          },
          reading: {
            duration: 60,
            questions: 40,
            passages: 3,
            difficulty: ['Medium', 'Hard', 'Very Hard'][testNumber % 3]
          },
          writing: {
            duration: 60,
            tasks: 2,
            wordLimits: [150, 250]
          },
          speaking: {
            duration: 11,
            parts: 3
          }
        },
        
        // Listening Questions
        listening: generateListeningQuestions(testNumber),
        
        // Reading Passages and Questions
        reading: generateReadingContent(testNumber),
        
        // Writing Tasks
        writing: generateWritingTasks(testNumber),
        
        // Speaking Questions
        speaking: generateSpeakingQuestions(testNumber),
        
        // Answer Keys
        answerKeys: {
          listening: generateListeningAnswers(testNumber),
          reading: generateReadingAnswers(testNumber)
        }
      })
    }
    
    return tests
  }
  
  // ================= LISTING QUESTIONS =================
  const generateListeningQuestions = (testNumber) => {
    const questions = []
    const topics = [
      'Student accommodation enquiry',
      'Library membership registration',
      'Travel agency booking',
      'Job interview conversation',
      'University lecture on psychology',
      'Museum tour guide',
      'Sports club registration',
      'Health center consultation',
      'Bank account opening',
      'Car rental service'
    ]
    
    const questionTypes = [
      { type: 'multiple-choice', count: 10 },
      { type: 'form-completion', count: 10 },
      { type: 'sentence-completion', count: 10 },
      { type: 'short-answer', count: 10 }
    ]
    
    let questionId = 1
    const topic = topics[testNumber % topics.length]
    
    // Section 1: Conversation (Questions 1-10)
    for (let i = 1; i <= 10; i++) {
      questions.push({
        id: questionId++,
        section: 1,
        type: 'multiple-choice',
        question: `What is the main purpose of the conversation about ${topic}?`,
        options: [
          `To book ${topic.toLowerCase()}`,
          `To complain about ${topic.toLowerCase()}`,
          `To inquire about ${topic.toLowerCase()} requirements`,
          `To cancel ${topic.toLowerCase()}`
        ],
        audioTimestamp: (i - 1) * 45,
        correctAnswer: testNumber % 4,
        explanation: `The conversation primarily focuses on understanding the requirements for ${topic}.`
      })
    }
    
    // Section 2: Monologue (Questions 11-20)
    for (let i = 11; i <= 20; i++) {
      questions.push({
        id: questionId++,
        section: 2,
        type: 'form-completion',
        question: `Complete the form about ${topic}:`,
        blanks: [
          `The maximum number of participants is __________`,
          `The registration fee costs __________`,
          `Participants should bring __________`,
          `The event starts at __________`
        ],
        audioTimestamp: 450 + (i - 11) * 40,
        correctAnswers: ['50', '$25', 'ID card', '9:30 AM'],
        explanation: 'Listen carefully for specific numbers and details mentioned in the recording.'
      })
    }
    
    // Section 3: Discussion (Questions 21-30)
    for (let i = 21; i <= 30; i++) {
      questions.push({
        id: questionId++,
        section: 3,
        type: 'sentence-completion',
        question: `Complete the sentence about ${topic}:`,
        sentence: `The speakers agree that the most important factor is __________.`,
        audioTimestamp: 850 + (i - 21) * 35,
        correctAnswer: 'safety regulations',
        explanation: 'Pay attention to points where both speakers show agreement.'
      })
    }
    
    // Section 4: Lecture (Questions 31-40)
    for (let i = 31; i <= 40; i++) {
      questions.push({
        id: questionId++,
        section: 4,
        type: 'short-answer',
        question: `According to the lecture, what are two benefits of ${topic}?`,
        wordLimit: 3,
        audioTimestamp: 1200 + (i - 31) * 30,
        correctAnswers: ['improved efficiency', 'cost reduction'],
        explanation: 'Listen for points where the speaker lists advantages or benefits.'
      })
    }
    
    return questions
  }
  
  // ================= READING CONTENT =================
  const generateReadingContent = (testNumber) => {
    const passages = []
    const passageThemes = [
      {
        title: 'The History of Chocolate',
        topic: 'Food history',
        difficulty: 'Medium'
      },
      {
        title: 'Renewable Energy Sources',
        topic: 'Environmental science',
        difficulty: 'Hard'
      },
      {
        title: 'The Psychology of Decision Making',
        topic: 'Psychology',
        difficulty: 'Very Hard'
      }
    ]
    
    // Passage 1
    passages.push({
      id: 1,
      title: passageThemes[0].title,
      topic: passageThemes[0].topic,
      content: `Chocolate has a rich and fascinating history that dates back to ancient Mesoamerican civilizations. The Olmecs, one of the earliest civilizations in Latin America, were the first to turn the cacao plant into chocolate. They drank their chocolate during rituals and used it as medicine.
  
  Centuries later, the Mayans praised chocolate as the drink of the gods. Mayan chocolate was a revered beverage made of roasted and ground cacao seeds mixed with chilies, water, and cornmeal. The Mayans poured this mixture from one pot to another, creating a thick foamy beverage called "xocolatl," meaning "bitter water."
  
  When the Aztecs took over, they too began cultivating cacao beans. They believed chocolate was a gift from the god Quetzalcoatl, and they valued cacao beans so highly that they used them as currency. Unlike the Mayans, the Aztecs liked their chocolate cold and added various flavorings like honey, vanilla, and even chili peppers.
  
  The Spanish conquest of the Aztecs brought chocolate to Europe in the 16th century. Initially, it was a drink reserved for Spanish nobility. The Spanish added sugar and honey to counteract the natural bitterness, removing chili peppers and other spices favored by Mesoamericans. Chocolate slowly spread throughout Europe, becoming a popular drink among aristocrats.
  
  The Industrial Revolution brought major changes to chocolate production. In 1828, Coenraad van Houten invented the cocoa press, which could separate cocoa butter from roasted cacao beans. This innovation made it possible to create powdered chocolate, which was cheaper to produce and easier to mix with water. In 1847, Joseph Fry discovered how to make chocolate moldable by adding back melted cacao butter. This led to the creation of the first modern chocolate bar.
  
  The late 19th and early 20th centuries saw the rise of famous chocolate companies like Cadbury, Nestlé, and Hershey. Milton S. Hershey invented mass-production techniques that made chocolate affordable for the general public. Today, chocolate is a global industry worth billions, with Switzerland leading in per capita consumption.`,
      wordCount: 350,
      questions: generateReadingQuestions(1, testNumber)
    })
    
    // Passage 2
    passages.push({
      id: 2,
      title: passageThemes[1].title,
      topic: passageThemes[1].topic,
      content: `The global shift toward renewable energy represents one of the most significant transitions in modern history. As climate change concerns intensify and fossil fuel reserves diminish, nations worldwide are investing in sustainable energy sources. Renewable energy, derived from natural processes that are constantly replenished, includes sunlight, wind, rain, tides, waves, and geothermal heat.
  
  Solar energy has experienced remarkable growth in recent decades. Photovoltaic (PV) technology converts sunlight directly into electricity using semiconducting materials. The efficiency of solar panels has increased from about 15% in the 1990s to over 22% today, while costs have plummeted by more than 80% since 2010. Large-scale solar farms now compete with traditional power plants in many regions, and rooftop solar installations have empowered homeowners to become energy producers.
  
  Wind power has emerged as another leading renewable source. Modern wind turbines can generate enough electricity to power hundreds of homes. Offshore wind farms, situated in oceans and seas, benefit from stronger and more consistent winds than land-based installations. The United Kingdom leads in offshore wind capacity, followed by Germany and China. Advances in turbine design, including larger blades and taller towers, have significantly increased energy capture.
  
  Hydropower remains the largest source of renewable electricity globally. While large dams face environmental criticism for disrupting ecosystems and displacing communities, new approaches like run-of-the-river hydro and small-scale installations offer more sustainable alternatives. Pumped-storage hydropower acts as a giant battery, storing energy by pumping water uphill during low demand and releasing it through turbines during peak hours.
  
  Emerging technologies show promising potential. Geothermal energy taps into the Earth's internal heat, providing constant baseload power. Tidal and wave energy harness the ocean's motion, though commercialization remains challenging. Bioenergy from organic materials offers carbon-neutral alternatives when sustainably managed.
  
  The transition to renewables faces challenges including intermittency, storage limitations, and grid integration. However, innovations in battery technology, smart grids, and hydrogen production are addressing these issues. The International Energy Agency projects that renewables will account for 90% of new power capacity through 2025, signaling an irreversible shift toward clean energy.`,
      wordCount: 380,
      questions: generateReadingQuestions(2, testNumber)
    })
    
    // Passage 3
    passages.push({
      id: 3,
      title: passageThemes[2].title,
      topic: passageThemes[2].topic,
      content: `Human decision-making represents a complex interplay between cognitive processes, emotional responses, and environmental factors. Understanding how individuals make choices has profound implications for economics, marketing, public policy, and personal development.
  
  Traditional economic theory, rooted in the concept of Homo economicus, assumes rational decision-making where individuals maximize utility with perfect information. However, behavioral economics, pioneered by psychologists Daniel Kahneman and Amos Tversky, reveals systematic deviations from rationality. Their prospect theory demonstrates that people value gains and losses differently, exhibiting loss aversion—the tendency to prefer avoiding losses over acquiring equivalent gains.
  
  Cognitive biases significantly influence decisions. The confirmation bias leads individuals to seek, interpret, and remember information that confirms preexisting beliefs. The anchoring effect occurs when people rely too heavily on the first piece of information encountered (the "anchor") when making decisions. Availability heuristic makes people overestimate the likelihood of events that are easily recalled, often influenced by recent or dramatic examples.
  
  Emotions play a crucial yet often underestimated role in decision-making. Antonio Damasio's research on patients with prefrontal cortex damage revealed that emotions are essential for rational decisions. Without emotional signals, these patients struggled with simple choices despite intact cognitive abilities. The somatic marker hypothesis suggests that bodily reactions ("gut feelings") guide decision-making, particularly in complex situations with incomplete information.
  
  The dual-process theory distinguishes between two cognitive systems: System 1 (fast, automatic, emotional) and System 2 (slow, deliberate, logical). Most daily decisions rely on System 1, conserving mental energy. However, this can lead to errors in judgment. Effective decision-making involves recognizing when to engage System 2 for important choices.
  
  Decision fatigue describes the deteriorating quality of decisions after a long session of decision-making. Studies show that judges are more likely to grant parole after breaks, and shoppers make poorer choices when tired. This phenomenon highlights the limited nature of willpower and cognitive resources.
  
  Nudging, a concept developed by Richard Thaler and Cass Sunstein, leverages behavioral insights to guide choices without restricting freedom. Small changes in how options are presented—such as making healthier foods more visible or simplifying forms—can significantly impact decisions. Governments worldwide have established nudge units to improve policy outcomes.
  
  Understanding decision-making mechanisms enables better personal choices and more effective organizational strategies. By recognizing cognitive limitations and emotional influences, individuals can develop strategies to overcome biases and make more informed decisions.`,
      wordCount: 420,
      questions: generateReadingQuestions(3, testNumber)
    })
    
    return passages
  }
  
  const generateReadingQuestions = (passageId, testNumber) => {
    const questions = []
    const questionTypes = ['multiple-choice', 'true-false-notgiven', 'matching-headings', 'summary-completion']
    
    // Questions 1-5: Multiple Choice
    for (let i = 1; i <= 5; i++) {
      questions.push({
        id: (passageId - 1) * 13 + i,
        type: 'multiple-choice',
        question: `Question ${i}: What is the main idea of paragraph ${i}?`,
        options: [
          `Option A describing historical context`,
          `Option B discussing technological advancements`,
          `Option C analyzing psychological factors`,
          `Option D presenting statistical evidence`
        ],
        correctAnswer: (testNumber + i) % 4,
        explanation: `This question tests your understanding of the main idea in paragraph ${i}.`,
        paragraph: i
      })
    }
    
    // Questions 6-8: True/False/Not Given
    for (let i = 6; i <= 8; i++) {
      questions.push({
        id: (passageId - 1) * 13 + i,
        type: 'true-false-notgiven',
        statement: `Statement ${i-5}: The passage mentions specific dates and historical figures.`,
        correctAnswer: ['True', 'False', 'Not Given'][(testNumber + i) % 3],
        explanation: 'Check the passage for explicit mentions of dates and names.',
        paragraph: i - 2
      })
    }
    
    // Questions 9-12: Matching Headings
    if (passageId === 1) {
      const headings = [
        'Ancient origins of chocolate',
        'Mayan chocolate traditions',
        'Aztec innovations',
        'European adaptation',
        'Industrial revolution impact'
      ]
      for (let i = 9; i <= 12; i++) {
        questions.push({
          id: (passageId - 1) * 13 + i,
          type: 'matching-headings',
          paragraph: i - 4,
          correctHeading: headings[(testNumber + i) % headings.length],
          explanation: 'Match the heading that best summarizes the paragraph content.'
        })
      }
    }
    
    // Questions 13: Summary Completion
    questions.push({
      id: (passageId - 1) * 13 + 13,
      type: 'summary-completion',
      summary: `The passage discusses various aspects of the topic, including __________ and __________.`,
      wordBank: ['historical development', 'technological innovations', 'psychological factors', 'economic impacts', 'environmental considerations'],
      correctAnswers: ['historical development', 'technological innovations'],
      explanation: 'Complete the summary with appropriate phrases from the passage.'
    })
    
    return questions
  }
  
  // ================= WRITING TASKS =================
  const generateWritingTasks = (testNumber) => {
    const task1Types = [
      {
        type: 'line-graph',
        title: 'Electricity Production by Source',
        description: 'The line graph shows electricity production by source in a European country from 1990 to 2020.',
        data: {
          labels: ['1990', '1995', '2000', '2005', '2010', '2015', '2020'],
          datasets: [
            { label: 'Coal', data: [40, 45, 35, 25, 20, 15, 10] },
            { label: 'Natural Gas', data: [20, 25, 30, 35, 40, 35, 30] },
            { label: 'Nuclear', data: [25, 25, 25, 20, 15, 15, 15] },
            { label: 'Renewables', data: [15, 15, 20, 25, 30, 40, 50] }
          ]
        }
      },
      {
        type: 'bar-chart',
        title: 'Student Enrollment by Faculty',
        description: 'The bar chart shows student enrollment in different university faculties from 2015 to 2020.',
        data: {
          faculties: ['Engineering', 'Business', 'Arts', 'Science', 'Medicine'],
          years: ['2015', '2016', '2017', '2018', '2019', '2020']
        }
      },
      {
        type: 'pie-chart',
        title: 'Energy Consumption Distribution',
        description: 'The pie chart shows the distribution of energy consumption sources in a residential area.',
        data: {
          labels: ['Heating', 'Cooling', 'Lighting', 'Appliances', 'Electronics'],
          percentages: [35, 25, 15, 15, 10]
        }
      },
      {
        type: 'table',
        title: 'Tourist Arrivals by Country',
        description: 'The table shows tourist arrivals in a Southeast Asian country from different regions.',
        data: {
          years: ['2018', '2019', '2020'],
          regions: ['Europe', 'North America', 'Asia', 'Australia']
        }
      },
      {
        type: 'process-diagram',
        title: 'Water Treatment Process',
        description: 'The diagram shows the process of treating wastewater for reuse.',
        steps: ['Collection', 'Screening', 'Primary Treatment', 'Secondary Treatment', 'Disinfection', 'Distribution']
      },
      {
        type: 'map',
        title: 'Town Development',
        description: 'The maps show the development of a coastal town from 1990 to 2020.',
        features: ['Residential areas', 'Commercial centers', 'Industrial zones', 'Recreational facilities', 'Transport networks']
      }
    ]
    
    const task2Topics = [
      {
        question: 'Some people believe that technology has made life more stressful, while others argue it has made life easier. Discuss both views and give your opinion.',
        type: 'discussion',
        keywords: ['technology', 'stress', 'convenience', 'work-life balance']
      },
      {
        question: 'Many countries are experiencing serious problems with their environment, with pollution of land, water, and air. What are these problems and how can they be reduced?',
        type: 'problem-solution',
        keywords: ['pollution', 'environment', 'solutions', 'sustainability']
      },
      {
        question: 'Some people think that governments should spend money on railways rather than roads. To what extent do you agree or disagree?',
        type: 'opinion',
        keywords: ['transportation', 'infrastructure', 'public spending', 'development']
      },
      {
        question: 'More and more people are using computers and electronic devices to access information. Therefore, there is no longer any need to print books, magazines, or newspapers. To what extent do you agree or disagree?',
        type: 'opinion',
        keywords: ['digitalization', 'traditional media', 'information access', 'environment']
      },
      {
        question: 'Some people believe that school children should not be given homework by their teachers, whereas others argue that homework plays an important role in the education of children. Discuss both views and give your own opinion.',
        type: 'discussion',
        keywords: ['education', 'homework', 'learning', 'children development']
      },
      {
        question: 'Many museums charge for admission while others are free. Do you think the advantages of charging admission outweigh the disadvantages?',
        type: 'advantages-disadvantages',
        keywords: ['museums', 'admission fees', 'culture', 'accessibility']
      },
      {
        question: 'Some people think that the best way to reduce crime is to give longer prison sentences. Others, however, believe there are better alternative ways to reduce crime. Discuss both views and give your opinion.',
        type: 'discussion',
        keywords: ['crime', 'punishment', 'rehabilitation', 'justice system']
      },
      {
        question: 'In some countries, the average weight of people is increasing and their levels of health and fitness are decreasing. What do you think are the causes of these problems and what measures could be taken to solve them?',
        type: 'problem-solution',
        keywords: ['health', 'obesity', 'lifestyle', 'prevention']
      },
      {
        question: 'Some people believe that university education should be free for all students, regardless of their financial background. To what extent do you agree or disagree?',
        type: 'opinion',
        keywords: ['education', 'university', 'funding', 'accessibility']
      },
      {
        question: 'With the increasing use of mobile phones and computers, fewer people are writing letters. Some people think that the traditional skill of writing letters will disappear completely. To what extent do you agree or disagree?',
        type: 'opinion',
        keywords: ['communication', 'technology', 'traditional skills', 'cultural preservation']
      }
    ]
    
    return [
      {
        task: 1,
        type: task1Types[testNumber % task1Types.length].type,
        description: task1Types[testNumber % task1Types.length].description,
        data: task1Types[testNumber % task1Types.length].data,
        wordLimit: 150,
        time: 20,
        assessmentCriteria: [
          'Task Achievement',
          'Coherence and Cohesion', 
          'Lexical Resource',
          'Grammatical Range and Accuracy'
        ]
      },
      {
        task: 2,
        question: task2Topics[testNumber % task2Topics.length].question,
        type: task2Topics[testNumber % task2Topics.length].type,
        keywords: task2Topics[testNumber % task2Topics.length].keywords,
        wordLimit: 250,
        time: 40,
        assessmentCriteria: [
          'Task Response',
          'Coherence and Cohesion',
          'Lexical Resource',
          'Grammatical Range and Accuracy'
        ]
      }
    ]
  }
  
  // ================= SPEAKING QUESTIONS =================
  const generateSpeakingQuestions = (testNumber) => {
    const part1Topics = [
      ['Work', 'Study', 'Hometown', 'Home'],
      ['Family', 'Friends', 'Neighborhood', 'Daily routine'],
      ['Weather', 'Seasons', 'Travel', 'Transportation'],
      ['Food', 'Cooking', 'Restaurants', 'Eating habits'],
      ['Hobbies', 'Sports', 'Entertainment', 'Leisure activities'],
      ['Music', 'Movies', 'Books', 'Art'],
      ['Technology', 'Internet', 'Social media', 'Mobile phones'],
      ['Shopping', 'Fashion', 'Clothes', 'Online shopping']
    ]
    
    const part2Topics = [
      {
        topic: 'Describe a book you recently read',
        points: [
          'What the book is about',
          'When you read it',
          'Why you chose to read it',
          'And explain how you felt about it'
        ]
      },
      {
        topic: 'Describe an important decision you made',
        points: [
          'What the decision was',
          'When you made it',
          'What the results of the decision were',
          'And explain why it was important'
        ]
      },
      {
        topic: 'Describe a memorable journey you had',
        points: [
          'Where you went',
          'When you went there',
          'Who you went with',
          'And explain why it was memorable'
        ]
      },
      {
        topic: 'Describe a skill you want to learn',
        points: [
          'What the skill is',
          'Why you want to learn it',
          'How you plan to learn it',
          'And explain how it might be useful to you'
        ]
      },
      {
        topic: 'Describe a place you visited as a tourist',
        points: [
          'Where the place is',
          'When you visited it',
          'What you did there',
          'And explain why you enjoyed visiting it'
        ]
      },
      {
        topic: 'Describe a person who has influenced you',
        points: [
          'Who the person is',
          'How you know this person',
          'What this person is like',
          'And explain how this person has influenced you'
        ]
      },
      {
        topic: 'Describe an interesting conversation you had',
        points: [
          'Who you had the conversation with',
          'When you had it',
          'What you talked about',
          'And explain why it was interesting'
        ]
      },
      {
        topic: 'Describe a piece of technology you find useful',
        points: [
          'What the technology is',
          'How you use it',
          'How long you have been using it',
          'And explain why you find it useful'
        ]
      }
    ]
    
    const part3Topics = [
      {
        theme: 'Education and learning',
        questions: [
          'How has education changed in your country in recent years?',
          'What are the advantages of studying abroad?',
          'Do you think traditional classrooms will disappear in the future?',
          'How important are extracurricular activities for students?'
        ]
      },
      {
        theme: 'Technology and society',
        questions: [
          'How has technology affected communication between people?',
          'What are the positive and negative effects of social media?',
          'Do you think artificial intelligence will replace human jobs?',
          'How can technology help solve environmental problems?'
        ]
      },
      {
        theme: 'Environment and pollution',
        questions: [
          'What are the main environmental problems in your country?',
          'How can individuals help protect the environment?',
          'Do you think governments should do more to protect the environment?',
          'What are the advantages and disadvantages of using renewable energy?'
        ]
      },
      {
        theme: 'Work and employment',
        questions: [
          'What skills are important for finding a good job today?',
          'Do you think people should change jobs frequently?',
          'How has the workplace changed in recent years?',
          'What are the advantages of working from home?'
        ]
      },
      {
        theme: 'Culture and traditions',
        questions: [
          'How important is it to preserve traditional customs?',
          'How has globalization affected local cultures?',
          'Do you think young people are losing touch with their cultural heritage?',
          'What are the benefits of cultural exchange programs?'
        ]
      },
      {
        theme: 'Health and lifestyle',
        questions: [
          'Why do many people have unhealthy lifestyles today?',
          'How can governments encourage people to be healthier?',
          'What are the benefits of regular exercise?',
          'How important is mental health compared to physical health?'
        ]
      }
    ]
    
    const selectedPart1 = part1Topics[testNumber % part1Topics.length]
    const selectedPart2 = part2Topics[testNumber % part2Topics.length]
    const selectedPart3 = part3Topics[testNumber % part3Topics.length]
    
    return [
      {
        part: 1,
        duration: '4-5 minutes',
        questions: [
          {
            question: `Let's talk about your ${selectedPart1[0]}. What do you do?`,
            followUps: [
              'Why did you choose this?',
              'What do you enjoy about it?',
              'Would you recommend it to others?'
            ],
            tips: [
              'Give detailed answers',
              'Use personal examples',
              'Speak naturally and confidently'
            ]
          },
          {
            question: `Now let's talk about ${selectedPart1[1]}. How important is it to you?`,
            followUps: [
              'How has it changed over time?',
              'What are the benefits of it?',
              'How do you think it will change in the future?'
            ],
            tips: [
              'Show your personality',
              'Use appropriate vocabulary',
              'Maintain good eye contact'
            ]
          },
          {
            question: `Finally, let's discuss ${selectedPart1[2]}. What do you like about it?`,
            followUps: [
              'What would you like to change about it?',
              'How does it compare to other places?',
              'What are its unique features?'
            ],
            tips: [
              'Be specific with examples',
              'Use a range of grammatical structures',
              'Dont memorize answers'
            ]
          }
        ]
      },
      {
        part: 2,
        duration: '3-4 minutes',
        cueCard: {
          topic: selectedPart2.topic,
          points: selectedPart2.points,
          preparationTime: '1 minute',
          speakingTime: '1-2 minutes'
        },
        tips: [
          'Use the preparation time wisely',
          'Cover all points on the cue card',
          'Keep speaking for the full 2 minutes',
          'Use past experiences and examples'
        ],
        sampleAnswer: `I'd like to talk about ${selectedPart2.topic.toLowerCase()}. This is something that has had a significant impact on me. ${selectedPart2.points[0].toLowerCase()}. I remember ${selectedPart2.points[1].toLowerCase()}. The reason ${selectedPart2.points[2].toLowerCase()}. Overall, ${selectedPart2.points[3].toLowerCase()} and it was a valuable experience that taught me important lessons.`
      },
      {
        part: 3,
        duration: '4-5 minutes',
        theme: selectedPart3.theme,
        questions: selectedPart3.questions.map((q, i) => ({
          question: q,
          followUps: [
            'Could you explain that in more detail?',
            'What about the opposite perspective?',
            'How does this compare to other countries?'
          ],
          tips: [
            'Give balanced arguments',
            'Use academic vocabulary',
            'Support your points with examples',
            'Show critical thinking skills'
          ]
        }))
      }
    ]
  }
  
  // ================= ANSWER KEYS =================
  const generateListeningAnswers = (testNumber) => {
    const answers = {}
    for (let i = 1; i <= 40; i++) {
      if (i <= 10) {
        answers[i] = testNumber % 4 // Multiple choice
      } else if (i <= 20) {
        answers[i] = ['50', '$25', 'ID card', '9:30 AM'][(i - 11) % 4]
      } else if (i <= 30) {
        answers[i] = 'safety regulations'
      } else {
        answers[i] = ['improved efficiency', 'cost reduction'][(i - 31) % 2]
      }
    }
    return answers
  }
  
  const generateReadingAnswers = (testNumber) => {
    const answers = {}
    let questionId = 1
    
    // Passage 1 answers
    for (let i = 1; i <= 13; i++) {
      if (i <= 5) {
        answers[questionId++] = (testNumber + i) % 4
      } else if (i <= 8) {
        answers[questionId++] = ['True', 'False', 'Not Given'][(testNumber + i) % 3]
      } else if (i <= 12) {
        answers[questionId++] = 'heading_' + ((testNumber + i) % 5)
      } else {
        answers[questionId++] = 'historical development'
      }
    }
    
    // Passage 2 answers
    for (let i = 1; i <= 13; i++) {
      if (i <= 5) {
        answers[questionId++] = (testNumber + i + 13) % 4
      } else if (i <= 8) {
        answers[questionId++] = ['True', 'False', 'Not Given'][(testNumber + i + 13) % 3]
      } else if (i <= 12) {
        answers[questionId++] = 'heading_' + ((testNumber + i + 13) % 5)
      } else {
        answers[questionId++] = 'technological innovations'
      }
    }
    
    // Passage 3 answers
    for (let i = 1; i <= 14; i++) {
      if (i <= 5) {
        answers[questionId++] = (testNumber + i + 26) % 4
      } else if (i <= 8) {
        answers[questionId++] = ['True', 'False', 'Not Given'][(testNumber + i + 26) % 3]
      } else if (i <= 12) {
        answers[questionId++] = 'heading_' + ((testNumber + i + 26) % 5)
      } else {
        answers[questionId++] = 'psychological factors'
      }
    }
    
    return answers
  }
  
  // Export all data
  export const mockTestData = generateMockTests()
  
  // Helper function to get specific test
  export const getTestById = (id) => {
    const tests = generateMockTests()
    return tests.find(test => test.id === id) || tests[0]
  }
  
  // Calculate band score based on correct answers
  export const calculateBandScore = (correctAnswers, totalQuestions, section) => {
    let band = 0
    
    if (section === 'listening' || section === 'reading') {
      const percentage = (correctAnswers / totalQuestions) * 100
      
      if (percentage >= 90) band = 9.0
      else if (percentage >= 85) band = 8.5
      else if (percentage >= 80) band = 8.0
      else if (percentage >= 75) band = 7.5
      else if (percentage >= 70) band = 7.0
      else if (percentage >= 65) band = 6.5
      else if (percentage >= 60) band = 6.0
      else if (percentage >= 55) band = 5.5
      else if (percentage >= 50) band = 5.0
      else if (percentage >= 45) band = 4.5
      else if (percentage >= 40) band = 4.0
      else if (percentage >= 35) band = 3.5
      else if (percentage >= 30) band = 3.0
      else band = 2.5
    }
    
    return band
  }