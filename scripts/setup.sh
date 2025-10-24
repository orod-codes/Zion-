#!/bin/bash

# FMS Setup Script
# This script sets up the Farming Management System for Ethiopia

set -e

echo "🌾 Setting up Farming Management System (FMS) for Ethiopia..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if Node.js is installed
check_nodejs() {
    print_status "Checking Node.js installation..."
    if ! command -v node &> /dev/null; then
        print_error "Node.js is not installed. Please install Node.js 16+ and try again."
        exit 1
    fi
    
    NODE_VERSION=$(node --version | cut -d'v' -f2 | cut -d'.' -f1)
    if [ "$NODE_VERSION" -lt 16 ]; then
        print_error "Node.js version 16+ is required. Current version: $(node --version)"
        exit 1
    fi
    
    print_success "Node.js $(node --version) is installed"
}

# Check if npm is installed
check_npm() {
    print_status "Checking npm installation..."
    if ! command -v npm &> /dev/null; then
        print_error "npm is not installed. Please install npm 8+ and try again."
        exit 1
    fi
    
    NPM_VERSION=$(npm --version | cut -d'.' -f1)
    if [ "$NPM_VERSION" -lt 8 ]; then
        print_error "npm version 8+ is required. Current version: $(npm --version)"
        exit 1
    fi
    
    print_success "npm $(npm --version) is installed"
}

# Check if PostgreSQL is installed
check_postgresql() {
    print_status "Checking PostgreSQL installation..."
    if ! command -v psql &> /dev/null; then
        print_warning "PostgreSQL is not installed. You can install it or use Docker."
        print_warning "To install PostgreSQL:"
        print_warning "  Ubuntu/Debian: sudo apt-get install postgresql postgresql-contrib"
        print_warning "  macOS: brew install postgresql"
        print_warning "  Windows: Download from https://www.postgresql.org/download/"
        return 1
    fi
    
    print_success "PostgreSQL is installed"
    return 0
}

# Check if Redis is installed
check_redis() {
    print_status "Checking Redis installation..."
    if ! command -v redis-server &> /dev/null; then
        print_warning "Redis is not installed. You can install it or use Docker."
        print_warning "To install Redis:"
        print_warning "  Ubuntu/Debian: sudo apt-get install redis-server"
        print_warning "  macOS: brew install redis"
        print_warning "  Windows: Download from https://redis.io/download"
        return 1
    fi
    
    print_success "Redis is installed"
    return 0
}

# Install dependencies
install_dependencies() {
    print_status "Installing Node.js dependencies..."
    npm install
    print_success "Dependencies installed successfully"
}

# Set up environment file
setup_environment() {
    print_status "Setting up environment configuration..."
    
    if [ ! -f .env ]; then
        cp env.example .env
        print_success "Environment file created from template"
        print_warning "Please edit .env file with your configuration"
    else
        print_warning "Environment file already exists"
    fi
}

# Set up database
setup_database() {
    print_status "Setting up database..."
    
    # Check if database exists
    if command -v psql &> /dev/null; then
        DB_NAME=$(grep DB_NAME .env | cut -d'=' -f2)
        DB_USER=$(grep DB_USER .env | cut -d'=' -f2)
        
        if [ -z "$DB_NAME" ] || [ -z "$DB_USER" ]; then
            print_error "Database configuration not found in .env file"
            return 1
        fi
        
        # Create database if it doesn't exist
        if ! psql -U "$DB_USER" -lqt | cut -d \| -f 1 | grep -qw "$DB_NAME"; then
            print_status "Creating database: $DB_NAME"
            createdb -U "$DB_USER" "$DB_NAME"
            print_success "Database created successfully"
        else
            print_success "Database already exists"
        fi
        
        # Run migrations
        print_status "Running database migrations..."
        npm run migrate
        print_success "Database migrations completed"
        
        # Seed database
        print_status "Seeding database with initial data..."
        npm run seed
        print_success "Database seeded successfully"
    else
        print_warning "PostgreSQL not available. Skipping database setup."
        print_warning "You can set up the database later or use Docker."
    fi
}

# Create necessary directories
create_directories() {
    print_status "Creating necessary directories..."
    
    mkdir -p logs
    mkdir -p uploads
    mkdir -p ssl
    
    print_success "Directories created successfully"
}

# Set up AI service
setup_ai_service() {
    print_status "Setting up AI microservice..."
    
    if [ -d "ai_service" ]; then
        cd ai_service
        
        # Check if Python is installed
        if command -v python3 &> /dev/null; then
            print_status "Installing Python dependencies for AI service..."
            pip3 install -r requirements.txt
            print_success "AI service dependencies installed"
        else
            print_warning "Python 3 is not installed. AI service will not be available."
            print_warning "To install Python 3:"
            print_warning "  Ubuntu/Debian: sudo apt-get install python3 python3-pip"
            print_warning "  macOS: brew install python3"
            print_warning "  Windows: Download from https://www.python.org/downloads/"
        fi
        
        cd ..
    else
        print_warning "AI service directory not found"
    fi
}

# Main setup function
main() {
    echo "🚀 Starting FMS setup process..."
    echo ""
    
    # Check prerequisites
    check_nodejs
    check_npm
    check_postgresql
    check_redis
    
    echo ""
    
    # Setup steps
    install_dependencies
    setup_environment
    create_directories
    setup_database
    setup_ai_service
    
    echo ""
    print_success "🎉 FMS setup completed successfully!"
    echo ""
    echo "Next steps:"
    echo "1. Edit .env file with your configuration"
    echo "2. Start the development server: npm run dev"
    echo "3. Visit http://localhost:3000 to see the API"
    echo "4. Check the README.md for detailed documentation"
    echo ""
    echo "For production deployment, see the Docker setup in docker-compose.yml"
    echo ""
    print_success "Happy farming! 🌾"
}

# Run main function
main "$@"
