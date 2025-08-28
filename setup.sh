#!/bin/bash

echo "🚀 Setting up AI HR System Development Environment"
echo "=================================================="

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is not installed. Please install Python 3.8+ first."
    exit 1
fi

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 16+ first."
    exit 1
fi

echo "✅ Python and Node.js are installed"

# Setup Backend
echo "🔧 Setting up Backend..."
cd backend

# Create virtual environment
echo "Creating Python virtual environment..."
python3 -m venv venv

# Activate virtual environment
echo "Activating virtual environment..."
source venv/bin/activate

# Install dependencies
echo "Installing Python dependencies..."
pip install -r requirements.txt

echo "✅ Backend setup complete!"

# Setup Frontend
echo "🔧 Setting up Frontend..."
cd ../frontend

# Install dependencies
echo "Installing Node.js dependencies..."
npm install

echo "✅ Frontend setup complete!"

# Create .env file for backend
echo "🔧 Creating environment configuration..."
cd ../backend
cat > .env << EOL
# AI HR System Environment Variables
SECRET_KEY=your-secret-key-here-change-in-production
DATABASE_URL=sqlite:///./ai_hr_system.db
OPENAI_API_KEY=your-openai-api-key-here
EOL

echo "✅ Environment file created"

echo ""
echo "🎉 Setup Complete!"
echo "=================="
echo ""
echo "To start the system:"
echo ""
echo "1. Start Backend:"
echo "   cd backend"
echo "   source venv/bin/activate"
echo "   uvicorn main:app --reload"
echo ""
echo "2. Start Frontend (in new terminal):"
echo "   cd frontend"
echo "   npm start"
echo ""
echo "3. Open http://localhost:3000 in your browser"
echo ""
echo "4. API documentation available at http://localhost:8000/docs"
echo ""
echo "Happy coding! 🚀"
