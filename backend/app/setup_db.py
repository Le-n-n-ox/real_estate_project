from sqlalchemy import create_engine
from sqlalchemy.sql import text

# Connect to the default 'postgres' system database
# Change 'YOUR_PASSWORD' to your actual password
engine = create_engine(
    "postgresql://postgres:1111@localhost:5432/postgres", isolation_level="AUTOCOMMIT")

with engine.connect() as conn:
    print("Creating database 'realestate_db'...")
    conn.execute(text("CREATE DATABASE realestate_db"))
    print("Database created successfully!")
