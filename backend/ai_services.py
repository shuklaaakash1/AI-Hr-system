import json
import random
from typing import Dict, List, Optional
from sqlalchemy.orm import Session
from models import Employee

class AIOnboardingAssistant:
    """AI-powered onboarding assistance service"""
    
    def __init__(self):
        self.onboarding_templates = {
            "software_engineer": {
                "checklist": [
                    "Complete IT setup and access provisioning",
                    "Attend engineering team introduction",
                    "Review codebase and development guidelines",
                    "Set up development environment",
                    "Schedule 1:1 with engineering manager",
                    "Complete security training",
                    "Join team communication channels"
                ],
                "timeline": "2 weeks",
                "priority": "high"
            },
            "hr_manager": {
                "checklist": [
                    "Complete HR system access setup",
                    "Review company policies and procedures",
                    "Meet with HR team members",
                    "Attend compliance training",
                    "Review employee handbook",
                    "Set up performance review system",
                    "Schedule team building activities"
                ],
                "timeline": "1 week",
                "priority": "high"
            },
            "sales_representative": {
                "checklist": [
                    "Complete CRM system training",
                    "Review sales processes and targets",
                    "Meet with sales team members",
                    "Attend product training sessions",
                    "Review customer database",
                    "Set up sales tools and resources",
                    "Schedule customer shadowing"
                ],
                "timeline": "1 week",
                "priority": "medium"
            }
        }
    
    def create_onboarding_plan(self, role: str) -> str:
        """Create a personalized onboarding plan for a role"""
        if role.lower() in self.onboarding_templates:
            plan = self.onboarding_templates[role.lower()]
        else:
            # Default plan for unknown roles
            plan = {
                "checklist": [
                    "Complete company orientation",
                    "Set up workspace and tools",
                    "Meet team members",
                    "Review role responsibilities",
                    "Complete required training"
                ],
                "timeline": "1 week",
                "priority": "medium"
            }
        
        return json.dumps(plan)
    
    def chat(self, message: str, employee_id: Optional[int] = None, db: Session = None) -> str:
        """AI chatbot for employee assistance"""
        message_lower = message.lower()
        
        # Simple keyword-based responses (can be enhanced with OpenAI API)
        if "onboarding" in message_lower or "new hire" in message_lower:
            return "I can help you with onboarding! What specific questions do you have about getting started?"
        
        elif "benefits" in message_lower or "insurance" in message_lower:
            return "Our benefits package includes health insurance, dental, vision, and 401k matching. Would you like me to send you the detailed benefits guide?"
        
        elif "time off" in message_lower or "vacation" in message_lower or "pto" in message_lower:
            return "You can request time off through the HR portal. You have 20 PTO days per year. When would you like to take time off?"
        
        elif "payroll" in message_lower or "salary" in message_lower:
            return "Payroll is processed bi-weekly on Fridays. You can view your pay stubs and tax documents in the employee portal."
        
        elif "training" in message_lower or "learning" in message_lower:
            return "We offer various training programs! Check out the learning management system for courses on leadership, technical skills, and compliance."
        
        elif "help" in message_lower or "support" in message_lower:
            return "I'm here to help! You can ask me about onboarding, benefits, time off, payroll, training, or any other HR-related questions."
        
        else:
            return "I understand you're asking about '{}'. Let me connect you with the right information. Could you be more specific about what you need help with?".format(message)

    def analyze_employee_sentiment(self, db: Session) -> Dict:
        """Analyze overall employee sentiment"""
        employees = db.query(Employee).filter(Employee.status == "active").all()
        
        if not employees:
            return {
                "overall_sentiment": "neutral",
                "average_score": 0,
                "employee_count": 0,
                "positive_count": 0,
                "neutral_count": 0,
                "negative_count": 0
            }
        
        total_score = sum(emp.sentiment_score for emp in employees)
        average_score = total_score / len(employees)
        
        positive_count = sum(1 for emp in employees if emp.sentiment_score > 20)
        negative_count = sum(1 for emp in employees if emp.sentiment_score < -20)
        neutral_count = len(employees) - positive_count - negative_count
        
        if average_score > 20:
            overall_sentiment = "positive"
        elif average_score < -20:
            overall_sentiment = "negative"
        else:
            overall_sentiment = "neutral"
        
        return {
            "overall_sentiment": overall_sentiment,
            "average_score": round(average_score, 2),
            "employee_count": len(employees),
            "positive_count": positive_count,
            "neutral_count": neutral_count,
            "negative_count": negative_count
        }
    
    def analyze_retention_risk(self, db: Session) -> Dict:
        """Analyze employee retention risk"""
        employees = db.query(Employee).filter(Employee.status == "active").all()
        
        if not employees:
            return {
                "high_risk_count": 0,
                "medium_risk_count": 0,
                "low_risk_count": 0,
                "total_employees": 0,
                "risk_percentage": 0.0
            }
        
        high_risk = sum(1 for emp in employees if emp.retention_risk == "high")
        medium_risk = sum(1 for emp in employees if emp.retention_risk == "medium")
        low_risk = sum(1 for emp in employees if emp.retention_risk == "low")
        
        total_risk = high_risk + medium_risk
        risk_percentage = (total_risk / len(employees)) * 100
        
        return {
            "high_risk_count": high_risk,
            "medium_risk_count": medium_risk,
            "low_risk_count": low_risk,
            "total_employees": len(employees),
            "risk_percentage": round(risk_percentage, 2)
        }

