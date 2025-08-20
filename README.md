# Rafiq - AI-Powered Travel Planning Platform

## 🚀 Overview

Rafiq is an intelligent travel planning platform that leverages artificial intelligence to generate comprehensive, personalized travel plans based on user preferences. The platform combines the power of specialized AI agents, Large Language Models (LLMs), and real-time web scraping to create detailed itineraries that include activities, accommodations, transportation, and budget optimization.

## 🎯 Mission

To revolutionize travel planning by providing users with AI-generated, comprehensive travel plans that are tailored to their specific preferences, budget constraints, and travel style - all through an intuitive, user-friendly interface.

## 🏗️ System Architecture

![Rafiq Architecture](./assets/Screenshot_29-6-2025_134716_www.canva.com.jpeg)

### Architecture Overview

The Rafiq platform follows a modern, microservices-based architecture with the following key components:

#### 1. **User Interface Layer**
- **Technology**: Oracle APEX
- **Purpose**: Provides an intuitive web interface for users to input their travel preferences
- **Features**: 
  - User preference collection forms
  - Real-time plan preview
  - Interactive plan customization
  - User authentication and session management

#### 2. **Core Processing Engine**
- **Deployment**: Render (Cloud Platform)
- **Containerization**: Docker
- **Components**:
  - **Agents Orchestrator**: Central intelligence that coordinates all specialized agents
  - **Specialized Agents**: Four dedicated AI agents working in parallel

#### 3. **Specialized AI Agents**

##### 🎯 Activities Planner Agent
- **Purpose**: Generates comprehensive activity itineraries
- **Capabilities**:
  - Suggests attractions, tours, and experiences
  - Optimizes activity timing and sequencing
  - Considers local events and seasonal activities
  - Balances popular and off-the-beaten-path experiences

##### 💰 Budget Optimizer Agent
- **Purpose**: Ensures plans fit within user budget constraints
- **Capabilities**:
  - Real-time price monitoring
  - Cost optimization strategies
  - Alternative recommendations within budget
  - Expense breakdown and forecasting

##### 🏨 Hotels Finder Agent
- **Purpose**: Identifies and recommends optimal accommodations
- **Capabilities**:
  - Location-based hotel recommendations
  - Amenity matching with user preferences
  - Price comparison across platforms
  - Availability checking and booking integration

##### 🚗 Transportation Agent
- **Purpose**: Plans optimal transportation solutions
- **Capabilities**:
  - Multi-modal transportation planning
  - Route optimization
  - Public transit integration
  - Rental car and ride-sharing recommendations

#### 4. **External Integrations**

##### 🤖 LLM Integration (Groq)
- **Purpose**: Provides advanced reasoning and content generation
- **Capabilities**:
  - Natural language processing of user preferences
  - Contextual understanding of travel requirements
  - Intelligent plan generation and optimization
  - Personalized recommendations

##### 🌐 Web Scraping Engine
- **Purpose**: Gathers real-time data from multiple sources
- **Capabilities**:
  - Price monitoring across booking platforms
  - Availability checking for accommodations and activities
  - Real-time information on attractions and events
  - Weather and seasonal data integration

## 🔄 Workflow

1. **User Input**: User enters preferences through the Oracle APEX interface
2. **Preference Processing**: User preferences are stored and analyzed
3. **Agent Orchestration**: The Agents Orchestrator distributes tasks to specialized agents
4. **Parallel Processing**: All four agents work simultaneously to gather and process information
5. **LLM Enhancement**: Groq LLM provides intelligent reasoning and optimization
6. **Data Collection**: Web scraping gathers real-time information
7. **Plan Generation**: Comprehensive travel plan is assembled and optimized
8. **User Delivery**: Final plan is presented to the user through the UI

## 🛠️ Technology Stack

### Frontend
- **Oracle APEX**: User interface and application framework
- **HTML/CSS/JavaScript**: Custom styling and interactions
- **Responsive Design**: Mobile-first approach

### Backend
- **Docker**: Containerization for consistent deployment
- **Render**: Cloud hosting platform
- **PL/SQL**: Database logic and business rules
- **Oracle Database**: Data storage and management

### AI & External Services
- **Groq**: Large Language Model API
- **Web Scraping**: Real-time data collection
- **Specialized Agents**: Custom AI logic for different planning aspects

## 🚀 Getting Started

### Prerequisites
- Node.js (version 18 or higher)
- Git
- Oracle APEX instance (for production deployment)
- Docker environment (for agents system)
- Render account for deployment
- Groq API access

### Installation & Setup

1. **Install pnpm (Package Manager)**
   ```bash
   # Install pnpm globally
   npm install -g pnpm
   
   # Verify installation
   pnpm --version
   ```

2. **Clone the Repository**
   ```bash
   git clone [repository-url]
   cd rafiq-platform
   ```

3. **Install Dependencies**
   ```bash
   # Install all project dependencies
   pnpm install
   
   # Note: This will resolve dependency conflicts automatically
   # and install compatible versions of all packages
   ```

4. **Environment Configuration**
   ```bash
   # Create environment file
   cp .env.example .env.local
   
   # Configure your environment variables
   # Edit .env.local with your API keys and settings
   ```

