import { Question } from './types'

export const sampleQuestions: Question[] = [
  {
    id: 'q1',
    text: 'Which planet is known as the Red Planet?',
    options: ['Venus', 'Mars', 'Jupiter', 'Saturn'],
    correctIndex: 1,
    durationSeconds: 15,
  },
  {
    id: 'q2',
    text: 'What is the largest ocean on Earth?',
    options: ['Atlantic', 'Indian', 'Arctic', 'Pacific'],
    correctIndex: 3,
    durationSeconds: 15,
  },
  {
    id: 'q3',
    text: 'Who painted the Mona Lisa?',
    options: ['Van Gogh', 'Picasso', 'Da Vinci', 'Rembrandt'],
    correctIndex: 2,
    durationSeconds: 20,
  },
]
