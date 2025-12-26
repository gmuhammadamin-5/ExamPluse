export const testData = [
    // Speaking Tests
    {
      id: 1,
      type: 'speaking',
      title: 'Speaking Practice Test 1',
      description: 'Complete speaking simulation with all three parts',
      duration: 15,
      bandLevel: '6.5-7.5',
      questions: [
        {
          part: 1,
          question: 'Tell me about your hometown.',
          followUp: 'What do you like most about your hometown?'
        },
        {
          part: 2,
          question: 'Describe a book you recently read.',
          followUp: 'You should say: what book it was, when you read it, why you chose it, and how you felt about it.'
        },
        {
          part: 3,
          question: 'How has technology changed reading habits?',
          followUp: 'Do you think people read more or less than in the past?'
        }
      ]
    },
    {
      id: 2,
      type: 'speaking',
      title: 'Speaking Practice Test 2',
      description: 'Focus on part 2 with extended speaking',
      duration: 12,
      bandLevel: '7.0-8.0',
      questions: [
        // ... more questions
      ]
    },
    // Reading Tests
    {
      id: 3,
      type: 'reading',
      title: 'Academic Reading Test 1',
      description: 'Three passages with academic texts',
      duration: 60,
      bandLevel: '6.5-7.5',
      questions: [
        {
          passage: `Climate change is one of the most pressing issues facing humanity today. The scientific consensus is clear that human activities, particularly the burning of fossil fuels and deforestation, are driving unprecedented changes in our planet's climate system. These changes manifest in rising global temperatures, melting polar ice caps, and increasing frequency of extreme weather events.`,
          question: 'What is stated about climate change in the first paragraph?',
          options: [
            'It is a naturally occurring phenomenon',
            'Human activities are the primary cause',
            'It only affects polar regions',
            'Scientists are divided on its causes'
          ],
          correctAnswer: 1
        }
        // ... more questions
      ]
    },
    // Writing Tests
    {
      id: 4,
      type: 'writing',
      title: 'Academic Writing Task 1',
      description: 'Describe and compare data from charts',
      duration: 20,
      bandLevel: '6.0-7.0',
      questions: [
        {
          task: 'The chart below shows the percentage of people using different modes of transportation in a European city between 1960 and 2020. Summarize the information by selecting and reporting the main features, and make comparisons where relevant.',
          wordLimit: 150
        }
      ]
    },
    // Listening Tests
    {
      id: 5,
      type: 'listening',
      title: 'Listening Test 1',
      description: 'Four sections with various audio recordings',
      duration: 30,
      bandLevel: '6.5-7.5',
      questions: [
        {
          audio: 'conversation-about-accommodation',
          question: 'What type of accommodation is the student looking for?',
          options: [
            'Shared apartment',
            'University dormitory',
            'Private studio',
            'Homestay'
          ],
          correctAnswer: 2
        }
        // ... more questions
      ]
    }
    // ... more tests up to 20
  ]