# v0 OpenRouter Edition

An enhanced version of v0 (Vercel's AI-powered development assistant) with **OpenRouter integration** for expanded AI model access and improved development capabilities.

## 🚀 What's New

This version extends the original v0 with:

- **OpenRouter Integration**: Access to 200+ AI models through OpenRouter's unified API
- **Enhanced Model Selection**: Choose from various providers including OpenAI, Anthropic, Google, Meta, and more
- **Cost-Effective Options**: Access to both premium and open-source models
- **Unified API**: Single integration point for multiple AI providers
- **Real-time Model Switching**: Dynamic model selection without code changes

## 🎯 Key Features

### OpenRouter Integration
- **200+ Models**: Access to models from OpenAI, Anthropic, Google, Meta, Cohere, and more
- **Unified Pricing**: Transparent, per-token pricing across all providers
- **Model Comparison**: Easy switching between different models for testing
- **Fallback Support**: Automatic fallback to alternative models if primary fails

### Enhanced Development Tools
- **Sandbox Integration**: Create and manage development sandboxes
- **File Generation**: AI-powered file creation and modification
- **Command Execution**: Run commands directly in sandboxed environments
- **Error Monitoring**: Real-time error detection and resolution suggestions

### Developer Experience
- **TypeScript Support**: Full TypeScript integration with type safety
- **Modern UI**: Clean, responsive interface built with Next.js and Tailwind CSS
- **Real-time Updates**: Live preview and instant feedback
- **Extensible Architecture**: Easy to customize and extend

## 🛠️ Setup

### Prerequisites
- Node.js 18+ 
- npm, yarn, or pnpm
- OpenRouter API key

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/v0openrouter.git
   cd v0openrouter
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Add your OpenRouter API key:
   ```env
   OPENROUTER_API_KEY=your_openrouter_api_key_here
   ```

4. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔧 Configuration

### OpenRouter Setup

1. **Get an API key** from [OpenRouter](https://openrouter.ai/)
2. **Add to environment variables**:
   ```env
   OPENROUTER_API_KEY=your_api_key_here
   ```
3. **Configure model preferences** in the settings panel

### Available Models

Popular models available through OpenRouter:

- **GPT-4o** (OpenAI) - Latest GPT-4 with vision capabilities
- **Claude 3.5 Sonnet** (Anthropic) - Advanced reasoning and coding
- **Gemini Pro** (Google) - Multimodal AI capabilities
- **Llama 3.1** (Meta) - Open-source large language model
- **Qwen 2.5** (Alibaba) - Multilingual AI model
- **And 200+ more models**

## 📁 Project Structure

```
v0openrouter/
├── ai/                    # AI integration layer
│   ├── openrouter.ts     # OpenRouter API client
│   ├── gateway.ts        # AI gateway abstraction
│   └── tools/           # AI tool implementations
├── app/                  # Next.js app directory
│   ├── api/             # API routes
│   └── components/      # React components
├── components/          # Shared UI components
│   ├── ui/              # Base UI components
│   └── chat/            # Chat interface components
└── lib/                 # Utility functions
```

## 🎨 Usage

### Basic Chat Interface
The main interface provides a chat-like experience for AI-powered development:

1. **Enter your request** in the chat input
2. **Select a model** from the dropdown (optional)
3. **Watch the AI work** as it generates code, creates files, and runs commands
4. **Review and iterate** on the generated solutions

### Advanced Features

#### Sandbox Management
- Create isolated development environments
- Run commands safely
- Generate and modify files
- Preview applications in real-time

#### Model Selection
- Switch between different AI models
- Compare outputs from different providers
- Optimize for cost vs. performance

#### File Operations
- Generate complete applications
- Modify existing codebases
- Create documentation and README files
- Implement complex features

## 🔒 Security

- **Sandboxed Execution**: All code runs in isolated environments
- **API Key Protection**: Secure handling of API credentials
- **Input Validation**: Comprehensive input sanitization
- **Rate Limiting**: Built-in protection against abuse

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

### Development Setup
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Vercel** for the original v0 project
- **OpenRouter** for providing unified access to multiple AI models
- **The open-source community** for their contributions

## 🔗 Links

- [OpenRouter](https://openrouter.ai/) - Unified AI model access
- [Vercel](https://vercel.com/) - Deployment platform
- [Next.js](https://nextjs.org/) - React framework
- [Tailwind CSS](https://tailwindcss.com/) - CSS framework

## 📞 Support

- **Issues**: [GitHub Issues](https://github.com/yourusername/v0openrouter/issues)
- **Discussions**: [GitHub Discussions](https://github.com/yourusername/v0openrouter/discussions)
- **Documentation**: [Wiki](https://github.com/yourusername/v0openrouter/wiki)

---

**Built with ❤️ using OpenRouter and Next.js**