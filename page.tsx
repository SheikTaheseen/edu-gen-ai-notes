'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Navigation } from '@/components/navigation';
import { QuizForm } from '@/components/quiz/quiz-form';
import { QuizPlayer } from '@/components/quiz/quiz-player';
import { QuizResults } from '@/components/quiz/quiz-results';
import { Lightbulb } from 'lucide-react';

interface Question {
  question: string;
  options: string[];
  correct: number;
}

// Mock quiz generator
const generateMockQuiz = (topic: string, difficulty: string, numQuestions: number): Question[] => {
  const questions: Record<string, Record<string, Question[]>> = {
    easy: {
      sample: [
        {
          question: `What is the primary focus of ${topic}?`,
          options: ['Understanding fundamentals', 'Advanced theory', 'Expert knowledge', 'Historical context'],
          correct: 0,
        },
        {
          question: `Which of these is a key concept in ${topic}?`,
          options: ['Basic principle', 'Complex formula', 'Advanced technique', 'Expert strategy'],
          correct: 0,
        },
        {
          question: `How is ${topic} typically applied?`,
          options: ['In real-world scenarios', 'Only in theory', 'Never in practice', 'Only for experts'],
          correct: 0,
        },
        {
          question: `What is an important step in ${topic}?`,
          options: ['Start with basics', 'Skip fundamentals', 'Only use advanced techniques', 'Ignore principles'],
          correct: 0,
        },
        {
          question: `${topic} is best learned through:`,
          options: ['Practice and study', 'Memorization only', 'Theory only', 'Guessing'],
          correct: 0,
        },
      ],
    },
    medium: {
      sample: [
        {
          question: `What are the intermediate concepts in ${topic}?`,
          options: ['Pattern recognition and optimization', 'Just memorization', 'Only theoretical knowledge', 'Random facts'],
          correct: 0,
        },
        {
          question: `How do you apply ${topic} in complex scenarios?`,
          options: ['Analyze and optimize', 'Use template solutions', 'Avoid complexity', 'Guess answers'],
          correct: 0,
        },
        {
          question: `Which is a common challenge in ${topic}?`,
          options: ['Performance optimization', 'Basic understanding', 'Spelling topics', 'Naming things'],
          correct: 0,
        },
        {
          question: `${topic} requires understanding of:`,
          options: ['Foundational concepts and advanced patterns', 'Only basics', 'No prerequisites', 'Random knowledge'],
          correct: 0,
        },
        {
          question: `The best practice for ${topic} is to:`,
          options: ['Start simple, gradually increase complexity', 'Jump to advanced topics', 'Ignore best practices', 'Follow trends blindly'],
          correct: 0,
        },
      ],
    },
    hard: {
      sample: [
        {
          question: `What are the theoretical foundations of ${topic}?`,
          options: ['Advanced mathematical models and research', 'Basic facts', 'Simple concepts', 'Urban legends'],
          correct: 0,
        },
        {
          question: `How does ${topic} relate to cutting-edge research?`,
          options: ['Enables innovation and new discoveries', 'Only historical interest', 'Irrelevant to modern work', 'Just academic'],
          correct: 0,
        },
        {
          question: `In ${topic}, what is the relationship between theory and practice?`,
          options: ['Theory informs practice, which validates theory', 'They are unrelated', 'Theory is irrelevant', 'Practice alone is sufficient'],
          correct: 0,
        },
        {
          question: `How do experts approach ${topic}?`,
          options: ['Deep understanding with nuanced decision-making', 'Following rules strictly', 'Random experimentation', 'Copying others'],
          correct: 0,
        },
        {
          question: `${topic} at an expert level involves:`,
          options: ['Research, innovation, and teaching others', 'Just applying known techniques', 'Avoiding challenges', 'Working alone'],
          correct: 0,
        },
      ],
    },
  };

  const questionPool = questions[difficulty]?.sample || questions.medium.sample;
  return questionPool.slice(0, numQuestions);
};

type QuizState = 'form' | 'playing' | 'results';

export default function QuizPage() {
  const [state, setState] = useState<QuizState>('form');
  const [isLoading, setIsLoading] = useState(false);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [formData, setFormData] = useState({ topic: '', difficulty: '', numQuestions: '' });
  const [score, setScore] = useState(0);

  const handleStartQuiz = async (data: {
    topic: string;
    difficulty: string;
    numQuestions: string;
  }) => {
    setIsLoading(true);
    setFormData(data);

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const generatedQuestions = generateMockQuiz(
      data.topic,
      data.difficulty,
      parseInt(data.numQuestions)
    );
    setQuestions(generatedQuestions);
    setState('playing');
    setIsLoading(false);
  };

  const handleQuizComplete = (finalScore: number, total: number) => {
    setScore(finalScore);
    setState('results');
  };

  const handleRestart = () => {
    setState('form');
    setQuestions([]);
    setScore(0);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Background animations */}
      <motion.div
        className="absolute top-40 right-20 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 pointer-events-none"
        animate={{ x: [0, 50, 0], y: [0, -50, 0] }}
        transition={{ duration: 12, repeat: Infinity }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
              <Lightbulb className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-foreground">Smart Quiz</h1>
          </div>
          <p className="text-muted-foreground text-lg">
            Test your knowledge with AI-generated quizzes
          </p>
        </motion.div>

        {/* Content Area */}
        <motion.div
          key={state}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto"
        >
          {state === 'form' && (
            <div className="bg-card border border-border/30 rounded-xl p-8 glass-dark">
              <h2 className="text-2xl font-bold mb-6 text-foreground">
                Create Your Quiz
              </h2>
              <QuizForm
                onSubmit={handleStartQuiz}
                isLoading={isLoading}
              />
            </div>
          )}

          {state === 'playing' && (
            <div className="bg-card border border-border/30 rounded-xl p-8 glass-dark">
              <QuizPlayer
                questions={questions}
                isLoading={isLoading}
                onComplete={handleQuizComplete}
              />
            </div>
          )}

          {state === 'results' && (
            <div className="bg-card border border-border/30 rounded-xl p-8 glass-dark">
              <QuizResults
                score={score}
                total={questions.length}
                topic={formData.topic}
                onRestart={handleRestart}
              />
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
