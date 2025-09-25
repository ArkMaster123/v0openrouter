require('dotenv').config();

const generatePortfolioFiles = async () => {
  try {
    console.log('🚀 Generating Noah Santoni portfolio files...');
    
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': process.env.OPENROUTER_APP_NAME || 'noah-santoni-portfolio',
        'X-Title': 'Noah Santoni Portfolio Generator'
      },
      body: JSON.stringify({
        model: process.env.OPENROUTER_MODEL || 'openai/gpt-4o',
        messages: [
          {
            role: 'system',
            content: 'You are a professional web developer. Generate complete, modern portfolio website files for Noah Santoni, a developer. Create a Next.js 15 app with TypeScript, Tailwind CSS, and modern components. Include: package.json, next.config.mjs, tailwind.config.js, postcss.config.js, tsconfig.json, app/layout.tsx, app/page.tsx, app/globals.css, and components. Make it professional, responsive, and beautiful.'
          },
          {
            role: 'user',
            content: 'Create a complete personal portfolio website for Noah Santoni, a developer. Include all necessary files for a modern Next.js 15 application with TypeScript and Tailwind CSS. The website should be professional, responsive, and showcase development skills.'
          }
        ],
        max_tokens: 8000,
        temperature: 0.7
      })
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log('✅ Portfolio files generated successfully!');
    console.log('Response length:', data.choices[0].message.content.length);
    
    // Save the response to a file for review
    const fs = require('fs');
    fs.writeFileSync('portfolio-response.txt', data.choices[0].message.content);
    console.log('📁 Response saved to portfolio-response.txt');
    
    return data.choices[0].message.content;
  } catch (error) {
    console.error('❌ Portfolio generation failed:', error.message);
    return null;
  }
};

// Run the generation
generatePortfolioFiles();