5. **Database Setup (For Oracle APEX Integration)**
   - Import the APEX application into your Oracle APEX instance
   - Configure authentication schemes
   - Set up required database objects and tables
   - Configure connection strings

6. **Deploy Agents System (Optional - for full functionality)**
   ```bash
   # Build the agents Docker image
   docker build -t rafiq-agents .
   
   # Run the agents system
   docker run -d rafiq-agents
   ```

### Running the Project

1. **Development Mode**
   ```bash
   # Start the development server
   pnpm dev
   
   # The application will be available at:
   # http://localhost:3000
   ```

2. **Production Build**
   ```bash
   # Build the application for production
   pnpm build
   
   # Start the production server
   pnpm start
   ```

3. **Additional Commands**
   ```bash
   # Run linting
   pnpm lint
   
   # Run type checking
   pnpm type-check
   
   # Clean and reinstall dependencies
   pnpm clean
   pnpm install
   ```

### Project Structure
```
rafiq-platform/
├── app/                    # Next.js app directory
│   ├── dashboard/         # Dashboard pages
│   ├── plan/             # Planning workflow pages
│   ├── signin/           # Authentication pages
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Home page
├── components/           # Reusable UI components
│   ├── ui/              # Shadcn/ui components
│   ├── auth-guard.tsx   # Authentication guard
│   └── theme-provider.tsx
├── contexts/            # React contexts
├── hooks/               # Custom React hooks
├── lib/                 # Utility functions
├── public/              # Static assets
└── styles/              # Additional stylesheets
```

### Troubleshooting

#### Common Issues

1. **Dependency Conflicts**
   ```bash
   # If you encounter dependency conflicts, use:
   pnpm install --force
   
   # Or clean and reinstall:
   pnpm clean
   pnpm install
   ```

2. **Port Already in Use**
   ```bash
   # Kill process on port 3000 (Windows)
   netstat -ano | findstr :3000
   taskkill /PID <PID> /F
   
   # Or use a different port
   pnpm dev --port 3001
   ```

3. **Build Errors**
   ```bash
   # Clear Next.js cache
   pnpm clean
   rm -rf .next
   pnpm install
   pnpm build
   ```

4. **TypeScript Errors**
   ```bash
   # Check TypeScript configuration
   pnpm type-check
   
   # Update TypeScript if needed
   pnpm update typescript @types/node @types/react
   ```

#### Development Tips

- Use `pnpm dev` for development with hot reload
- Check the browser console for any runtime errors
- Use the React Developer Tools extension for debugging
- Monitor the terminal for build and compilation errors

## 📊 Features

### For Users
- **Personalized Planning**: AI-generated plans based on individual preferences
- **Real-time Data**: Up-to-date pricing and availability information
- **Budget Optimization**: Intelligent cost management and alternatives
- **Comprehensive Coverage**: Activities, accommodations, and transportation
- **Interactive Customization**: Easy plan modification and refinement

### For Administrators
- **Agent Monitoring**: Real-time status of all AI agents
- **Performance Analytics**: System performance and user satisfaction metrics
- **Configuration Management**: Easy adjustment of agent parameters
- **Error Handling**: Comprehensive logging and error management

## 🔒 Security

- **Authentication**: Secure user authentication through Oracle APEX
- **Data Protection**: Encrypted data transmission and storage
- **API Security**: Secure API keys and rate limiting
- **Session Management**: Secure session handling and timeout

## 📈 Performance

- **Scalability**: Docker-based deployment for easy scaling
- **Response Time**: Optimized agent processing for quick plan generation
- **Reliability**: Redundant systems and error handling
- **Monitoring**: Real-time performance monitoring and alerting

## 🤝 Contributing

We welcome contributions to the Rafiq platform! Please see our [Contributing Guidelines](CONTRIBUTING.md) for details on how to submit pull requests, report issues, and contribute to the project.

## 📄 License

This project is licensed under the [MIT License](LICENSE) - see the LICENSE file for details.

## 📞 Support

For support and questions:
- **Email**: support@rafiq-platform.com
- **Documentation**: [docs.rafiq-platform.com](https://docs.rafiq-platform.com)
- **Issues**: [GitHub Issues](https://github.com/rafiq-platform/issues)

## 🗺️ Roadmap

### Phase 1 (Current)
- ✅ Core agent system implementation
- ✅ Basic user interface
- ✅ LLM integration
- ✅ Web scraping capabilities

### Phase 2 (Q2 2024)
- 🔄 Advanced personalization algorithms
- 🔄 Mobile application
- 🔄 Social features and sharing
- 🔄 Integration with booking platforms

### Phase 3 (Q3 2024)
- 📋 Multi-language support
- 📋 Advanced analytics dashboard
- 📋 API for third-party integrations
- 📋 Machine learning model improvements

### Phase 4 (Q4 2024)
- 📋 Virtual reality previews
- 📋 Voice assistant integration
- 📋 Blockchain-based booking verification
- 📋 Advanced AI features

---

**Rafiq** - Your AI Travel Companion 🧳✈️
