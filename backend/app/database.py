from sqlmodel import create_engine, SQLModel, Session

# Replace with your actual PostgreSQL credentials
# Example: "postgresql://postgres:yourpassword@localhost:5432/realestate_db"
DATABASE_URL = "postgresql://postgres:1111@localhost:5432/realestate_db"

engine = create_engine(DATABASE_URL, echo=True)


def init_db():
    SQLModel.metadata.create_all(engine)


def get_session():
    with Session(engine) as session:
        yield session
