
export type Speaker = 'Customer' | 'Waiter';

export type VideoFormat = 'landscape' | 'short';

export type LessonVideo = {
  id: string;
  title: string;
  channel: string;
  format: VideoFormat;
};

export const course = {
  brand: 'Boston English Center',
  unit: 'UNIT 4: “COMMON COMPLAINTS”',
  level: 'A2 Advanced',
  lessonNumber: 'LESSON 2',
  title: 'Restaurant Complaints',
  subtitle: 'Restaurant Complaints: Making and Handling Complaints',
  breadcrumb: ['Home', 'Free English Materials', 'U4 - Common Complaints'],
};

export const objectives = [
  'describe problems with products or services',
  'make complaints politely in shops or restaurants',
  'ask for help or solutions',
  'use customer service vocabulary',
  'role-play customer complaint situations',
];

export const warmUp = {
  label: 'practice.1',
  title: 'Warm-Up Revision Activity',
  heading: 'Neighbour Complaints',
  instruction: 'Match the complaints with the responses.',
  pairs: [
    {
      complaint: 'Hi, excuse me. Your music is very loud at night. Could you please turn it down?',
      response: "Sorry! I'm having a small party tonight, but I'll lower the music.",
    },
    {
      complaint: 'Could you please stop parking in front of my garage?',
      response: "I'm really sorry. I'll park somewhere else from now on.",
    },
    {
      complaint: 'Your dog keeps barking very early in the morning. I can’t sleep well.',
      response: "I'm sorry about that. I'll try to keep the dog inside at night.",
    },
    {
      complaint: 'The washing machine is very loud every evening. Can you do the laundry earlier?',
      response: 'Of course. That is a good idea. I will try to finish before 8 p.m.',
    },
    {
      complaint: 'There is a bad smell coming from your apartment sometimes.',
      response: "Oh, I didn't realize that. I'll check the problem.",
    },
  ],
};

export const discussion = {
  heading: 'Restaurant Complaints',
  questions: [
    'What problems can people have in restaurants?',
    'Have you ever received cold or bad food in a restaurant?',
    'What do you usually do when there is a problem with your order?',
    'Is it important for waiters to be polite? Why?',
    'How should restaurants respond to customer complaints?',
  ],
};

export const dialogue1 = {
  title: 'Restaurant Complaints',
  videoLabel: 'Watch the conversation',
  video: {
    id: 'xrjELw1ZKe8',
    title: 'Complaining at a Restaurant | Real English Conversations for Intermediate Learners',
    channel: 'Speak English with Lingbird',
    format: 'landscape',
  } satisfies LessonVideo,
  lines: [
    { speaker: 'Customer' as Speaker, text: 'Excuse me. Could I tell you something about my food?' },
    { speaker: 'Waiter' as Speaker, text: 'Of course. What’s the problem?' },
    {
      speaker: 'Customer' as Speaker,
      text: 'My chicken pasta is cold and the chicken looks a little undercooked.',
    },
    {
      speaker: 'Waiter' as Speaker,
      text: 'I’m very sorry about that. That shouldn’t happen. Let me take it back to the kitchen.',
    },
    { speaker: 'Customer' as Speaker, text: 'Thank you.' },
    {
      speaker: 'Waiter' as Speaker,
      text: 'Would you like the same dish again or something different?',
    },
    {
      speaker: 'Customer' as Speaker,
      text: 'The same dish is fine, but please make sure it’s cooked well.',
    },
    {
      speaker: 'Waiter' as Speaker,
      text: 'No problem. I’ll tell the chef. Thank you for your patience.',
    },
    { speaker: 'Customer' as Speaker, text: 'Thanks for helping.' },
    {
      speaker: 'Waiter' as Speaker,
      text: 'While you wait, can I offer you a free drink? Maybe a soft drink or some water?',
    },
    { speaker: 'Customer' as Speaker, text: 'A glass of water would be great. Thank you.' },
    { speaker: 'Waiter' as Speaker, text: 'Of course. I’ll bring that right away.' },
    {
      speaker: 'Waiter' as Speaker,
      text: 'Here is your new chicken pasta. Could you check if it’s okay now?',
    },
    { speaker: 'Customer' as Speaker, text: 'Yes, it’s hot and tastes good now.' },
    { speaker: 'Waiter' as Speaker, text: 'Wonderful. We also removed it from your bill.' },
    { speaker: 'Customer' as Speaker, text: 'Oh, thank you very much.' },
    { speaker: 'Waiter' as Speaker, text: 'You’re welcome. Enjoy the rest of your meal.' },
  ],
};

