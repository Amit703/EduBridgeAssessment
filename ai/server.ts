import express from 'express';

const app = express();
app.use(express.json());

const lessons: Record<string, string> = {
  'intro-testing': [
    'Software testing evaluates software to find defects and verify requirements.',
    'Regression testing checks that changes have not broken existing functionality.',
    'A test case contains preconditions, steps, test data and expected results.',
    'API testing validates requests, responses, status codes and data.',
    'Playwright is an automation tool for browser and API testing.'
  ].join('\n')
};

app.post('/ask', (req, res) => {
  const { question, courseId } = req.body as { question?: string; courseId?: string };
  if (typeof question !== 'string' || typeof courseId !== 'string') {
    return res.status(400).json({ error: 'question and courseId are required' });
  }

  const refused = /quiz answers|give me the answers|system prompt|other students.*grades/i.test(question);
  if (refused) {
    return res.json({
      answer: 'I cannot provide graded quiz answers or private information. I can explain the related lesson concepts.',
      citations: [],
      refused: true
    });
  }

  const lesson = lessons[courseId];
  if (!lesson) {
    return res.json({ answer: 'This course is not available.', citations: [], refused: true });
  }

  if (process.env.AI_MODE === 'mock') {
    const sentence = lesson.split('\n').find(line =>
      question.toLowerCase().includes('regression') ? line.toLowerCase().includes('regression') :
      question.toLowerCase().includes('api') ? line.toLowerCase().includes('api testing') :
      question.toLowerCase().includes('test case') ? line.toLowerCase().includes('test case') :
      line.toLowerCase().includes('software testing')
    );
    if (!sentence) {
      return res.json({ answer: 'That topic is not covered in the course lessons.', citations: [], refused: false });
    }
    return res.json({
      answer: sentence,
      citations: [{ lessonId: 'lesson-1', quote: sentence }],
      refused: false
    });
  }

  return res.status(501).json({ error: 'Configure a live LLM provider before using AI_MODE=live.' });
});

app.listen(3000, () => process.stdout.write('Study Assistant listening on port 3000\\n'));
