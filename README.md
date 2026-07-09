# 📊 Weekly Report Generator & Team Dashboard

A full-stack web application that enables team members to submit structured weekly work reports while allowing managers to review, monitor, and analyze team performance through a centralized dashboard.

The system streamlines weekly reporting by providing an organized platform for report submission, secure data storage, and performance tracking.

---

# 🚀 Features

## 👨‍💻 Team Member Features
- Submit weekly work reports
- Add completed tasks and progress updates
- Record challenges faced during the week
- Add plans for the upcoming week
- View previously submitted reports

## 👩‍💼 Manager Features
- View all team reports from a centralized dashboard
- Monitor employee progress
- Analyze weekly performance
- Review organized report history

## ⚙️ System Features
- RESTful API using FastAPI
- MongoDB database integration
- Responsive React frontend
- Clean and scalable project structure
- CRUD operations for reports
- JSON-based data exchange

---

# 🛠️ Tech Stack

## Frontend
- React.js
- JavaScript (ES6+)
- Tailwind CSS
- Axios

## Backend
- FastAPI
- Python
- Pydantic
- Uvicorn
- PyMongo

## Database
- MongoDB

---

# 📂 Project Structure

```
Weekly-Report-Generator/
│
├── report-dashboard-backend/
│   ├── main.py
│   ├── models.py
│   ├── database.py
│   ├── routes/
│   ├── requirements.txt
│   └── .env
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

Make sure the following are installed:

- Python 3.10+
- Node.js 18+
- npm
- MongoDB Community Server or MongoDB Atlas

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

Navigate to the backend folder.

```bash
cd report-dashboard-backend
```

## Create a Virtual Environment

```bash
python -m venv venv
```

### Activate Virtual Environment

**Windows**

```bash
venv\Scripts\activate
```

**Mac/Linux**

```bash
source venv/bin/activate
```

---

## Install Dependencies

```bash
pip install -r requirements.txt
```

or

```bash
pip install fastapi uvicorn pymongo python-dotenv pydantic
```

---

## Configure MongoDB

Create a `.env` file inside the backend folder.

Example:

```env
MONGODB_URI=mongodb://localhost:27017
DATABASE_NAME=weekly_reports
```

If you're using MongoDB Atlas:

```env
MONGODB_URI=your_mongodb_atlas_connection_string
DATABASE_NAME=weekly_reports
```

---

## Run Backend

```bash
uvicorn main:app --reload
```

Backend runs at:

```
http://127.0.0.1:8000
```

Swagger Documentation:

```
http://127.0.0.1:8000/docs
```

---

# 🔹 Frontend Setup

Open another terminal.

Navigate to the frontend folder.

```bash
cd report-dashboard-frontend
```

Install dependencies.

```bash
npm install
```

Start the development server.

```bash
npm start
```

Frontend runs at:

```
http://localhost:3000
```

---

# 🔗 System Architecture

```
React Frontend
      │
      │ Axios
      ▼
 FastAPI REST API
      │
      ▼
    MongoDB
```






# 🔮 Future Improvements

- JWT Authentication
- Role-Based Access Control (RBAC)
- Email notifications
- Report export (PDF & Excel)
- Data visualization with charts
- Search and filtering
- Cloud deployment (Render, Railway, Vercel)
- Docker support

---

# 👩‍💻 Author

**Savindi Disanayake**

GitHub:
https://github.com/savindi500

LinkedIn:
(Add your LinkedIn profile)

---

# 📄 License

This project is developed for educational purposes and software engineering learning.