import { createOpenRouter } from '@openrouter/ai-sdk-provider'
import { Models } from './constants'
import type { LanguageModelV2 } from '@ai-sdk/provider'

export interface ModelOptions {
  model: LanguageModelV2
  headers?: Record<string, string>
}

export function getModelOptions(
  modelId: string,
  options?: { reasoningEffort?: 'minimal' | 'low' | 'medium' }
): ModelOptions {
  // Map gateway model IDs to OpenRouter model IDs
  const modelMapping: Record<string, string> = {
    [Models.OpenAIGPT5]: 'openai/gpt-4o',
    [Models.AnthropicClaude4Sonnet]: 'anthropic/claude-3.5-sonnet',
    [Models.GoogleGeminiFlash]: 'google/gemini-pro',
    [Models.AmazonNovaPro]: 'amazon/nova-pro',
    [Models.MoonshotKimiK2]: 'moonshotai/kimi-k2',
    [Models.XaiGrok3Fast]: 'xai/grok-3-fast',
    [Models.XaiGrok4Fast]: 'x-ai/grok-4-fast',
  }

  const openrouterModelId = modelMapping[modelId] || 'openai/gpt-4o'
  
  // Create OpenRouter provider instance
  const openrouter = createOpenRouter({
    apiKey: process.env.OPENROUTER_API_KEY,
    extraBody: {
      'HTTP-Referer': process.env.OPENROUTER_APP_NAME || 'vibe-coding-agent',
      'X-Title': 'Vibe Coding Agent'
    }
  })
  
  return {
    model: openrouter(openrouterModelId),
    headers: {
      'HTTP-Referer': process.env.OPENROUTER_APP_NAME || 'vibe-coding-agent',
      'X-Title': 'Vibe Coding Agent'
    }
  }
}

export async function getAvailableModels() {
  // Return the same model structure but with OpenRouter models
  return [
    { id: Models.OpenAIGPT5, name: 'GPT-4o (OpenRouter)' },
    { id: Models.AnthropicClaude4Sonnet, name: 'Claude 3.5 Sonnet (OpenRouter)' },
    { id: Models.GoogleGeminiFlash, name: 'Gemini Pro (OpenRouter)' },
    { id: Models.AmazonNovaPro, name: 'Nova Pro (OpenRouter)' },
    { id: Models.MoonshotKimiK2, name: 'Kimi K2 (OpenRouter)' },
    { id: Models.XaiGrok3Fast, name: 'Grok 3 Fast (OpenRouter)' },
    { id: Models.XaiGrok4Fast, name: 'Grok 4 Fast (OpenRouter)' },
  ]
}