
# from pydantic import BaseModel, Field, field_validator

# # --- USER SCHEMAS ---
# class UserCreate(BaseModel):
#     name: str = Field(..., min_length=2, description="Name must be at least 2 characters")
#     email: str
#     password: str = Field(..., min_length=6, description="Password must be at least 6 characters")
#     role: str = "Team Member"

#     @field_validator('email')
#     def validate_email(cls, v):
#         if "@" not in v or "." not in v:
#             raise ValueError("Invalid email format missing @ or .")
#         return v

# class UserResponse(BaseModel):
#     id: int
#     name: str
#     email: str
#     role: str

#     class Config:
#         from_attributes = True

# class UserLogin(BaseModel):
#     email: str
#     password: str


# # --- REPORT SCHEMAS ---
# class ReportCreate(BaseModel):
#     user_id: int
#     week_start_date: str
#     project_tag: str
#     tasks_completed: str = Field(..., min_length=5)
#     tasks_planned: str = Field(..., min_length=5)
#     blockers: str
#     hours_worked: int | None = None

#     # Extra Marks Validation: Prevent entering negative hours
#     @field_validator('hours_worked')
#     def validate_hours(cls, v):
#         if v is not None and v < 0:
#             raise ValueError("Hours worked cannot be a negative number")
#         if v is not None and v > 168:
#             raise ValueError("Hours worked cannot exceed total hours in a week (168)")
#         return v

# class ReportResponse(BaseModel):
#     id: int
#     user_id: int
#     week_start_date: str
#     project_tag: str
#     tasks_completed: str
#     tasks_planned: str
#     blockers: str
#     hours_worked: int | None
#     status: str

#     class Config:
#         from_attributes = True


# # --- PROJECT SCHEMAS ---
# class ProjectCreate(BaseModel):
#     name: str = Field(..., min_length=2)
#     description: str | None = None

# class ProjectResponse(BaseModel):
#     id: int
#     name: str
#     description: str | None

#     class Config:
#         from_attributes = True


# # --- FORCE REBUILD ---
# UserCreate.model_rebuild()
# UserResponse.model_rebuild()
# UserLogin.model_rebuild()
# ReportCreate.model_rebuild()
# ReportResponse.model_rebuild()
# ProjectCreate.model_rebuild()
# ProjectResponse.model_rebuild() 

from pydantic import BaseModel, Field, field_validator

# --- USER SCHEMAS ---
class UserCreate(BaseModel):
    name: str = Field(..., min_length=2, description="Name must be at least 2 characters")
    email: str
    password: str = Field(..., min_length=6, description="Password must be at least 6 characters")
    role: str = "Team Member"

    @field_validator('email')
    def validate_email(cls, v):
        if "@" not in v or "." not in v:
            raise ValueError("Invalid email format missing @ or .")
        return v

class UserResponse(BaseModel):
    id: str  # 👈 Changed from int to str
    name: str
    email: str
    role: str

class UserLogin(BaseModel):
    email: str
    password: str


# --- REPORT SCHEMAS ---
class ReportCreate(BaseModel):
    user_id: str  # 👈 Changed from int to str
    week_start_date: str
    project_tag: str
    tasks_completed: str = Field(..., min_length=5)
    tasks_planned: str = Field(..., min_length=5)
    blockers: str
    hours_worked: int | None = None

    @field_validator('hours_worked')
    def validate_hours(cls, v):
        if v is not None and v < 0:
            raise ValueError("Hours worked cannot be a negative number")
        if v is not None and v > 168:
            raise ValueError("Hours worked cannot exceed total hours in a week (168)")
        return v

class ReportResponse(BaseModel):
    id: str       # 👈 Changed from int to str
    user_id: str  # 👈 Changed from int to str
    week_start_date: str
    project_tag: str
    tasks_completed: str
    tasks_planned: str
    blockers: str
    hours_worked: int | None
    status: str
    submitted_time: str


# --- PROJECT SCHEMAS ---
class ProjectCreate(BaseModel):
    name: str = Field(..., min_length=2)
    description: str | None = None

class ProjectResponse(BaseModel):
    id: str  # 👈 Changed from int to str
    name: str
    description: str | None