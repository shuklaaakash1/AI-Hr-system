from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import uvicorn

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

@app.get("/")
async def root():
    return {
        "message": "AI HR System API",
        "version": "1.0.0",
        "status": "running",
        "features": [
            "AI Onboarding Assistant",
            "Document Processing",
            "Employee Analytics",
            "Predictive Insights"
        ]
    }

@app.get("/health")
async def health_check():
    return {"status": "healthy", "ai_services": "active"}

@app.get("/demo/employees")
async def demo_employees():
    """Demo endpoint returning sample employee data"""
    return {
        "employees": [
            {
                "id": 1,
                "name": "John Doe",
                "role": "Software Engineer",
                "department": "Engineering",
                "status": "active",
                "onboarding_complete": True
            },
            {
                "id": 2,
                "name": "Jane Smith",
                "role": "HR Manager",
                "department": "Human Resources",
                "status": "active",
                "onboarding_complete": True
            },
            {
                "id": 3,
                "name": "Bob Johnson",
                "role": "Sales Representative",
                "department": "Sales",
                "status": "onboarding",
                "onboarding_complete": False
            }
        ],
        "total_count": 3,
        "active_count": 2,
        "onboarding_count": 1
    }

@app.get("/demo/ai-insights")
async def demo_ai_insights():
    """Demo endpoint returning AI-generated insights"""
    return {
        "sentiment_analysis": {
            "overall_sentiment": "positive",
            "average_score": 75,
            "employee_count": 156,
            "positive_count": 120,
            "neutral_count": 25,
            "negative_count": 11
        },
        "retention_risk": {
            "high_risk_count": 3,
            "medium_risk_count": 8,
            "low_risk_count": 145,
            "total_employees": 156,
            "risk_percentage": 7.1
        },
        "onboarding_progress": {
            "total_new_hires": 12,
            "completed": 8,
            "in_progress": 4,
            "completion_rate": 66.7
        }
    }

@app.post("/demo/ai-chat")
async def demo_ai_chat(message: str):
    """Demo AI chatbot endpoint"""
    message_lower = message.lower()
    
    if "onboarding" in message_lower:
        return {
            "response": "I can help you with onboarding! What specific questions do you have about getting started?",
            "ai_confidence": 0.95,
            "suggested_actions": ["View onboarding checklist", "Schedule orientation meeting"]
        }
    elif "benefits" in message_lower:
        return {
            "response": "Our benefits package includes health insurance, dental, vision, and 401k matching. Would you like me to send you the detailed benefits guide?",
            "ai_confidence": 0.92,
            "suggested_actions": ["Download benefits guide", "Schedule benefits consultation"]
        }
    elif "time off" in message_lower or "pto" in message_lower:
        return {
            "response": "You can request time off through the HR portal. You have 20 PTO days per year. When would you like to take time off?",
            "ai_confidence": 0.88,
            "suggested_actions": ["Submit PTO request", "Check PTO balance"]
        }
    else:
        return {
            "response": f"I understand you're asking about '{message}'. Let me connect you with the right information. Could you be more specific about what you need help with?",
            "ai_confidence": 0.75,
            "suggested_actions": ["Contact HR support", "Browse FAQ"]
        }

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
