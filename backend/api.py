from fastapi import FastAPI
from pydantic import BaseModel
import sqlite3

app = FastAPI()

# ---- request model ----
class User(BaseModel):
    name: str
    age: int


# create table once
conn = sqlite3.connect("test.db")
cur = conn.cursor()

cur.execute("""
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY,
    name TEXT,
    age INTEGER
)
""")

conn.commit()
conn.close()


# POST → add user (dynamic input)
@app.post("/users")
def create_user(user: User):
    conn = sqlite3.connect("test.db")
    cur = conn.cursor()

    cur.execute(
        "INSERT INTO users (name, age) VALUES (?, ?)",
        (user.name, user.age)
    )

    conn.commit()
    conn.close()

    return {"message": "user created", "user": user}


# GET → fetch users
@app.get("/users")
def get_users():
    conn = sqlite3.connect("test.db")
    cur = conn.cursor()

    cur.execute("SELECT * FROM users")
    data = cur.fetchall()

    conn.close()

    return {"users": data}