export const vocab1 = {
  title: 'New Vocabulary',
  words: [
    { word: 'undercooked', meaning: 'not cooked enough' },
    { word: 'dish', meaning: 'a type of prepared food' },
    { word: 'kitchen', meaning: 'the place where food is cooked' },
    { word: 'chef', meaning: 'the main cook in a restaurant' },
    { word: 'patience', meaning: 'waiting calmly' },
    { word: 'offer', meaning: 'to give something' },
    { word: 'free drink', meaning: 'a drink with no cost' },
    { word: 'bill', meaning: 'the paper showing the total cost' },
    { word: 'remove from the bill', meaning: 'not charge money for something' },
    { word: 'make sure', meaning: 'check carefully' },
  ],
};

export type QuizItem =
  | { type: 'choice'; question: string; options: string[]; answer: number }
  | { type: 'gap'; question: string; answer: string }
  | { type: 'boolean'; question: string; answer: boolean };

export const quiz1: QuizItem[] = [
  {
    type: 'choice',
    question: 'What was wrong with the pasta?',
    options: ['It was too spicy', 'It was cold', 'It was expensive'],
    answer: 1,
  },
  {
    type: 'choice',
    question: 'What did the waiter offer the customer?',
    options: ['A dessert', 'A free drink', 'Another table'],
    answer: 1,
  },
  {
    type: 'choice',
    question: 'What happened at the end?',
    options: [
      'The customer left angry',
      'The food stayed cold',
      'The restaurant removed the dish from the bill',
    ],
    answer: 2,
  },
  { type: 'gap', question: 'The chicken pasta was ______.', answer: 'cold' },
  { type: 'gap', question: 'The waiter offered a free ______.', answer: 'drink' },
  {
    type: 'boolean',
    question: 'The customer asked for a different dish.',
    answer: false,
  },
  {
    type: 'boolean',
    question: 'The waiter listened politely and solved the problem.',
    answer: true,
  },
];

export const vocabMatch = {
  label: 'practice.2',
  title: 'Match the words with their definitions',
  words: ['undercooked', 'chef', 'patience', 'offer', 'bill'],
  definitions: [
    'to give something',
    'waiting calmly',
    'not cooked enough',
    'the paper showing the total cost',
    'the main cook in a restaurant',
  ],
  answers: [2, 4, 1, 0, 3],
};

export const dialogue2 = {
  title: 'Handling Complaints About Food Orders',
  note: 'After watching the video, practise reading it and role-play it.',
  video: {
    id: 'sHpARrjhGj4',
    title: 'Wrong Food Order – English for Diners – Practice Real-Life Conversations',
    channel: 'English Is Fun',
    format: 'short',
  } satisfies LessonVideo,
  lines: [
    { speaker: 'Customer' as Speaker, text: 'Excuse me. I think there’s a mistake with my order.' },
    { speaker: 'Waiter' as Speaker, text: 'I’m sorry about that. What seems to be the problem?' },
    {
      speaker: 'Customer' as Speaker,
      text: 'I ordered the chicken sandwich, but this looks like beef.',
    },
    {
      speaker: 'Waiter' as Speaker,
      text: 'Let me check your order. You’re right. That is beef. I apologize.',
    },
    {
      speaker: 'Customer' as Speaker,
      text: 'It’s okay. Can I please get the chicken sandwich instead?',
    },
    {
      speaker: 'Waiter' as Speaker,
      text: 'Of course. I’ll take this back and bring the correct one right away.',
    },
    { speaker: 'Customer' as Speaker, text: 'Also, could I get some extra napkins, please?' },
    { speaker: 'Waiter' as Speaker, text: 'Sure. I’ll bring napkins with your sandwich.' },
    { speaker: 'Customer' as Speaker, text: 'Is the chicken sandwich spicy?' },
    { speaker: 'Waiter' as Speaker, text: 'No, it’s not spicy. It’s made with a mild sauce.' },
    {
      speaker: 'Customer' as Speaker,
      text: 'That sounds good. I’m looking forward to it.',
    },
  ],
};

