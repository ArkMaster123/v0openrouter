require('dotenv').config();

const testOpenRouterIntegration = async () => {
  try {
    console.log('🧪 Testing OpenRouter integration...');
    
    const response = await fetch('http://localhost:3001/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messages: [
          {
            role: 'user',
            content: 'Hello! Please respond with just the word "SUCCESS" to confirm OpenRouter is working.'
          }
        ],
        modelId: 'gpt-5'
      })
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    console.log('✅ Chat endpoint responded successfully!');
    console.log('Status:', response.status);
    
    // Read the streaming response
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      
      const chunk = decoder.decode(value);
      console.log('Chunk:', chunk);
    }
    
    return true;
  } catch (error) {
    console.error('❌ OpenRouter integration test failed:', error.message);
    return false;
  }
};

// Run the test
testOpenRouterIntegration();
