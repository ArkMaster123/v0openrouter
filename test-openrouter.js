// Load environment variables
require('dotenv').config();

// Test OpenRouter connection
const testOpenRouter = async () => {
  try {
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': process.env.OPENROUTER_APP_NAME || 'noah-santoni-portfolio',
        'X-Title': 'Noah Santoni Portfolio'
      },
      body: JSON.stringify({
        model: process.env.OPENROUTER_MODEL || 'openai/gpt-4o',
        messages: [
          {
            role: 'user',
            content: 'Hello! Can you respond with "OpenRouter connection successful!"'
          }
        ],
        max_tokens: 50
      })
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log('✅ OpenRouter connection successful!');
    console.log('Response:', data.choices[0].message.content);
    return true;
  } catch (error) {
    console.error('❌ OpenRouter connection failed:', error.message);
    return false;
  }
};

// Run the test
testOpenRouter();
