import { ModelProviderType } from '../../types'
import { defineProvider } from '../registry'
import OpenAI from './models/openai'

export const githubCopilotProvider = defineProvider({
  id: 'github-copilot',
  name: 'GitHub Copilot',
  type: ModelProviderType.OpenAI,
  modelsDevProviderId: 'github-copilot',
  curatedModelIds: ['gpt-4o', 'gpt-4o-mini', 'claude-3.5-sonnet', 'o3-mini'],
  urls: {
    website: 'https://github.com/features/copilot',
  },
  defaultSettings: {
    apiHost: 'https://api.githubcopilot.com',
    models: [
      {
        modelId: 'gpt-4o',
        contextWindow: 128_000,
        capabilities: ['vision', 'tool_use'],
      },
      {
        modelId: 'gpt-4o-mini',
        contextWindow: 128_000,
        capabilities: ['vision', 'tool_use'],
      },
      {
        modelId: 'claude-3.5-sonnet',
        contextWindow: 200_000,
        capabilities: ['vision', 'tool_use'],
      },
      {
        modelId: 'o3-mini',
        contextWindow: 200_000,
        capabilities: ['tool_use', 'reasoning'],
      },
    ],
  },
  createModel: (config) => {
    return new OpenAI(
      {
        apiKey: config.effectiveApiKey || '',
        apiHost: config.formattedApiHost || 'https://api.githubcopilot.com',
        model: config.model,
        dalleStyle: 'vivid',
        temperature: config.settings.temperature,
        topP: config.settings.topP,
        maxOutputTokens: config.settings.maxTokens,
        injectDefaultMetadata: false,
        useProxy: false,
        stream: config.settings.stream,
      },
      config.dependencies
    )
  },
  getDisplayName: (modelId, providerSettings) => {
    return `GitHub Copilot (${providerSettings?.models?.find((m) => m.modelId === modelId)?.nickname || modelId})`
  },
})
