# 📊 Weekly Report Generator & Team Dashboard


A full-stack web application that allows team members to submit structured weekly work reports and enables managers to review, track, and analyze team performance through a centralized dashboard.

The system simplifies weekly reporting by providing an organized platform for report submission, data storage, and performance monitoring.

---


## 🚀 Features

### 👨‍💻 Team Member Features
- Submit weekly work reports
- Add completed tasks and progress updates
- Record challenges and upcoming plans
- View submitted reports

### 👩‍💼 Manager Features
- View all team reports from a dashboard
- Analyze weekly progress
- Monitor team activities
- Access organized report data

### ⚙️ System Features
- REST API backend
- SQLite database integration
- Automatic database creation
- Responsive frontend interface
- Clean and structured project architecture

---

# 🛠️ Tech Stack

## Frontend
- React JS
- Axios
- Tailwind CSS
- JavaScript

## Backend
- FastAPI (Python)
- Pydantic
- SQLAlchemy ORM
- Uvicorn

## Database
- SQLite

---

# 📂 Project Structure

```
Weekly-Report-Generator/
│
├── report-dashboard-backend/
│   ├── main.py
│   ├── models.py
│   ├── schemas.py
│   ├── database.py
│   ├── app.db
│   └── requirements.txt
│
├── report-dashboard-frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── README.md
│
└── README.md
```

---

# ⚡ Installation & Setup

## Prerequisites

Make sure you have installed:

- Python 3.10 or higher
- Node.js 18 or higher
- npm

Check versions:

```bash
python --version
```

```bash
node --version
```

```bash
npm --version
```

---

# 🔹 Backend Setup

Navigate to the backend folder:

```bash
cd report-dashboard-backend
```

## Create Virtual Environment

```bash
python -m venv venv
```

## Activate Virtual Environment

### Windows

```bash
venv\Scripts\activate
```

### Mac/Linux

```bash
source venv/bin/activate
```

---

## Install Backend Dependencies

```bash
pip install fastapi uvicorn sqlalchemy pydantic python-multipart
```

---

## Database Initialization

The application uses **SQLite**.

You do not need to manually create the database.

When the FastAPI server starts for the first time, SQLAlchemy automatically creates:

```
app.db
```

inside the backend directory.

---

## Run Backend Server

```bash
uvicorn main:app --reload
```

Backend API will run at:

```
http://127.0.0.1:8000
```

API documentation:

```
http://127.0.0.1:8000/docs
```

---

# 🔹 Frontend Setup

Open a new terminal.

Navigate to frontend folder:

```bash
cd report-dashboard-frontend
```

---

## Install Dependencies

```bash
npm install
```

---

## Start Frontend Development Server

```bash
npm start
```

The application will run at:

```
http://localhost:3000
```

---

# 🔗 API Communication

Frontend communicates with the FastAPI backend using REST APIs through Axios.

Example:

```
React Frontend
      |
      |
    Axios
      |
      |
 FastAPI Backend
      |
      |
 SQLite Database
```

---

# 📸 Screenshots

(Add your application screenshots here)

Example:

```
![Dashboard](screenshots/dashboard.png)
```

---

# 🔮 Future Improvements

- User authentication and authorization
- Role-based access control
- Email notifications
- Export reports as PDF
- Advanced analytics and charts
- Deployment using cloud platforms

---

# 👩‍💻 Author

**Savindi Disanayake**

GitHub:
https://github.com/savindi500

---

# 📄 License

This project is created for educational and development purposes.
