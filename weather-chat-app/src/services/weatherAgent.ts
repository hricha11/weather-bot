import { WeatherAgentRequest, ApiResponse } from '@/types/chat';

const API_URL = 'https://millions-screeching-vultur.mastra.cloud/api/agents/weatherAgent/stream';
const COLLEGE_ROLL_NUMBER = '63'; // Replace with actual roll number

export class WeatherAgentService {
  private static createRequestPayload(messages: Array<{ role: 'user' | 'assistant'; content: string }>): WeatherAgentRequest {
    return {
      messages,
      runId: 'weatherAgent',
      maxRetries: 2,
      maxSteps: 5,
      temperature: 0.5,
      topP: 1,
      runtimeContext: {},
      threadId: COLLEGE_ROLL_NUMBER,
      resourceId: 'weatherAgent'
    };
  }

  static async sendMessage(
    messages: Array<{ role: 'user' | 'assistant'; content: string }>,
    onChunk: (chunk: string) => void,
    onComplete: () => void,
    onError: (error: string) => void
  ): Promise<void> {
    try {
      const payload = this.createRequestPayload(messages);
      
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Accept': '*/*',
          'Accept-Language': 'en-GB,en-US;q=0.9,en;q=0.8,fr;q=0.7',
          'Connection': 'keep-alive',
          'Content-Type': 'application/json',
          'x-mastra-dev-playground': 'true'
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      if (!response.body) {
        throw new Error('No response body');
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';

      try {
        while (true) {
          const { done, value } = await reader.read();
          
          if (done) {
            break;
          }

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split('\n');
          buffer = lines.pop() || '';

          for (const line of lines) {
            if (line.startsWith('data: ')) {
              const data = line.slice(6);
              
              if (data === '[DONE]') {
                onComplete();
                return;
              }

              try {
                const parsed: ApiResponse = JSON.parse(data);
                const content = parsed.choices?.[0]?.delta?.content;
                
                if (content) {
                  onChunk(content);
                }
              } catch (parseError) {
                console.warn('Failed to parse chunk:', parseError);
              }
            } else if (line.startsWith('0:"') || line.startsWith('f:') || line.startsWith('9:') || line.startsWith('a:') || line.startsWith('e:') || line.startsWith('d:')) {
              // Handle different response formats from the API
              if (line.startsWith('0:"')) {
                // Extract content from 0:"content" format
                const content = line.match(/^0:"(.+)"$/)?.[1];
                if (content) {
                  onChunk(content);
                }
              }
              // Skip other metadata lines (f:, 9:, a:, e:, d:)
            }
          }
        }
      } finally {
        reader.releaseLock();
      }

      onComplete();
    } catch (error) {
      console.error('Weather agent API error:', error);
      onError(error instanceof Error ? error.message : 'Unknown error occurred');
    }
  }

  static validateMessage(message: string): string | null {
    if (!message.trim()) {
      return 'Message cannot be empty';
    }
    
    if (message.length > 1000) {
      return 'Message is too long (max 1000 characters)';
    }
    
    return null;
  }
}
