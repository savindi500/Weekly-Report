from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

# This creates a local database file named app.db
SQLALCHEMY_DATABASE_URL = "sqlite:///./app.db"

engine = create_engine(
    SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False}
)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()
# Add this at the bottom of your database.py file

def get_db():
    db = SessionLocal() # Make sure this matches your sessionmaker name (usually SessionLocal)
    try:
        yield db
    finally:
        db.close()