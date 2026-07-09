
import requests
import bcrypt
from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from datetime import datetime, timedelta
from bson import ObjectId  # Needed to handle MongoDB string IDs
# 2. Make sure your ChatMessage schema path matches your project structure
from schemas.schemas import ChatMessage
# 1. Import your MongoDB database instance
from database import database 

# Import schemas (We don't need SQL models.py anymore!)
from schemas.schemas import UserCreate, UserResponse, UserLogin, ReportCreate, ReportResponse, ProjectCreate, ProjectResponse

app = FastAPI(title="Weekly Report Dashboard API")

# Configure CORS Middleware for Frontend Access
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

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
async def register_user(user_data: UserCreate):
    user_collection = database["users"]
    
    # Look for existing user
    user_exists = await user_collection.find_one({"email": user_data.email})
    if user_exists:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    hashed_pwd = hash_password(user_data.password)
    new_user = {
        "name": user_data.name,
        "email": user_data.email,
        "password_hash": hashed_pwd,
        "role": user_data.role
    }
    
    # Insert into MongoDB
    result = await user_collection.insert_one(new_user)
    new_user["id"] = str(result.inserted_id)  # Convert ObjectId to string for Pydantic
    return new_user

@app.post("/auth/login")
async def login_user(login_data: UserLogin):
    user = await database["users"].find_one({"email": login_data.email})
    if not user or not verify_password(login_data.password, user["password_hash"]):
        raise HTTPException(status_code=401, detail="Invalid email or password")
        
    return {
        "message": "Login successful",
        "user": {"id": str(user["_id"]), "name": user["name"], "email": user["email"], "role": user["role"]}
    }


# --- 2. TEAM MEMBER REPORT ENDPOINTS ---

@app.post("/reports", response_model=ReportResponse, status_code=status.HTTP_201_CREATED)
async def create_report(report_data: ReportCreate):
    # Check if user exists using their string ID
    user = await database["users"].find_one({"_id": ObjectId(report_data.user_id)})
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
        
    new_report = {
        "user_id": report_data.user_id,
        "week_start_date": report_data.week_start_date,
        "project_tag": report_data.project_tag,
        "tasks_completed": report_data.tasks_completed,
        "tasks_planned": report_data.tasks_planned,
        "blockers": report_data.blockers,
        "hours_worked": report_data.hours_worked,
        "status": "submitted",
        "submitted_time": datetime.now().strftime("%Y-%m-%d %H:%M:%S")  # 👈 Automatically adds the exact time
    }
    
    result = await database["reports"].insert_one(new_report)
    new_report["id"] = str(result.inserted_id)
    return new_report

@app.get("/reports/user/{user_id}", response_model=list[ReportResponse])
async def get_user_reports(user_id: str):
    cursor = database["reports"].find({"user_id": user_id})
    reports = await cursor.to_list(length=100)
    
    # Map MongoDB _id to Pydantic id
    for r in reports:
        r["id"] = str(r["_id"])
        
        # 👈 Add this line to handle old reports safely
        if "submitted_time" not in r:
            r["submitted_time"] = "Not Available"
            
    return reports

@app.put("/member/reports/{report_id}")
async def edit_team_member_report(report_id: str, updated_content: dict):
    report = await database["reports"].find_one({"_id": ObjectId(report_id)})
    if not report:
        raise HTTPException(status_code=404, detail="Report not found")
        
    report_start = datetime.strptime(report["week_start_date"], "%Y-%m-%d").date()
    deadline_date = report_start + timedelta(days=1)
    current_date = datetime.now().date()
    
    if current_date > deadline_date:
        raise HTTPException(
            status_code=400,
            detail=f"Submission locked! You cannot edit this report after the deadline ({deadline_date})."
        )
        
    await database["reports"].update_one(
        {"_id": ObjectId(report_id)},
        {"$set": {
            "tasks_completed": updated_content.get("tasks_completed"),
            "tasks_planned": updated_content.get("tasks_planned"),
            "blockers": updated_content.get("blockers"),
            "hours_worked": updated_content.get("hours_worked")
        }}
    )
    return {"message": "Report updated successfully!"}


# --- 3. PROJECT ENDPOINTS ---

@app.post("/projects", response_model=ProjectResponse, status_code=status.HTTP_201_CREATED)
async def create_project(project_data: ProjectCreate):
    project_exists = await database["projects"].find_one({"name": project_data.name})
    if project_exists:
        raise HTTPException(status_code=400, detail="Project name already exists")
    
    new_project = {
        "name": project_data.name,
        "description": project_data.description
    }
    result = await database["projects"].insert_one(new_project)
    new_project["id"] = str(result.inserted_id)
    return new_project

@app.get("/projects", response_model=list[ProjectResponse])
async def get_all_projects():
    cursor = database["projects"].find()
    projects = await cursor.to_list(length=100)
    for p in projects:
        p["id"] = str(p["_id"])
    return projects

@app.put("/projects/{project_id}", response_model=ProjectResponse)
async def update_project(project_id: str, project_data: ProjectCreate):
    result = await database["projects"].find_one_and_update(
        {"_id": ObjectId(project_id)},
        {"$set": {"name": project_data.name, "description": project_data.description}},
        return_document=True
    )
    if not result:
        raise HTTPException(status_code=404, detail="Project not found")
    result["id"] = str(result["_id"])
    return result

@app.delete("/projects/{project_id}", status_code=status.HTTP_200_OK)
async def delete_project(project_id: str):
    result = await database["projects"].delete_one({"_id": ObjectId(project_id)})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Project not found")
    return {"message": "Project deleted successfully"}


# --- 4. MANAGER DASHBOARD ENDPOINTS ---

