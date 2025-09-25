'use client';

import { useState, useRef, useEffect } from 'react';
import { Message, ChatState } from '@/types/chat';
import { WeatherAgentService } from '@/services/weatherAgent';
import ChatHeader from './ChatHeader';
import ChatMessage from './ChatMessage';
import ChatInput from './ChatInput';
import TypingIndicator from './TypingIndicator';
import ErrorMessage from './ErrorMessage';

export default function ChatInterface() {
  const [state, setState] = useState<ChatState>({
    messages: [],
    isLoading: false,
    error: null,
    isDarkMode: false // Start in light mode
  });

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [state.messages]);

  // Initialize dark mode on mount
  useEffect(() => {
    const root = document.documentElement;
    if (state.isDarkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    console.log('Initial dark mode state:', state.isDarkMode); // Debug log
  }, []); // Run once on mount

  useEffect(() => {
    // Apply dark mode to document when state changes
    const root = document.documentElement;
    if (state.isDarkMode) {
      root.classList.add('dark');
      console.log('Added dark class to document'); // Debug log
    } else {
      root.classList.remove('dark');
      console.log('Removed dark class from document'); // Debug log
    }
  }, [state.isDarkMode]);

  const generateId = () => Math.random().toString(36).substr(2, 9);

  const handleSendMessage = async (content: string) => {
    // Validate message
    const validationError = WeatherAgentService.validateMessage(content);
    if (validationError) {
      setState(prev => ({ ...prev, error: validationError }));
      return;
    }

    // Clear any existing error
    setState(prev => ({ ...prev, error: null }));

    // Create user message
    const userMessage: Message = {
      id: generateId(),
      role: 'user',
      content,
      timestamp: new Date()
    };

    // Add user message
    setState(prev => ({
      ...prev,
      messages: [...prev.messages, userMessage],
      isLoading: true
    }));

    // Create assistant message placeholder
    const assistantMessageId = generateId();
    const assistantMessage: Message = {
      id: assistantMessageId,
      role: 'assistant',
      content: '',
      timestamp: new Date(),
      isStreaming: true
    };

    // Add assistant message placeholder
    setState(prev => ({
      ...prev,
      messages: [...prev.messages, assistantMessage]
    }));

    // Prepare messages for API
    const apiMessages = [
      ...state.messages,
      userMessage
    ].map(msg => ({
      role: msg.role,
      content: msg.content
    }));

    // Send to weather agent
    await WeatherAgentService.sendMessage(
      apiMessages,
      (chunk: string) => {
        // Update streaming message
        setState(prev => ({
          ...prev,
          messages: prev.messages.map(msg =>
            msg.id === assistantMessageId
              ? { ...msg, content: msg.content + chunk }
              : msg
          )
        }));
      },
      () => {
        // Mark streaming as complete
        setState(prev => ({
          ...prev,
          messages: prev.messages.map(msg =>
            msg.id === assistantMessageId
              ? { ...msg, isStreaming: false }
              : msg
          ),
          isLoading: false
        }));
      },
      (error: string) => {
        // Handle error
        setState(prev => ({
          ...prev,
          error,
          isLoading: false,
          messages: prev.messages.filter(msg => msg.id !== assistantMessageId)
        }));
      }
    );
  };

  const handleClearChat = () => {
    setState(prev => ({
      ...prev,
      messages: [],
      error: null
    }));
  };

  const handleToggleDarkMode = () => {
    setState(prev => {
      const newDarkMode = !prev.isDarkMode;
      console.log('Toggling dark mode to:', newDarkMode); // Debug log
      return {
        ...prev,
        isDarkMode: newDarkMode
      };
    });
  };

  const handleRetry = () => {
    setState(prev => ({ ...prev, error: null }));
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50 dark:bg-gray-900">
      <ChatHeader
        isDarkMode={state.isDarkMode}
        onToggleDarkMode={handleToggleDarkMode}
        onClearChat={handleClearChat}
        messageCount={state.messages.length}
      />

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto py-4">
          {state.messages.length === 0 && (
            <div className="text-center py-12 px-4">
              <div className="w-16 h-16 mx-auto mb-4 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                </svg>
              </div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
                Welcome to Weather Agent
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Ask me about the weather in any city around the world!
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-md mx-auto">
                {[
                  "What's the weather in London?",
                  "Will it rain tomorrow in New York?",
                  "Weather forecast for next week in Tokyo",
                  "Current temperature in Sydney"
                ].map((example, index) => (
                  <button
                    key={index}
                    onClick={() => handleSendMessage(example)}
                    className="p-3 text-left bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-sm"
                  >
                    {example}
                  </button>
                ))}
              </div>
            </div>
          )}

          {state.error && (
            <ErrorMessage error={state.error} onRetry={handleRetry} />
          )}

          {state.messages.map((message) => (
            <ChatMessage key={message.id} message={message} />
          ))}

          {state.isLoading && <TypingIndicator />}
          <div ref={messagesEndRef} />
        </div>
      </div>

      <ChatInput
        onSendMessage={handleSendMessage}
        isLoading={state.isLoading}
        disabled={!!state.error}
      />
    </div>
  );
}

