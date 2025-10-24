# 🌾 Farming Management System (FMS) API

A comprehensive, scalable, and production-ready backend API for Ethiopian farming management with AI integration, mobile payments, and multi-language support.

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation & Setup

1. **Install Dependencies**
   ```bash
   npm install --legacy-peer-deps
   ```

2. **Configure Environment**
   ```bash
   # Copy environment template
   copy env-template.txt .env
   
   # Edit .env with your configuration
   ```

3. **Setup Database**
   ```bash
   # Create tables and add essential data
   node minimal-db-setup.js
   node seed-essential-data.js
   ```

4. **Start Server**
   ```bash
   npm start
   ```

5. **Access API Documentation**
   - **Swagger UI**: http://localhost:3000/api-docs
   - **API Status**: http://localhost:3000/
   - **Health Check**: http://localhost:3000/health

## 🏗️ Architecture

### Tech Stack
- **Backend**: Node.js + Express.js
- **Database**: SQLite (development) / PostgreSQL (production)
- **ORM**: Sequelize
- **Authentication**: JWT with RBAC
- **Documentation**: Swagger/OpenAPI 3.0
- **AI Integration**: Python Flask microservice
- **Payments**: Telebirr, M-Pesa, CBE Birr
- **Notifications**: SMS, USSD, Email

### Project Structure
```
fms/
├── src/
│   ├── controllers/     # Request handlers
│   ├── services/        # Business logic
│   ├── models/          # Database models
│   ├── routes/          # API routes
│   ├── middleware/      # Authentication, validation, etc.
│   └── config/          # Configuration files
├── ai_service/          # Python AI microservice
├── scripts/             # Utility scripts
└── docs/               # Documentation
```

## 📚 API Modules

### 🔐 Authentication & User Management
- User registration/login
- JWT token management
- Role-based access control (RBAC)
- Password reset functionality

### 🚜 Farm & Crop Management
- Farm registration and management
- Crop database with Ethiopian varieties
- Crop cycle tracking
- Yield monitoring and analytics

### 🐄 Livestock Management
- Animal profiles and health records
- Vaccination tracking
- Breeding management
- Production monitoring

### 🐟 Fisheries & Aquaculture Management
- Pond management and monitoring
- Fish stock tracking
- Water quality monitoring
- Feeding schedule optimization
- Harvest prediction and planning

### 🌲 Forestry & Agroforestry Management
- Tree plantation tracking
- Growth monitoring and health assessment
- Forest product management
- Environmental monitoring and alerts
- Sustainable forestry practices

### 🏭 Agro-Processing & Value Chain Management
- Processing facility management
- Raw material tracking
- Production batch monitoring
- Quality control and testing
- Output and inventory management

### 🌤️ Weather & Climate
- Weather data integration
- Climate recommendations
- Seasonal planning
- Alert system

### 🏪 Market & Supply Chain
- Market price tracking
- Product listings
- Transaction management
- Supply chain optimization

### 💰 Finance & Subsidy
- Financial transaction tracking
- Expense management
- Subsidy applications
- Budget planning

### 💳 Mobile Payments
- Telebirr integration
- M-Pesa integration
- CBE Birr integration
- Payment verification

### 🤖 AI-Powered Features
- Crop recommendation and disease prediction
- Fertilizer suggestions and soil optimization
- Irrigation optimization and water management
- Pest/disease prediction across all sectors
- Yield forecasting for crops, livestock, and fisheries
- Cross-sector productivity optimization
- Market price prediction and trend analysis
- Climate adaptation recommendations

### 📱 Notifications
- SMS notifications
- USSD integration
- Email notifications
- Push notifications

## 🔧 Configuration

### Environment Variables
```env
# Server
NODE_ENV=development
PORT=3000

# Database
DB_DIALECT=sqlite
DB_NAME=fms_database

# JWT
JWT_SECRET=your-secret-key
JWT_REFRESH_SECRET=your-refresh-secret

# External Services (Optional)
WEATHER_API_KEY=your-weather-api-key
AI_SERVICE_URL=http://localhost:5000
TELEBIRR_API_KEY=your-telebirr-key
```

## 🧪 Testing

### API Testing
1. **Register a user**:
   ```http
   POST /api/v1/auth/register
   {
     "username": "testfarmer",
     "email": "farmer@example.com",
     "password": "password123",
     "phone": "+251911234567"
   }
   ```

2. **Login**:
   ```http
   POST /api/v1/auth/login
   {
     "email": "farmer@example.com",
     "password": "password123"
   }
   ```

3. **Use JWT token** in subsequent requests:
   ```http
   Authorization: Bearer YOUR_JWT_TOKEN
   ```

