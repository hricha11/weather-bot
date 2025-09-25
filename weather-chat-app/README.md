# Weather Agent Chat Interface

A modern, responsive chat interface for interacting with a weather agent API. Built with Next.js, TypeScript, and Tailwind CSS.

## 🌟 Features

### Core Functionality
- **Real-time Chat Interface**: Clean, modern chat UI with message history
- **Streaming API Integration**: Handles real-time streaming responses from the weather agent
- **Message Management**: Maintains conversation history with timestamps
- **Error Handling**: Comprehensive error handling with retry functionality
- **Loading States**: Visual feedback during API calls

### UI/UX Features
- **Responsive Design**: Mobile-first approach, works on all devices
- **Dark/Light Mode**: Toggle between themes with system preference detection
- **Typing Indicators**: Shows when the agent is responding
- **Auto-scroll**: Automatically scrolls to latest messages
- **Keyboard Shortcuts**: Enter to send, Shift+Enter for new line
- **Example Queries**: Quick-start buttons for common weather questions

### Technical Features
- **TypeScript**: Full type safety throughout the application
- **Modern React Patterns**: Hooks, functional components, and proper state management
- **Accessibility**: ARIA labels, keyboard navigation support
- **Performance Optimized**: Efficient re-rendering and state management
- **Clean Architecture**: Modular component structure with separation of concerns

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd weather-chat-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Update your college roll number**
   
   Open `src/services/weatherAgent.ts` and replace `YOUR_COLLEGE_ROLL_NUMBER` with your actual college roll number:
   ```typescript
   const COLLEGE_ROLL_NUMBER = 'YOUR_ACTUAL_ROLL_NUMBER';
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── ChatInterface.tsx  # Main chat container
│   ├── ChatHeader.tsx     # Header with controls
│   ├── ChatMessage.tsx    # Individual message component
│   ├── ChatInput.tsx      # Message input component
│   ├── TypingIndicator.tsx # Loading animation
│   └── ErrorMessage.tsx   # Error display component
├── services/              # API services
│   └── weatherAgent.ts    # Weather agent API client
└── types/                 # TypeScript type definitions
    └── chat.ts            # Chat-related types
```

## 🔧 Configuration

### API Configuration

The weather agent API is configured in `src/services/weatherAgent.ts`:

- **Endpoint**: `https://brief-thousands-sunset-9fcb11c78-485f-4967-ac04-2759a88faa1462.mastra.cloud/api/agents/weatherAgent/stream`
- **Headers**: Configured according to API specification
- **Request Format**: Follows the required JSON structure with your college roll number

### Environment Variables

No environment variables are required for basic functionality. The API endpoint and headers are hardcoded as per the assignment requirements.

## 🎨 Customization

### Styling
- Built with Tailwind CSS for consistent, utility-first styling
- Dark mode support with system preference detection
- Responsive design with mobile-first approach
- Custom animations and transitions

### Adding Features
- **Message Search**: Add search functionality to the chat history
- **Export Chat**: Implement chat history export
- **Sound Notifications**: Add audio feedback for new messages
- **Message Reactions**: Add emoji reactions to messages

## 🧪 Testing

### Manual Testing Scenarios

1. **Basic Interaction**
   - Send: "What's the weather in London?"
   - Verify agent response displays correctly
   - Check message formatting and timestamps

2. **Error Handling**
   - Test with network disconnected
   - Verify error messages appear
   - Test retry functionality

3. **Multiple Messages**
   - Send several messages in sequence
   - Verify conversation flow is maintained
   - Check auto-scroll behavior

4. **Edge Cases**
   - Very long messages
   - Empty messages (should be prevented)
   - Special characters in messages

### Example Test Queries

```javascript
// Basic weather queries
"What's the weather in London?"
"Will it rain tomorrow in New York?"
"Weather forecast for next week in Tokyo"
"Current temperature in Sydney"

// More specific queries
"Is it sunny in Paris right now?"
"What's the humidity in Mumbai?"
"Will there be storms in Miami this weekend?"
```

## 🚀 Deployment

### Vercel (Recommended)

1. **Connect your repository to Vercel**
2. **Set build command**: `npm run build`
3. **Set output directory**: `.next`
4. **Deploy**

### Netlify

1. **Build the project**
   ```bash
   npm run build
   npm run export
   ```
2. **Deploy the `out` directory to Netlify**

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Railway
- Heroku
- AWS Amplify
- DigitalOcean App Platform

## 🔍 Technical Decisions

### Architecture Choices

1. **Next.js App Router**: Using the latest Next.js 13+ app directory structure for better performance and developer experience

2. **TypeScript**: Full type safety for better code quality and developer experience

3. **Tailwind CSS**: Utility-first CSS framework for rapid, consistent styling

4. **Component Architecture**: Modular components with clear separation of concerns

5. **State Management**: React hooks (useState, useEffect) for local state management

### Performance Optimizations

1. **Streaming Responses**: Real-time display of streaming API responses
2. **Efficient Re-rendering**: Optimized component updates
3. **Auto-scroll**: Smooth scrolling to latest messages
4. **Responsive Images**: Optimized for different screen sizes

### Error Handling Strategy

1. **API Errors**: Comprehensive error handling for network and API failures
2. **User Input Validation**: Client-side validation before API calls
3. **Retry Mechanism**: Users can retry failed requests
4. **User Feedback**: Clear error messages and loading states

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is created as part of a frontend engineering assignment.

## 🆘 Troubleshooting

### Common Issues

1. **API Connection Issues**
   - Verify your college roll number is correctly set
   - Check network connectivity
   - Verify API endpoint is accessible

2. **Build Issues**
   - Ensure Node.js 18+ is installed
   - Clear node_modules and reinstall: `rm -rf node_modules && npm install`
   - Check TypeScript compilation: `npm run build`

3. **Styling Issues**
   - Ensure Tailwind CSS is properly configured
   - Check for CSS conflicts
   - Verify responsive breakpoints

### Getting Help

If you encounter issues:
1. Check the browser console for errors
2. Verify all dependencies are installed
3. Ensure your college roll number is correctly configured
4. Test with the provided example queries

---

**Note**: Remember to replace `YOUR_COLLEGE_ROLL_NUMBER` with your actual college roll number before testing the application.