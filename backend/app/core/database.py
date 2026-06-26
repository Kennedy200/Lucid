from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, DeclarativeBase
from typing import Generator

# SQLite database file will be created in the root of your backend folder
DATABASE_URL = "sqlite:///./lucid.db"

# connect_args={"check_same_thread": False} is required ONLY for SQLite 
# to allow multi-threaded FastAPI requests to write safely.
engine = create_engine(
    DATABASE_URL, connect_args={"check_same_thread": False}
)

# Create a session factory
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# SQLAlchemy 2.0 base class for mapping models
class Base(DeclarativeBase):
    pass

# Dependency generator to manage DB connection lifecycle per API request
def get_db() -> Generator:
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()