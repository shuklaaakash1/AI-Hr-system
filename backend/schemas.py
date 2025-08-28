from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime

# User schemas
class UserBase(BaseModel):
    username: str
    email: EmailStr

class UserCreate(UserBase):
    password: str

class UserResponse(UserBase):
    id: int
    is_active: bool
    is_admin: bool
    created_at: datetime
    
    class Config:
        from_attributes = True

# Employee schemas
class EmployeeBase(BaseModel):
    first_name: str
    last_name: str
    email: EmailStr
    phone: Optional[str] = None
    role: str
    department: str
    salary: Optional[int] = None
    manager_id: Optional[int] = None

class EmployeeCreate(EmployeeBase):
    pass

class EmployeeUpdate(BaseModel):
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    email: Optional[EmailStr] = None
    phone: Optional[str] = None
    role: Optional[str] = None
    department: Optional[str] = None
    salary: Optional[int] = None
    status: Optional[str] = None
    performance_score: Optional[int] = None
    sentiment_score: Optional[int] = None
    retention_risk: Optional[str] = None
    manager_id: Optional[int] = None

class EmployeeResponse(EmployeeBase):
    id: int
    hire_date: datetime
    status: str
    onboarding_plan: Optional[str] = None
    performance_score: int
    sentiment_score: int
    retention_risk: str
    created_at: datetime
    updated_at: Optional[datetime] = None
    manager_id: Optional[int] = None
    
    class Config:
        from_attributes = True

# AI Chat schemas
class ChatMessage(BaseModel):
    message: str
    employee_id: Optional[int] = None

class ChatResponse(BaseModel):
    response: str
    employee_id: Optional[int] = None

# Document Processing schemas
class DocumentProcess(BaseModel):
    file_content: str
    file_type: str

class DocumentResponse(BaseModel):
    extracted_data: dict
    file_type: str

# Analytics schemas
class SentimentAnalysis(BaseModel):
    overall_sentiment: str
    average_score: float
    employee_count: int
    positive_count: int
    neutral_count: int
    negative_count: int

class RetentionRisk(BaseModel):
    high_risk_count: int
    medium_risk_count: int
    low_risk_count: int
    total_employees: int
    risk_percentage: float
