import OpenAI from 'openai';

function getOpenAIClient(): OpenAI {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    throw new Error('OPENAI_API_KEY fehlt. Bitte in Vercel oder .env.local setzen.');
  }

  return new OpenAI({ apiKey });
}

export async function analyzeWithGPT(systemPrompt: string, userPrompt: string): Promise<string> {
  const openai = getOpenAIClient();

  const response = await openai.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt },
    ],
    temperature: 0.3,
  });

  return response.choices[0]?.message?.content || '';
}

export async function analyzeStructured<T>(
  systemPrompt: string,
  userPrompt: string,
  parser: (raw: string) => T
): Promise<T> {
  const raw = await analyzeWithGPT(systemPrompt, userPrompt);
  return parser(raw);
}
