
import requests
import bcrypt
from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from pydantic import BaseModel
from datetime import datetime, timedelta

# Import database core
from database import engine, Base, SessionLocal

# Import models and schemas
from models.models import User, Report, Project
from schemas.schemas import UserCreate, UserResponse, UserLogin, ReportCreate, ReportResponse, ProjectCreate, ProjectResponse

# Build database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Weekly Report Dashboard API")

# Configure CORS Middleware for Frontend Access
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins
    allow_credentials=True,
    allow_methods=["*"],  # Allows GET, POST, PUT, DELETE
    allow_headers=["*"],  # Allows all headers
)

# Database Dependency Injection
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# Password Security Functions
def hash_password(password: str) -> str:
    salt = bcrypt.gensalt()
    return bcrypt.hashpw(password.encode('utf-8'), salt).decode('utf-8')

def verify_password(plain_password: str, hashed_password: str) -> bool:
    return bcrypt.checkpw(plain_password.encode('utf-8'), hashed_password.encode('utf-8'))


# Schema for Chatbot Request
class ChatMessage(BaseModel):
    message: str


# --- 1. AUTHENTICATION ENDPOINTS ---

@app.post("/auth/register", response_model=UserResponse, status_code=status.HTTP_201_CREATED)
def register_user(user_data: UserCreate, db: Session = Depends(get_db)):
    user_exists = db.query(User).filter(User.email == user_data.email).first()
    if user_exists:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    hashed_pwd = hash_password(user_data.password)
    new_user = User(name=user_data.name, email=user_data.email, password_hash=hashed_pwd, role=user_data.role)
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user

@app.post("/auth/login")
def login_user(login_data: UserLogin, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == login_data.email).first()
    if not user or not verify_password(login_data.password, user.password_hash):
        raise HTTPException(status_code=401, detail="Invalid email or password")
    return {
        "message": "Login successful",
        "user": {"id": user.id, "name": user.name, "email": user.email, "role": user.role}
    }


# --- 2. TEAM MEMBER REPORT ENDPOINTS ---

