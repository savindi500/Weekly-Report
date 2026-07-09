from sqlalchemy import Column, Integer, String, Text, ForeignKey
from database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    email = Column(String, unique=True, index=True)
    password_hash = Column(String)
    role = Column(String, default="Team Member")

# NEW: Project Table (Requirement 4)
class Project(Base):
    __tablename__ = "projects"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, unique=True, index=True)
    description = Column(String, nullable=True)

class Report(Base):
    __tablename__ = "reports"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    week_start_date = Column(String)  # Example: "2026-07-06"
    project_tag = Column(String)      # Links to project name
    tasks_completed = Column(Text)
    tasks_planned = Column(Text)
    blockers = Column(Text)           # Text or "None"
    hours_worked = Column(Integer, nullable=True)
    status = Column(String, default="submitted")  # submitted, pending, late