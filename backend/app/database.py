from sqlmodel import SQLModel, create_engine, Session, select, text
from .models import House, User

DATABASE_URL = "postgresql://postgres:1111@localhost:5432/real_estate_db"

engine = create_engine(DATABASE_URL, echo=True)


def init_db():
    with Session(engine) as session:
        session.execute(text("DROP TABLE IF EXISTS house CASCADE;"))
        session.commit()

    SQLModel.metadata.create_all(engine)

    with Session(engine) as session:
        statement = select(User).where(User.id == 1)
        existing_agent = session.exec(statement).first()

        if not existing_agent:
            print("🚀 Seeding default agent into database...")
            default_agent = User(
                id=1,
                username="nairobi_premier",  # <-- Added this to fix the NotNull error!
                email="info@premieragents.co.ke",
                is_agent=True,               # <-- Adjusted to match your model's booleans
                is_approved=True             # <-- Approved so they can publish right away
            )
            session.add(default_agent)
            session.commit()
            print("✅ Default agent successfully seeded with ID 1!")


def get_session():
    with Session(engine) as session:
        yield session