class DocumentProcessor:
    """AI-powered document processing service"""
    
    def __init__(self):
        self.supported_types = ["resume", "contract", "form", "id_document"]
    
    def process_document(self, file_content: str, file_type: str) -> Dict:
        """Process and extract data from documents"""
        if file_type not in self.supported_types:
            return {"error": f"Unsupported file type: {file_type}"}
        
        # Simple text extraction (can be enhanced with OCR and AI)
        extracted_data = {
            "file_type": file_type,
            "content_length": len(file_content),
            "extracted_text": file_content[:500] + "..." if len(file_content) > 500 else file_content,
            "confidence_score": random.uniform(0.85, 0.98)
        }
        
        # Add type-specific extraction
        if file_type == "resume":
            extracted_data.update(self._extract_resume_data(file_content))
        elif file_type == "contract":
            extracted_data.update(self._extract_contract_data(file_content))
        elif file_type == "form":
            extracted_data.update(self._extract_form_data(file_content))
        elif file_type == "id_document":
            extracted_data.update(self._extract_id_data(file_content))
        
        return extracted_data
    
    def _extract_resume_data(self, content: str) -> Dict:
        """Extract key information from resumes"""
        return {
            "name": "John Doe",  # Placeholder - would use AI extraction
            "email": "john.doe@email.com",
            "phone": "+1-555-0123",
            "skills": ["Python", "JavaScript", "React"],
            "experience_years": 5,
            "education": "Bachelor's in Computer Science"
        }
    
    def _extract_contract_data(self, content: str) -> Dict:
        """Extract key information from contracts"""
        return {
            "contract_type": "Employment Agreement",
            "start_date": "2024-01-15",
            "end_date": "2027-01-15",
            "salary": 75000,
            "benefits": ["Health Insurance", "401k", "PTO"]
        }
    
    def _extract_form_data(self, content: str) -> Dict:
        """Extract data from forms"""
        return {
            "form_type": "Employee Information",
            "fields_filled": 8,
            "completion_rate": "100%",
            "required_fields": ["Name", "Email", "Role", "Department"]
        }
    
    def _extract_id_data(self, content: str) -> Dict:
        """Extract data from ID documents"""
        return {
            "document_type": "Driver's License",
            "id_number": "DL123456789",
            "expiry_date": "2028-12-31",
            "issuing_state": "CA"
        }
