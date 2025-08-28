from fastapi import FastAPI, HTTPException, Depends, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from sqlalchemy.orm import Session
from typing import List, Optional
import uvicorn

from database import get_db, engine
from models import Base, Employee, User
from schemas import EmployeeCreate, EmployeeResponse, EmployeeUpdate
from auth import get_current_user, create_access_token
from ai_services import AIOnboardingAssistant, DocumentProcessor

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="AI HR System",
    description="AI-Powered Employee Onboarding & Engagement Hub",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # React frontend
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Security
security = HTTPBearer()

# AI Services
ai_assistant = AIOnboardingAssistant()
doc_processor = DocumentProcessor()

@app.get("/")
async def root():
    return {
        "message": "AI HR System API",
        "version": "1.0.0",
        "status": "running"
    }

@app.get("/health")
async def health_check():
    return {"status": "healthy", "ai_services": "active"}

# Employee Management Endpoints
@app.post("/employees/", response_model=EmployeeResponse)
async def create_employee(
    employee: EmployeeCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Create a new employee with AI-powered onboarding assistance"""
    try:
        # AI onboarding assistance
        onboarding_plan = ai_assistant.create_onboarding_plan(employee.role)
        
        # Create employee
        db_employee = Employee(**employee.dict())
        db_employee.onboarding_plan = onboarding_plan
        db.add(db_employee)
        db.commit()
        db.refresh(db_employee)
        
        return db_employee
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.get("/employees/", response_model=List[EmployeeResponse])
async def get_employees(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Get all employees with pagination"""
    employees = db.query(Employee).offset(skip).limit(limit).all()
    return employees

@app.get("/employees/{employee_id}", response_model=EmployeeResponse)
async def get_employee(
    employee_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Get employee by ID"""
    employee = db.query(Employee).filter(Employee.id == employee_id).first()
    if not employee:
        raise HTTPException(status_code=404, detail="Employee not found")
    return employee

@app.put("/employees/{employee_id}", response_model=EmployeeResponse)
async def update_employee(
    employee_id: int,
    employee_update: EmployeeUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Update employee information"""
    db_employee = db.query(Employee).filter(Employee.id == employee_id).first()
    if not db_employee:
        raise HTTPException(status_code=404, detail="Employee not found")
    
    for field, value in employee_update.dict(exclude_unset=True).items():
        setattr(db_employee, field, value)
    
    db.commit()
    db.refresh(db_employee)
    return db_employee

# AI Chatbot Endpoint
@app.post("/ai/chat")
async def ai_chat(
    message: str,
    employee_id: Optional[int] = None,
    db: Session = Depends(get_db)
):
    """AI chatbot for employee assistance"""
    try:
        response = ai_assistant.chat(message, employee_id, db)
        return {"response": response, "employee_id": employee_id}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

# Document Processing Endpoint
@app.post("/ai/process-document")
async def process_document(
    file_content: str,
    file_type: str
):
    """AI-powered document processing and data extraction"""
    try:
        extracted_data = doc_processor.process_document(file_content, file_type)
        return {"extracted_data": extracted_data, "file_type": file_type}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

# Analytics Endpoints
@app.get("/analytics/employee-sentiment")
async def get_employee_sentiment(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Get employee sentiment analysis"""
    try:
        sentiment_data = ai_assistant.analyze_employee_sentiment(db)
        return sentiment_data
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.get("/analytics/retention-risk")
async def get_retention_risk(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Get employee retention risk analysis"""
    try:
        risk_data = ai_assistant.analyze_retention_risk(db)
        return risk_data
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
