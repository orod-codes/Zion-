# 🌾 FMS Ethiopia - Frontend Application

A comprehensive Farming Management System (FMS) frontend built with React, TypeScript, and Tailwind CSS. This application provides a complete agricultural management platform for Ethiopia with support for multiple sectors including crops, livestock, fisheries, forestry, and agro-processing.

## 🚀 Features

### **Core Features**
- **🌱 Agricultural Management**: Complete farm management system
- **👥 Role-Based Access**: Admin, Supervisor, Farmer, Investor, Buyer roles
- **🌍 Multi-Language Support**: English, Amharic, Oromo, Somali
- **📱 Responsive Design**: Mobile-first approach with PWA capabilities
- **🎨 Agricultural Theme**: Green-themed UI with earth tones
- **🔐 Secure Authentication**: JWT-based auth with role validation
- **📊 Advanced Analytics**: Charts, reports, and insights
- **💳 Payment Integration**: Ethiopian payment methods (Telebirr, M-Pesa, CBE Birr)

### **Sector Coverage**
- **🌾 Crops**: Crop management, cycles, harvest tracking
- **🐄 Livestock**: Animal management, breeding, health records
- **🐟 Fisheries**: Pond management, fish stock, water quality
- **🌲 Forestry**: Plantation management, tree tracking
- **🏭 Agro-Processing**: Facility management, production batches

### **Technical Features**
- **⚡ Performance**: Optimized with code splitting and lazy loading
- **♿ Accessibility**: WCAG 2.1 AA compliant
- **🌙 Dark Mode**: Built-in dark/light theme support
- **📱 PWA Ready**: Progressive Web App capabilities
- **🔧 TypeScript**: Full type safety and IntelliSense
- **🎭 Animations**: Smooth micro-interactions and transitions

## 🛠️ Tech Stack

- **Frontend**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS v4 with custom agricultural theme
- **Routing**: React Router v7
- **Charts**: ApexCharts with React integration
- **State Management**: React Context API
- **HTTP Client**: Fetch API with retry logic
- **Icons**: Custom SVG icon system
- **Forms**: React Hook Form with validation
- **Date Handling**: Flatpickr integration

## 🚀 Quick Start

### Prerequisites

- **Node.js**: 18+ (recommended: 20+)
- **npm**: 9+ or **yarn**: 1.22+
- **Backend API**: FMS backend running on `http://localhost:3000`

### Installation

1. **Clone the repository**:
```bash
git clone <repository-url>
cd fms/frontend
```

2. **Install dependencies**:
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser** and navigate to `http://localhost:5173`

### Environment Setup

Create a `.env` file in the frontend directory:

```env
# API Configuration
VITE_API_BASE_URL=http://localhost:3000/api/v1

# Application Configuration
VITE_APP_NAME=FMS Ethiopia
VITE_APP_VERSION=1.0.0

# Feature Flags
VITE_ENABLE_ANALYTICS=true
VITE_ENABLE_OFFLINE_MODE=false
```

## 📁 Project Structure

```
src/
├── components/              # Reusable UI components
│   ├── auth/               # Authentication components
│   ├── charts/             # Chart components
│   ├── common/             # Common utility components
│   ├── dashboard/          # Dashboard widgets
│   ├── fms/                # FMS-specific components
│   ├── form/               # Form components
│   ├── header/             # Header components
│   ├── tables/             # Table components
│   └── ui/                 # Basic UI components
├── config/                 # Configuration files
│   └── api.ts              # API endpoints configuration
├── context/                # React context providers
│   ├── AuthContext.tsx     # Authentication context
│   ├── I18nContext.tsx     # Internationalization context
│   └── ThemeContext.tsx    # Theme context
├── hooks/                  # Custom React hooks
├── i18n/                   # Internationalization
│   ├── translations/       # Language files
│   └── I18nContext.tsx     # i18n context
├── icons/                  # SVG icon components
├── layout/                 # Layout components
├── pages/                  # Page components
│   ├── Analytics/          # Analytics pages
│   ├── AuthPages/          # Authentication pages
│   ├── Dashboard/          # Role-based dashboards
│   ├── Crops/              # Crop management pages
│   ├── Livestock/          # Livestock management pages
│   ├── Fisheries/          # Fisheries management pages
│   ├── Forestry/           # Forestry management pages
│   ├── AgroProcessing/     # Agro-processing pages
│   ├── Products/           # Product management pages
│   ├── Lands/              # Land management pages
│   ├── Orders/             # Order management pages
│   ├── Payments/           # Payment pages
│   └── Users/              # User management pages
├── services/               # API services
│   ├── apiService.ts       # Basic API service
│   └── fmsApiService.ts    # Enhanced FMS API service
└── main.tsx               # Application entry point
```

