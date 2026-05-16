import Groq from 'groq-sdk';

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function generateNotes(topic: string, difficulty: string) {
  const message = await groq.messages.create({
    model: 'mixtral-8x7b-32768',
    max_tokens: 2048,
    messages: [
      {
        role: 'user',
        content: `Create comprehensive study notes for the topic "${topic}" at ${difficulty} level. Format with:
1. Overview
2. Key Concepts
3. Important Points
4. Summary
Keep it concise and well-structured.`,
      },
    ],
  });

  return message.content[0].type === 'text' ? message.content[0].text : '';
}

export async function generateLesson(topic: string, difficulty: string) {
  const message = await groq.messages.create({
    model: 'mixtral-8x7b-32768',
    max_tokens: 2048,
    messages: [
      {
        role: 'user',
        content: `Create a step-by-step lesson for "${topic}" at ${difficulty} level. Format as numbered steps with:
1. Brief explanation of each concept
2. Practical examples
3. Key takeaways per step
Keep it educational and progressive.`,
      },
    ],
  });

  return message.content[0].type === 'text' ? message.content[0].text : '';
}

export async function generateQuiz(topic: string, difficulty: string) {
  const message = await groq.messages.create({
    model: 'mixtral-8x7b-32768',
    max_tokens: 1024,
    messages: [
      {
        role: 'user',
        content: `Generate 5 multiple choice questions about "${topic}" at ${difficulty} level. Format each as:
Q[number]: [Question]
A) [Option 1]
B) [Option 2]
C) [Option 3]
D) [Option 4]
Answer: [Correct Letter]`,
      },
    ],
  });

  return message.content[0].type === 'text' ? message.content[0].text : '';
}

export async function chatWithAssistant(message: string, conversationHistory: Array<{ role: string; content: string }>) {
  const response = await groq.messages.create({
    model: 'mixtral-8x7b-32768',
    max_tokens: 1024,
    messages: [
      ...conversationHistory,
      {
        role: 'user',
        content: message,
      },
    ] as any,
  });

  return response.content[0].type === 'text' ? response.content[0].text : '';
}
