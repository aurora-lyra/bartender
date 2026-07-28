const API_KEY = 'sk-c6hcad11kxv4itgdugs48e1szzjimjzvkbvn783ljr69fy93';
const API_ENDPOINT = 'https://api.mimo.com/v1/chat/completions';

interface AIResponse {
  choices: {
    message: {
      content: string;
    };
  }[];
}

export async function getAIRecommendation(
  prompt: string,
  context: string
): Promise<string> {
  try {
    const response = await fetch(API_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`,
      },
      body: JSON.stringify({
        model: 'mimo-v2.5-pro',
        messages: [
          {
            role: 'system',
            content: `You are a professional bartender and cocktail expert. Based on the user's preferences and context, recommend cocktails. Provide recommendations in JSON format with the following structure: { "recommendations": [{ "name": "Cocktail Name", "reason": "Why this matches", "confidence": 0.9 }] }`,
          },
          {
            role: 'user',
            content: `Context: ${context}\n\nUser request: ${prompt}`,
          },
        ],
        temperature: 0.7,
        max_tokens: 500,
      }),
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data: AIResponse = await response.json();
    return data.choices[0].message.content;
  } catch (error) {
    console.error('AI recommendation error:', error);
    throw error;
  }
}

export async function getMoodBasedRecommendation(mood: string): Promise<string> {
  const context = 'User is looking for a cocktail based on their current mood.';
  return getAIRecommendation(`I'm feeling ${mood}. What cocktail should I make?`, context);
}

export async function getKeywordBasedRecommendation(keywords: string[]): Promise<string> {
  const context = 'User wants a cocktail matching specific flavor profiles.';
  return getAIRecommendation(
    `I want a cocktail that is ${keywords.join(', ')}. What do you recommend?`,
    context
  );
}

export async function getSceneBasedRecommendation(scene: string): Promise<string> {
  const context = 'User needs a cocktail for a specific occasion or scene.';
  return getAIRecommendation(
    `I need a cocktail for ${scene}. What's appropriate?`,
    context
  );
}