## 🎨 Design System

### **Color Palette**
```css
/* Primary Agricultural Green */
--color-brand-500: #28a745;

/* Earth Tones */
--color-earth-500: #9b8769;

/* Forest Green */
--color-forest-500: #0c7f0c;

/* Sky Blue */
--color-sky-500: #0c72cc;
```

### **Typography**
- **Font Family**: Outfit (Google Fonts)
- **Weights**: 100-900
- **Responsive**: Fluid typography scaling

### **Spacing System**
- **Base Unit**: 0.25rem (4px)
- **Scale**: 0.25, 0.5, 1, 1.5, 2, 3, 4, 6, 8, 12, 16, 20, 24, 32, 40, 48, 56, 64

### **Animation System**
- **Grow**: Scale animation for interactive elements
- **Fade In**: Smooth opacity transitions
- **Slide Up**: Vertical slide animations
- **Float**: Gentle floating motion
- **Pulse Green**: Agricultural-themed pulse effect

## 🔐 Authentication & Roles

### **Demo Credentials** (Bypass Mode)
| Role | Email | Password | Access Level |
|------|-------|----------|--------------|
| Admin | admin@fms.com | admin123 | Full system access |
| Supervisor | supervisor@fms.com | supervisor123 | Farmer management |
| Farmer | farmer@fms.com | farmer123 | Farm operations |
| Investor | investor@fms.com | investor123 | Investment features |
| Buyer | buyer@fms.com | buyer123 | Purchase features |

### **Real Backend Credentials** (When Backend is Running)
| Role | Email | Password | Access Level |
|------|-------|----------|--------------|
| Supervisor | alemayehu.supervisor@fms.et | password123 | Supervisor access |
| Supervisor | meron.supervisor@fms.et | password123 | Supervisor access |
| Supervisor | tewodros.supervisor@fms.et | password123 | Supervisor access |

### **Role Permissions**
- **Admin**: Full system access, user management, analytics
- **Supervisor**: Farmer management, content oversight, reporting
- **Farmer**: Farm operations, product management, sales tracking
- **Investor**: Investment opportunities, land purchasing, portfolio
- **Buyer**: Product browsing, purchasing, order management

## 🌍 Internationalization

### **Supported Languages**
1. **English** (en) - Default
2. **Amharic** (am) - አማርኛ
3. **Oromo** (om) - Afaan Oromoo (Placeholder)
4. **Somali** (so) - Soomaali (Placeholder)

### **Language Switching**
The language switcher is available in the header. Users can switch languages at any time, and the preference is saved in localStorage.

## 📊 Available Scripts

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint

# Testing (Planned)
npm run test         # Run unit tests
npm run test:e2e     # Run end-to-end tests
npm run test:coverage # Run tests with coverage