@app.get("/manager/reports")
async def get_manager_reports(week_start_date: str):
    team_members = await database["users"].find({"role": "Team Member"}).to_list(length=100)
    reports = await database["reports"].find({"week_start_date": week_start_date}).to_list(length=100)
    reports_by_user = {r["user_id"]: r for r in reports}
    
    current_date = datetime.now().date()
    monday_date = datetime.strptime(week_start_date, "%Y-%m-%d").date()
    deadline_date = monday_date + timedelta(days=7)
    
    final_table_data = []
    
    for member in team_members:
        member_id_str = str(member["_id"])
        report = reports_by_user.get(member_id_str)
        
        if report:
            status_text = "late" if current_date > deadline_date else "submitted"
            await database["reports"].update_one({"_id": report["_id"]}, {"$set": {"status": status_text}})
            
            final_table_data.append({
                "id": str(report["_id"]),
                "user_id": member_id_str,
                "user_name": member["name"],
                "user_email": member["email"],
                "project_tag": report["project_tag"],
                "tasks_completed": report["tasks_completed"],
                "blockers": report["blockers"],
                "status": status_text,
                "week_start_date": report["week_start_date"]
            })
        else:
            status_text = "pending" if current_date <= deadline_date else "overdue"
            final_table_data.append({
                "id": f"pending-{member_id_str}",
                "user_id": member_id_str,
                "user_name": member["name"],
                "user_email": member["email"],
                "project_tag": "—",
                "tasks_completed": "No weekly report submitted yet.",
                "blockers": "None",
                "status": status_text,
                "week_start_date": week_start_date
            })
            
    return final_table_data

@app.get("/manager/dashboard-stats")
async def get_dashboard_stats(week_start_date: str):
    # 1. Parse the date sent by the frontend
    input_date = datetime.strptime(week_start_date, "%Y-%m-%d").date()
    
    # 2. FIX: Force the date to be the Monday of that specific week
    # This makes sure the dashboard looks at the same week records every day
    monday_date = input_date - timedelta(days=input_date.weekday())
    fixed_week_start = monday_date.strftime("%Y-%m-%d")
    
    # 3. Calculate the submission deadline (7 days after Monday)
    deadline_date = monday_date + timedelta(days=7)
    current_date = datetime.now().date()

    # 4. Fetch team members and reports using the fixed Monday date
    team_members = await database["users"].find({"role": "Team Member"}).to_list(length=100)
    reports_this_week = await database["reports"].find({"week_start_date": fixed_week_start}).to_list(length=100)
    reports_by_user = {r["user_id"]: r for r in reports_this_week}

    submitted_list = []
    late_list = []
    pending_list = []

    for member in team_members:
        member_id_str = str(member["_id"])
        report = reports_by_user.get(member_id_str)
        
        if report:
            submitted_time_str = report.get("submitted_time")
            
            if submitted_time_str and submitted_time_str != "Not Available":
                submitted_date = datetime.strptime(submitted_time_str, "%Y-%m-%d %H:%M:%S").date()
            else:
                submitted_date = monday_date 

            # Check if submission was late or on time
            if submitted_date > deadline_date:
                if report.get("status") != "late":
                    await database["reports"].update_one({"_id": report["_id"]}, {"$set": {"status": "late"}})
                late_list.append({"name": member["name"], "status": "late"})
            else:
                if report.get("status") != "submitted":
                    await database["reports"].update_one({"_id": report["_id"]}, {"$set": {"status": "submitted"}})
                submitted_list.append({"name": member["name"], "status": "submitted"})
        else:
            # If no report exists yet for this entire week
            status_text = "pending" if current_date <= deadline_date else "overdue"
            pending_list.append({"name": member["name"], "status": status_text})

    # 5. Calculate statistics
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
async def chat_with_ai(data: ChatMessage):
    ollama_url = "http://localhost:11434/api/generate"
    
    try:
        cursor = database["reports"].find({})
        reports = await cursor.to_list(length=100)
    except Exception:
        reports = []

    # 1. Include hours and build the data context
    reports_context = ""
    for r in reports:
        name = r.get("user_name") or f"User {r.get('user_id', 'Unknown')}"
        project = r.get("project_tag", "N/A")
        week = r.get("week_start_date", "N/A")
        tasks = r.get("tasks_completed", "N/A")
        blockers = r.get("blockers", "None")
        status = r.get("status", "submitted")
        hours = r.get("hours_worked", 0) # 👈 Added hours tracking
        
        reports_context += (
            f"- Member: {name} | Project: {project} | Week: {week} | "
            f"Hours Worked: {hours} | Completed: {tasks} | "
            f"Blockers: {blockers} | Status: {status}\n"
        )
    
    if not reports_context:
        reports_context = "No weekly reports are currently stored in the database."

    # 2. Add rules for detecting stress and giving solutions
    system_prompt = f"""You are a helpful project assistant inside a weekly report app. 
You have access to the following live team activity data from the database:

{reports_context}

Instructions:
- Use the data above to answer the user's question shortly and clearly.
- If asked if anyone is stressed or overworked, check if 'Hours Worked' is very high (above 45 hours) or if their text contains words like 'stressed', 'overwhelmed', or 'struggling'. List those members.
- If the manager asks how to decrease team stress or help overworked members, provide 3-4 actionable management methods (e.g., redistributing tasks, encouraging breaks, or setting clearer project goals).
- Keep the language simple and easy to understand.

Question: {data.message}"""

    payload = {
        "model": "llama3", 
        "prompt": system_prompt,
        "stream": False
    }
    
    try:
        response = requests.post(ollama_url, json=payload, timeout=25)
        response_data = response.json()
        reply = response_data.get("response", "I could not generate a response.")
    except Exception:
        reply = "Error: Cannot connect to local Ollama server. Please make sure Ollama is running on your machine."
        
    return {"reply": reply}