@app.post("/reports", response_model=ReportResponse, status_code=status.HTTP_201_CREATED)
def create_report(report_data: ReportCreate, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == report_data.user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
        
    new_report = Report(
        user_id=report_data.user_id,
        week_start_date=report_data.week_start_date,
        project_tag=report_data.project_tag,
        tasks_completed=report_data.tasks_completed,
        tasks_planned=report_data.tasks_planned,
        blockers=report_data.blockers,
        hours_worked=report_data.hours_worked,
        status="submitted"
    )
    db.add(new_report)
    db.commit()
    db.refresh(new_report)
    return new_report

@app.get("/reports/user/{user_id}", response_model=list[ReportResponse])
def get_user_reports(user_id: int, db: Session = Depends(get_db)):
    return db.query(Report).filter(Report.user_id == user_id).all()

# FIXED & CLEANED UPDATE ROUTE (Matches frontend: /member/reports/{id})
@app.put("/member/reports/{report_id}")
async def edit_team_member_report(
    report_id: int, 
    updated_content: dict, 
    db: Session = Depends(get_db)
):
    # 1. Fetch the report from the database
    report = db.query(Report).filter(Report.id == report_id).first()
    
    if not report:
        raise HTTPException(status_code=404, detail="Report not found")
        
    # 2. Convert week_start_date string (e.g., "2026-07-06") into a real date object
    report_start = datetime.strptime(report.week_start_date, "%Y-%m-%d").date()
    
    # 3. Calculate the deadline (Example: Lock report 7 days after week_start_date)
    deadline_date = report_start + timedelta(days=1)
    
    # 4. Get the current date right now
    current_date = datetime.now().date()
    
    # 5. VALIDATION: Check if the current date is past the deadline
    if current_date > deadline_date:
        raise HTTPException(
            status_code=400,
            detail=f"Submission locked! You cannot edit this report after the deadline ({deadline_date})."
        )
        
    # 6. Apply the data updates if the deadline has not passed
    report.tasks_completed = updated_content.get("tasks_completed")
    report.tasks_planned = updated_content.get("tasks_planned")
    report.blockers = updated_content.get("blockers")
    report.hours_worked = updated_content.get("hours_worked")
    
    db.commit()
    return {"message": "Report updated successfully!"}


# --- 3. PROJECT ENDPOINTS ---

@app.post("/projects", response_model=ProjectResponse, status_code=status.HTTP_201_CREATED)
def create_project(project_data: ProjectCreate, db: Session = Depends(get_db)):
    project_exists = db.query(Project).filter(Project.name == project_data.name).first()
    if project_exists:
        raise HTTPException(status_code=400, detail="Project name already exists")
    
    new_project = Project(name=project_data.name, description=project_data.description)
    db.add(new_project)
    db.commit()
    db.refresh(new_project)
    return new_project

@app.get("/projects", response_model=list[ProjectResponse])
def get_all_projects(db: Session = Depends(get_db)):
    return db.query(Project).all()

@app.put("/projects/{project_id}", response_model=ProjectResponse)
def update_project(project_id: int, project_data: ProjectCreate, db: Session = Depends(get_db)):
    project = db.query(Project).filter(Project.id == project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    
    project.name = project_data.name
    project.description = project_data.description
    db.commit()
    db.refresh(project)
    return project

@app.delete("/projects/{project_id}", status_code=status.HTTP_200_OK)
def delete_project(project_id: int, db: Session = Depends(get_db)):
    project = db.query(Project).filter(Project.id == project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    
    db.delete(project)
    db.commit()
    return {"message": "Project deleted successfully"}


# --- 4. MANAGER DASHBOARD ENDPOINTS ---

@app.get("/manager/reports")
def get_manager_reports(week_start_date: str, db: Session = Depends(get_db)):
    # 1. Get all registered team members
    team_members = db.query(User).filter(User.role == "Team Member").all()
    
    # 2. Get all submitted reports for this week
    reports = db.query(Report).filter(Report.week_start_date == week_start_date).all()
    reports_by_user = {r.user_id: r for r in reports}
    
    # 3. Setup dates for deadline checking
    current_date = datetime.now().date()
    monday_date = datetime.strptime(week_start_date, "%Y-%m-%d").date()
    deadline_date = monday_date + timedelta(days=7)
    
    final_table_data = []
    
    for member in team_members:
        report = reports_by_user.get(member.id)
        
        if report:
            # Check if submitted on time or late
            status_text = "late" if current_date > deadline_date else "submitted"
            report.status = status_text
            
            final_table_data.append({
                "id": report.id,
                "user_id": member.id,
                "user_name": member.name,      # 👈 Added name
                "user_email": member.email,    # 👈 Added email
                "project_tag": report.project_tag,
                "tasks_completed": report.tasks_completed,
                "blockers": report.blockers,
                "status": status_text,
                "week_start_date": report.week_start_date
            })
        else:
            # 4. If no report exists, create a dummy row so they appear as PENDING
            status_text = "pending" if current_date <= deadline_date else "overdue"
            final_table_data.append({
                "id": f"pending-{member.id}",
                "user_id": member.id,
                "user_name": member.name,      # 👈 Added name
                "user_email": member.email,    # 👈 Added email
                "project_tag": "—",
                "tasks_completed": "No weekly report submitted yet.",
                "blockers": "None",
                "status": status_text,
                "week_start_date": week_start_date
            })
            
    db.commit()
    return final_table_data

@app.get("/manager/dashboard-stats")
def get_dashboard_stats(week_start_date: str, db: Session = Depends(get_db)):
    # 1. Parse the Monday start date (e.g., "2026-07-06")
    monday_date = datetime.strptime(week_start_date, "%Y-%m-%d").date()
    
    # 2. Set the deadline (Example: Reports must be submitted within 7 days, by next Sunday)
    deadline_date = monday_date + timedelta(days=7)
    current_date = datetime.now().date()

    # 3. Get all users who are "Team Member"
    team_members = db.query(User).filter(User.role == "Team Member").all()
    
    # 4. Get all submitted reports for this specific week
    reports_this_week = db.query(Report).filter(Report.week_start_date == week_start_date).all()
    
    # Create a dictionary of reports mapped by user_id for fast lookup
    reports_by_user = {r.user_id: r for r in reports_this_week}

    # Lists to store member names based on status
    submitted_list = []  # Users who submitted on time
    late_list = []       # Users who submitted late
    pending_list = []    # Users who haven't submitted yet

    # 5. Check every single team member
    for member in team_members:
        report = reports_by_user.get(member.id)
        
        if report:
            # If a report exists, check if it was created/updated late
            # (Or check if the current date is past deadline if they try to touch it)
            if current_date > deadline_date:
                report.status = "late"
                late_list.append({"name": member.name, "status": "late"})
            else:
                report.status = "submitted"
                submitted_list.append({"name": member.name, "status": "submitted"})
        else:
            # No report found means they haven't submitted anything yet
            # If today is past the deadline, their missing report is technically late/pending
            status_text = "pending" if current_date <= deadline_date else "overdue"
            pending_list.append({"name": member.name, "status": status_text})

    # Save any automatic status updates to the database safely
    db.commit()

    # 6. Calculate total statistics for the dashboard cards
    total_team_count = len(team_members)
    total_submitted = len(submitted_list) + len(late_list)
    compliance_rate = round((total_submitted / total_team_count * 100), 1) if total_team_count > 0 else 100.0

    return {
        "stats": {
            "total_reports_submitted": total_submitted,
            "compliance_rate": compliance_rate,
            "pending_members_count": len(pending_list),
            "late_submissions_count": len(late_list)
        },
        "submission_details": {
            "submitted": submitted_list,
            "late": late_list,
            "pending": pending_list
        }
    }


# --- 5. OLLAMA AI CHATBOT ENDPOINT ---

@app.post("/api/chatbot")
def chat_with_ai(data: ChatMessage):
    ollama_url = "http://localhost:11434/api/generate"
    payload = {
        "model": "llama3", 
        "prompt": f"You are a helpful project assistant inside a weekly report app. Answer this question shortly and clearly: {data.message}",
        "stream": False
    }
    
    try:
        response = requests.post(ollama_url, json=payload, timeout=15)
        response_data = response.json()
        reply = response_data.get("response", "I could not generate a response.")
    except Exception:
        reply = "Error: Cannot connect to local Ollama server. Please make sure Ollama is running on your machine."
        
    return {"reply": reply}