# Utilities
npm run type-check   # TypeScript type checking
npm run format       # Format code with Prettier
```

## 🔧 Configuration

### **API Configuration**
The API configuration is centralized in `src/config/api.ts`:

```typescript
export const API_CONFIG = {
  BASE_URL: 'http://localhost:3000/api/v1',
  TIMEOUT: 30000,
  RETRY_ATTEMPTS: 3,
  UPLOAD_TIMEOUT: 60000,
};
```

### **Theme Configuration**
Customize the agricultural theme in `src/index.css`:

```css
/* Agricultural Theme Colors */
--color-brand-500: #28a745;
--color-earth-500: #9b8769;
--color-forest-500: #0c7f0c;
```

## 🧪 Testing

### **Testing Strategy** (Planned)
- **Unit Tests**: Component testing with React Testing Library
- **Integration Tests**: API integration and authentication flows
- **E2E Tests**: Critical user journeys with Playwright
- **Visual Tests**: Component visual regression testing

### **Test Commands** (When Implemented)
```bash
npm run test                 # Run all tests
npm run test:watch          # Run tests in watch mode
npm run test:coverage       # Run tests with coverage
npm run test:e2e            # Run end-to-end tests
```

## 📱 Mobile & PWA

### **Responsive Design**
- **Mobile First**: Optimized for mobile devices
- **Breakpoints**: 375px, 768px, 1024px, 1536px
- **Touch Friendly**: Large touch targets and gestures

### **PWA Features** (Planned)
- **Offline Support**: Service worker for offline functionality
- **App Installation**: Add to home screen capability
- **Push Notifications**: Real-time notifications
- **Background Sync**: Data synchronization when online

## 🚀 Deployment

### **Build for Production**
```bash
npm run build
```

### **Environment Variables**
```env
# Production
VITE_API_BASE_URL=https://api.fms-ethiopia.com/api/v1
VITE_APP_NAME=FMS Ethiopia
VITE_APP_VERSION=1.0.0
```

### **Deployment Platforms**
- **Vercel**: Recommended for React applications
- **Netlify**: Alternative with good CI/CD
- **AWS S3 + CloudFront**: For enterprise deployments
- **Docker**: Containerized deployment

## 🔍 Browser Support

- **Chrome**: 90+ ✅
- **Firefox**: 88+ ✅
- **Safari**: 14+ ✅
- **Edge**: 90+ ✅
- **Mobile Safari**: 14+ ✅
- **Chrome Mobile**: 90+ ✅

## 📈 Performance

### **Optimization Features**
- **Code Splitting**: Route-based and component-based
- **Lazy Loading**: Dynamic imports for heavy components
- **Image Optimization**: WebP format with fallbacks
- **Bundle Analysis**: Webpack bundle analyzer integration
- **Caching**: Service worker caching strategy

### **Performance Targets**
- **First Contentful Paint**: < 1.5s
- **Largest Contentful Paint**: < 2.5s
- **Cumulative Layout Shift**: < 0.1
- **First Input Delay**: < 100ms

## 🛡️ Security

### **Security Features**
- **XSS Protection**: React's built-in XSS protection
- **CSRF Protection**: API token-based protection
- **Input Validation**: Client and server-side validation
- **Secure Headers**: Security headers configuration
- **Content Security Policy**: CSP implementation

## 📚 Documentation

### **Component Documentation** (Planned)
- **Storybook**: Interactive component documentation
- **Props Documentation**: TypeScript interfaces
- **Usage Examples**: Code examples and best practices

### **API Documentation**
- **Swagger/OpenAPI**: Backend API documentation
- **Type Definitions**: TypeScript interfaces for API responses

## 🤝 Contributing

### **Development Workflow**
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests (when implemented)
5. Submit a pull request

### **Code Standards**
- **TypeScript**: Strict mode enabled
- **ESLint**: Airbnb configuration
- **Prettier**: Code formatting
- **Conventional Commits**: Commit message format

## 📞 Support

### **Getting Help**
- **Documentation**: Check this README and inline comments
- **Issues**: Create GitHub issues for bugs
- **Discussions**: Use GitHub discussions for questions
- **Email**: Contact the development team

### **Common Issues**
- **API Connection**: Ensure backend is running on port 3000
- **Authentication**: Check if bypass mode is enabled
- **Language**: Verify language files are properly imported
- **Build Errors**: Clear node_modules and reinstall

## 📄 License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **TailAdmin**: Base template and design system
- **Tailwind CSS**: Utility-first CSS framework
- **React Team**: React framework and ecosystem
- **Ethiopian Agricultural Community**: Requirements and feedback

---

## 📊 Project Status

**Current Version**: 1.0.0  
**Status**: Foundation Complete - Ready for Feature Development  
**Last Updated**: December 2024  

### **Completed Features** ✅
- ✅ Green agricultural theme implementation
- ✅ Enhanced API integration system
- ✅ Multi-language localization (English, Amharic)
- ✅ Micro-interaction components
- ✅ Authentication and role-based access
- ✅ Responsive design and mobile optimization

### **In Progress** 🚧
- 🚧 Core CRUD pages implementation
- 🚧 Sector-specific dashboards
- 🚧 Advanced form components

### **Planned** 📋
- 📋 Complete sector management pages
- 📋 Advanced analytics and reporting
- 📋 PWA features and offline support
- 📋 Testing suite implementation

---

*For the complete integration report, see [FMS_FRONTEND_INTEGRATION_REPORT.md](../FMS_FRONTEND_INTEGRATION_REPORT.md)*