## 🆕 New API Endpoints

### 🐟 Fisheries Management
- `GET /api/v1/fisheries/ponds` - List all ponds
- `POST /api/v1/fisheries/ponds` - Create new pond
- `GET /api/v1/fisheries/fish-stocks` - List fish stocks
- `POST /api/v1/fisheries/feeding-logs` - Log feeding activity
- `GET /api/v1/fisheries/water-quality` - Water quality monitoring

### 🌲 Forestry Management
- `GET /api/v1/forestry/plantations` - List plantations
- `POST /api/v1/forestry/plantations` - Create new plantation
- `GET /api/v1/forestry/trees` - List trees
- `GET /api/v1/forestry/forest-products` - Forest products
- `GET /api/v1/forestry/environmental-alerts` - Environmental alerts

### 🏭 Agro-Processing Management
- `GET /api/v1/agro-processing/facilities` - Processing facilities
- `POST /api/v1/agro-processing/raw-materials` - Raw material tracking
- `GET /api/v1/agro-processing/production-batches` - Production batches
- `POST /api/v1/agro-processing/quality-checks` - Quality control

### 🤖 AI Insights
- `GET /api/v1/ai-insights/predictions` - Get AI predictions
- `POST /api/v1/ai-insights/crop-disease` - Disease prediction
- `POST /api/v1/ai-insights/yield-forecast` - Yield forecasting
- `POST /api/v1/ai-insights/market-prices` - Price prediction

### 📊 Dashboards
- `GET /api/v1/dashboards/farm/{farmId}/overview` - Farm overview
- `GET /api/v1/dashboards/farm/{farmId}/sector/{sector}` - Sector dashboard
- `GET /api/v1/dashboards/farm/{farmId}/analytics` - Cross-sector analytics
- `GET /api/v1/dashboards/farm/{farmId}/ai-insights` - AI insights summary

### Swagger UI Testing
- Visit http://localhost:3000/api-docs
- Click "Authorize" and enter your JWT token
- Test endpoints directly from the interface

## 🚀 Deployment

### Docker Deployment
```bash
# Build and run with Docker Compose
docker-compose up -d
```

### Production Setup
1. Set `NODE_ENV=production`
2. Configure PostgreSQL database
3. Set up Redis for rate limiting
4. Configure external service APIs
5. Set up SSL certificates
6. Configure reverse proxy (Nginx)

## 📊 Features

### ✅ Completed Features
- [x] Complete REST API with 200+ endpoints
- [x] JWT authentication with RBAC
- [x] Farm and crop management
- [x] Livestock management
- [x] **NEW**: Fisheries & aquaculture management
- [x] **NEW**: Forestry & agroforestry management
- [x] **NEW**: Agro-processing & value chain management
- [x] **NEW**: Cross-sector AI insights and predictions
- [x] **NEW**: Sector-specific dashboards and analytics
- [x] Weather data integration
- [x] Market price tracking
- [x] Financial management
- [x] Mobile payment integration
- [x] AI microservice integration
- [x] SMS/USSD notifications
- [x] Swagger documentation
- [x] Docker containerization
- [x] Rate limiting and security
- [x] Input validation
- [x] Error handling
- [x] Logging system

### 🔄 AI Microservice
The Python AI service provides:
- **Crop Management**: Disease prediction, yield forecasting, fertilizer optimization
- **Livestock Health**: Health monitoring, breeding optimization, feed efficiency
- **Fisheries**: Harvest prediction, feeding optimization, water quality analysis
- **Forestry**: Growth prediction, harvest timing, environmental monitoring
- **Agro-Processing**: Production optimization, quality prediction, efficiency analysis
- **Cross-Sector**: Market price prediction, resource allocation, climate adaptation

## 🛡️ Security Features

- JWT-based authentication
- Role-based access control
- Input validation and sanitization
- Rate limiting and throttling
- CORS protection
- Security headers (Helmet)
- SQL injection prevention
- XSS protection

## 📱 Mobile Integration

- USSD gateway integration
- SMS notifications
- Mobile payment APIs
- Offline data sync support
- Multi-language support (Amharic, Oromo, English)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Check the API documentation at `/api-docs`
- Review the health check at `/health`
- Check server logs in the `logs/` directory

## 🎯 Roadmap

- [ ] Mobile app development
- [ ] Advanced analytics dashboard
- [ ] IoT sensor integration
- [ ] Blockchain for supply chain
- [ ] Machine learning model improvements
- [ ] Multi-tenant support

---

**Built with ❤️ for Ethiopian farmers** 🌾