export const listening = {
  title: 'Undercooked Steak Surprise',
  instruction: 'Listen and choose the correct answer.',
  lines: [
    {
      speaker: 'Customer' as Speaker,
      text: 'Excuse me, I ordered my steak medium, but it’s almost rare.',
    },
    {
      speaker: 'Waiter' as Speaker,
      text: 'I apologize for that. Would you like me to have it cooked a bit more?',
    },
    { speaker: 'Customer' as Speaker, text: 'Yes, I would appreciate that. Thank you.' },
    {
      speaker: 'Waiter' as Speaker,
      text: 'No problem. I’ll take it back to the kitchen right away.',
    },
    {
      speaker: 'Customer' as Speaker,
      text: 'Thanks. While you’re at it, could you also bring me some fresh fries?',
    },
    {
      speaker: 'Waiter' as Speaker,
      text: 'Certainly, I’ll have everything sorted for you as quickly as possible.',
    },
  ],
  questions: [
    {
      question: 'How did the customer want the steak cooked?',
      options: ['Rare', 'Medium', 'Well done'],
      answer: 1,
    },
    {
      question: 'What was wrong with the steak?',
      options: ['It was cold', 'It was burned', 'It was almost rare'],
      answer: 2,
    },
    {
      question: 'What did the waiter do?',
      options: ['Ignored the customer', 'Apologized and offered help', 'Changed the table'],
      answer: 1,
    },
    {
      question: 'What else did the customer ask for?',
      options: ['Salad', 'Soup', 'Fresh fries'],
      answer: 2,
    },
    {
      question: 'Where would the waiter take the steak?',
      options: ['To the manager', 'To the kitchen', 'To another customer'],
      answer: 1,
    },
  ],
};

export const vocab2 = {
  title: 'New Vocabulary',
  words: [
    { word: 'medium', meaning: 'steak cooked in the middle level (not rare, not well done)' },
    { word: 'rare', meaning: 'meat that is cooked very lightly' },
    { word: 'apologize', meaning: 'to say sorry' },
    { word: 'appreciate', meaning: 'to be thankful for something' },
    { word: 'kitchen', meaning: 'the place where food is prepared' },
    { word: 'fresh fries', meaning: 'newly cooked potato fries' },
    { word: 'certainly', meaning: 'of course / definitely' },
    { word: 'sorted', meaning: 'fixed or arranged correctly' },
    { word: 'right away', meaning: 'immediately' },
    { word: 'as quickly as possible', meaning: 'very fast' },
  ],
};

export const apologyLanguage = {
  title: 'Apologies in a Restaurant',
  subtitle: 'Complaints & Resolutions',
  columns: [
    {
      step: '1',
      heading: 'Apologizing',
      explanation: 'The staff apologizes for the problem.',
      quote: 'I’m very sorry about that.',
      expressions: [
        'I’m very sorry for the inconvenience.',
        'I apologize for the mistake.',
        'That’s our fault.',
        'I’m sorry we didn’t meet your expectations.',
        'Please accept our apologies.',
      ],
      tone: 'apologize' as const,
    },
    {
      step: '2',
      heading: 'Accepting an apology',
      explanation: 'The customer accepts the apology.',
      quote: 'That’s okay, thank you.',
      expressions: [
        'That’s okay.',
        'Thank you.',
        'I appreciate your apology.',
        'It’s alright.',
        'No worries.',
      ],
      tone: 'accept' as const,
    },
    {
      step: '3',
      heading: 'Refusing an apology',
      explanation: 'The customer is not satisfied and does not accept yet.',
      quote: 'I’m still not satisfied with this.',
      expressions: [
        'I’m still not happy with this.',
        'That’s not acceptable.',
        'I don’t think that’s enough.',
        'I would like a better solution.',
        'I’m disappointed.',
      ],
      tone: 'refuse' as const,
    },
  ],
};

export const unjumble = {
  label: 'practice.3',
  instruction: 'Put the words in the correct order to make a complaint.',
  sentences: [
    'This dish is too spicy.',
    'There’s a mistake with my order.',
    'The chicken sandwich is too spicy.',
    'The food is completely cold.',
    'The steak is overcooked.',
    'The steak is undercooked.',
    'This is the wrong order.',
  ],
};

export const sorting = {
  label: 'practice.4',
  instruction: 'Sort the sentences into the right group.',
  groups: [
    {
      title: 'Explaining the problem',
      items: ['There seems to be a mistake', 'I’m afraid I can’t eat this.'],
    },
    {
      title: 'Making a request',
      items: [
        'Would you mind waiting?',
        'Could you possibly bring me a cloth?',
        'I’d like to order something else, please.',
      ],
    },
    {
      title: 'Responding to the apology',
      items: ['It’s not your fault.', 'Don’t worry about it.'],
    },
    {
      title: 'Making an apology',
      items: ['I’m terribly sorry.', 'I do apologize.'],
    },
  ],
};

export const politeRequests = {
  label: 'practice.5',
  instruction: 'Choose the polite request for each situation.',
  items: [
    {
      situation: 'I’ve been waiting for the waiter for too long',
      requests: [
        'Sorry, could you check on our order, please?',
        'Sorry, could you tell us how long our order will take?',
      ],
    },
    {
      situation: 'The waiter doesn’t notice you',
      requests: ['Excuse me, could you help us, please?', 'Sorry, could we have a moment?'],
    },
    {
      situation: 'I want to take the rest of the food home',
      requests: ['Could I get this to go, please?', 'Can I have a box for the rest of the food?'],
    },
    {
      situation: 'I need more time to decide what to order',
      requests: [
        'Could you give us a few more minutes, please?',
        'Sorry, I’m not ready yet. Give me a bit more time, please.',
      ],
    },
    {
      situation: 'I’m not sure if this sauce is included in the price',
      requests: ['Is the sauce included in the price?', 'Do I need to pay extra for the sauce?'],
    },
    {
      situation: 'The music is too loud in the restaurant',
      requests: [
        'Excuse me, the music is a bit loud. Could you turn it down, please?',
        'Could you turn the music down please?',
      ],
    },
    {
      situation: 'My soup is cold',
      requests: ['Excuse me, the soup is cold, could you heat it, please?'],
    },
  ],
};

export const writing = {
  label: 'practice.5',
  title: 'Writing',
  task: 'You had a problem at a restaurant last weekend. Write a short complaint email to the restaurant manager.',
  checklist: [
    'where you went',
    'what the problem was',
    'what the waiter did',
    'what you want the restaurant to do',
  ],
  wordRange: [40, 60] as [number, number],
  usefulLanguage: [
    'I visited your restaurant on…',
    'There was a problem with…',
    'The food was…',
    'The waiter…',
    'I would like…',
  ],
};

export const wrapUp = {
  title: 'Wrap up',
  question: 'What is a new word or expression you have learnt today?',
  closing: 'Thanks',
};

export type SlideSection = 'Start' | 'Warm-up' | 'Input' | 'Practice' | 'Production';

export type SlideMeta = {
  id: string;
  label: string;
  title: string;
  section: SlideSection;
  indexTitle?: string;
};

export const slideOrder: SlideMeta[] = [
  { id: 'cover', label: '01', title: 'Restaurant Complaints', section: 'Start' },
  { id: 'objectives', label: '02', title: 'Learning Objectives', section: 'Start' },
  { id: 'warm-up', label: '03', title: 'Neighbour Complaints', section: 'Warm-up' },
  { id: 'discussion', label: '04', title: 'Discussion', section: 'Warm-up' },
  { id: 'watch', label: '05', title: 'Watch: Restaurant Complaints', section: 'Input' },
  { id: 'vocab-1', label: '06', title: 'New Vocabulary', section: 'Input' },
  { id: 'quiz', label: '07', title: 'Watch Again & Quiz', section: 'Practice' },
  { id: 'match', label: '08', title: 'Words & Definitions', section: 'Practice' },
  { id: 'roleplay', label: '09', title: 'Handling Complaints', section: 'Practice' },
  { id: 'listening', label: '10', title: 'Undercooked Steak Surprise', section: 'Practice' },
  {
    id: 'vocab-2',
    label: '11',
    title: 'New Vocabulary',
    section: 'Practice',
    indexTitle: 'New Vocabulary · steak',
  },
  { id: 'apologies', label: '12', title: 'Apologies in a Restaurant', section: 'Practice' },
  { id: 'unjumble', label: '13', title: 'Unjumble the Complaint', section: 'Practice' },
  { id: 'sorting', label: '14', title: 'Sort the Sentences', section: 'Practice' },
  { id: 'requests', label: '15', title: 'Polite Requests', section: 'Practice' },
  { id: 'writing', label: '16', title: 'Writing: Complaint Email', section: 'Production' },
  { id: 'wrap-up', label: '17', title: 'Wrap Up', section: 'Production' },
];
